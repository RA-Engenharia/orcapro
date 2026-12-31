/*RA:847cf63dc78d3f9011ad7fae46acefe1:0dbef84a76e7b9d90bd2cc36f3073f34*/
(function (a) {
"use strict";
function b() { return a.BimInst; }
function c() { return a.BIM; }
function d(r) { return String(r == null ? "" : r).replace(/[&<>"]/g, function (s) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[s]; }); }
function e(r, s) { var t = a.Util; return t && t.fmtNum ? t.fmtNum(r, s == null ? 2 : s) : String(Math.round(Number(r || 0) * 100) / 100).replace(".", ","); }
function f(r, s) { var t = parseFloat(String(r).replace(",", ".")); return isFinite(t) ? t : s; }
function g(r) { return Array.isArray(r) ? r : []; }
function h(r) { return Math.round(r * 10000) / 10000; }
function i(r) { return Math.round(r * 1e6) / 1e6; }
function j(r) { try { if (a.BimShell && BimShell.status) BimShell.status(r); } catch (s) {} }
function k(r) { return Array.isArray(r) ? r : []; }
function l(r) { var s = b(); return !!(r && s && s.SISTEMAS[r.sistema] && s.SISTEMAS[r.sistema].gravidade); }
function m(r, s) { try { if (a.UI && UI.toast) UI.toast(r, s || "info"); } catch (t) {} }
var n = { agua_fria: 0.60, agua_quente: 0.60, esgoto: -0.30, ventilacao: 2.50, pluvial: -0.40, eletrica: 2.75, ar: 2.60, bandeja: 2.70 };
function o(r) {
var s = ["ra-registro-gaveta", "ra-registro-esfera", "ra-registro-pressao", "ra-valvula-retencao"];
r.FAMS_ACESSORIO = s;
r._p12 = { acFam: "ra-registro-gaveta", acTipo: "", n: 1, esp: 0.15, lado: 1 };
function t(C) { try { return a.FamiliasRA ? a.FamiliasRA.obter(C, true) : null; } catch (D) { return null; } }
function u(C, D) {
var E = t(C), F = E ? E.tipos.filter(function (J) { return !J.legado || J.id === D; }).map(function (J) { return { id: J.id, rotulo: J.nome }; }) : [];
var G = a.BimPrevia, H = b(), I = H && H.ACESSORIOS && H.ACESSORIO_DA_FAM ? H.ACESSORIOS[H.ACESSORIO_DA_FAM[C]] : null;
if (I && G && G.hidro && G.hidro()) Object.keys(I.variantes).forEach(function (J) { if (!F.some(function (K) { return K.id === J; })) F.push({ id: J, rotulo: I.variantes[J].rot.charAt(0).toUpperCase() + I.variantes[J].rot.slice(1) + (I.variantes[J].semSinapi ? " — sem SINAPI (referência de mercado)" : "") }); });
return F;
}
function v() { var C = c(); return C && C.familiaAvaliar ? function (D, E, F) { return C.familiaAvaliar(D, E, F); } : null; }
function w(C, D, E, F) { return { id: C, rotulo: D, leitura: true, valor: E == null || E === "" ? "—" : E, motivo: F }; }
function x() { var C = c(); try { if (C && C.editarReconstruir) C.editarReconstruir(); } catch (D) {} }
r.legendaLigada = function () { return !!r._legenda; };
r.registrarP12 = function (C, D) {
r._G = D || r._G;
var E = a.BimRibbon; if (!r.ativo() || !E || !C) return false;
E.acrescentar("instalacoes", "Instalações", "Acessórios e dispositivos", [
{ id: "hid-perfil", rotulo: "Perfil\nlongitudinal", icone: "regua", grande: true, dica: "Risque o caminho na planta, clicando os pontos (Enter termina): sai a folha com a planta do caminho, o perfil em escala com caixas, caimento, profundidade e cotas, e os quadros. Passando por cima do tubo, lê o projeto; em lugar sem tubo, sai como proposta." },
{ id: "ele-perfil", rotulo: "Perfil\nelétrico", icone: "regua", grande: true, dica: "Linha elétrica enterrada: risque o caminho na planta (Enter termina). Abre o perfil com as caixas de passagem, o eletroduto, os circuitos, a profundidade e os cruzamentos, conferidos pela NBR 5410. A folha sai nas pranchas elétricas." },
{ id: "linha-ref", rotulo: "Linha de\nreferência", icone: "eixo", grande: true, tipo: "alterna", dica: "Linha tracejada de referência (RP): puxe a linha primeiro; depois, com o Tubo, clique no aparelho e no destino — o tubo segue a linha (1ª opção da prévia). Vale para esgoto e água; não entra em orçamento." },
{ id: "acessorio-tubo", rotulo: "Acessório\nde tubo", icone: "alvo", grande: true, tipo: "alterna", dica: "Registro de gaveta, de esfera, de pressão ou válvula de retenção: clique NO TUBO — ele é dividido e o registro entra no quantitativo com o código SINAPI do mapa (ou pendente)." },
{ id: "dispositivo-eletrico", rotulo: "Tomada e\ninterruptor", icone: "ima", grande: true, dica: "Tomada 2P+T e interruptor (famílias RA com o ponto de ligação do eletroduto). Altura de montagem em Propriedades; a faixa SINAPI (baixa, média, alta) sai dela." },
{ id: "luminaria-mep", rotulo: "Luminária", icone: "estrela", grande: true, dica: "Luminária de teto (plafon LED, spot PAR20, painel 60×60) nos tipos que a SINAPI orça; o eletroduto chega por cima." },
{ id: "quadro-eletrico", rotulo: "Quadro de\ndistribuição", icone: "grade", grande: true, dica: "Quadro de distribuição (PVC de embutir, QDL de PVC ou aço com barramento), com o ponto de entrada do eletroduto." },
{ id: "eletrocalha", rotulo: "Eletrocalha", icone: "regua", grande: true, tipo: "alterna", dica: "Bandeja de cabos (eletrocalha lisa ou perfurada): largura 50 a 800 mm, altura 50 mm, orçada em metro (a emenda já está na composição); curva e tê horizontais 90° e redução saem sozinhos." }
]);
E.acrescentar("instalacoes", "Instalações", "Sistemas", [
{ id: "verificar-sistemas", rotulo: "Verificar\nsistemas", icone: "checklist", grande: true, dica: "Pontas soltas, pontos de aparelho sem tubo, sistemas diferentes se tocando e inclinação abaixo da mínima (NBR 8160/10844) — numa lista, com o lugar de cada um." },
{ id: "desconexoes", rotulo: "Mostrar\ndesconexões", icone: "olho", grande: true, tipo: "alterna", dica: "Marca no 3D, em vermelho, cada ponta de tubo e cada ponto de ligação que ficou sem ligação." },
{ id: "legenda-mep", rotulo: "Legenda de\ntubulação", icone: "lista", grande: true, tipo: "alterna", dica: "Legenda por sistema e DN na planta baixa (cor do sistema, abreviatura e os diâmetros usados)." },
{ id: "tabela-mep", rotulo: "Tabela de\npeças", icone: "tabela", grande: true, dica: "Tabela de peças das instalações (tubos, conexões, acessórios, dispositivos): sistema, tamanho, comprimento e código SINAPI — e o .xlsx." }
]);
["acessorio-tubo", "eletrocalha", "desconexoes", "legenda-mep", "linha-ref"].forEach(function (F) { if (E._EXCLUSIVOS && E._EXCLUSIVOS.indexOf(F) < 0 && (F === "acessorio-tubo" || F === "eletrocalha" || F === "linha-ref")) E._EXCLUSIVOS.push(F); });
C["linha-ref"] = function (F) { if (F && F.ligado === false) { var G = c(); if (G && G.editarArmar) G.editarArmar(null); r.cfg = null; return true; } return r.armar("linha-ref"); };
C["hid-perfil"] = function () { return r.armar("linha-ref", { perfil: true }); };
C["ele-perfil"] = function () {
var F = function () { r.armar("linha-ref", { perfil: true, eletrico: true }); }, G = a.Carregar;
if (a.HidPerfil) { F(); return true; }
if (!G || !G.grupo) { m("O motor do perfil não carregou.", "erro"); return false; }
G.grupo("hidro").then(F, function () { m("Não consegui carregar o motor do perfil (sem internet?). Tente de novo.", "erro"); }); return true;
};
C["componentes"] = function (F) { if (!a.HidComponentesUI) return false; return HidComponentesUI.alternar(F, r._G); };
C["acessorio-tubo"] = function (F) { if (F && F.ligado === false) { var G = c(); if (G && G.editarArmar) G.editarArmar(null); r.cfg = null; return true; } return r.armar("acessorio", { famId: r._p12.acFam, tipoId: r._p12.acTipo }); };
C["eletrocalha"] = function (F) { if (F && F.ligado === false) { var G = c(); if (G && G.editarArmar) G.editarArmar(null); r.cfg = null; return true; } return r.armar("eletrocalha"); };
C["dispositivo-eletrico"] = function () { return r.colocarFamilia("ra-tomada", "t10"); };
C["luminaria-mep"] = function () { return r.colocarFamilia("ra-luminaria", "pq18e"); };
C["quadro-eletrico"] = function () { return r.colocarFamilia(a.FamiliasRA && FamiliasRA.obter("ele-quadro", true) ? "ele-quadro" : "ra-quadro-distribuicao", a.FamiliasRA && FamiliasRA.obter("ele-quadro", true) ? "pvc-12" : "pvc6"); };
C["verificar-sistemas"] = function () { r.verificarSistemas(); return true; };
C["desconexoes"] = function (F) { r.alternarDesconexoes(!(F && F.ligado === false)); return true; };
C["legenda-mep"] = function (F) { r.legendaPlanta(!(F && F.ligado === false)); return true; };
C["tabela-mep"] = function () { r._tabela = true; r.abrirPainel(); return true; };
return true;
};
r.comprimentoAcessorio = function (C, D, E, F) {
var G = b(), H = typeof C === "function" ? C(D, E, { DN: F }) : null;
if (!H || !H.conectores || H.conectores.length < 2) return G.ACESSORIO_PADRAO;
var I = H.conectores[0], J = H.conectores[1], K = Math.sqrt((I.x - J.x) * (I.x - J.x) + (I.y - J.y) * (I.y - J.y) + (I.z - J.z) * (I.z - J.z));
return h(Math.min(G.ACESSORIO_MAX, Math.max(G.ACESSORIO_MIN, K)));
};
r.opAcessorio = function (C, D, E, F, G, H, I) {
var J = b(), K = J.ACESSORIOS[J.ACESSORIO_DA_FAM[G]];
if (!K) return { ok: false, motivo: "Família de acessório desconhecida: " + G + "." };
var L = ((C && C.instalacoes && C.instalacoes.trechos) || []).filter(function (Y) { return Y.id === E; })[0];
if (!L) return { ok: false, motivo: "Escolha um tubo (clique em cima dele)." };
var M = J.MATERIAIS[L.material] || {};
if (K.sistemas.indexOf(L.sistema) < 0 || M.secao || M.flexivel) return { ok: false, motivo: K.nome + " é de tubo de água (fria ou quente): este trecho é de " + J.SISTEMAS[L.sistema].nome.toLowerCase() + "." };
var N = r.comprimentoAcessorio(D, G, H, L.dn), O = L.comprimento;
var P = N / 2 + J.TOL + 0.005;
if (O < 2 * P) return { ok: false, motivo: "O trecho " + L.id + " (" + e(O, 3) + " m) é curto demais para o " + K.nome.toLowerCase() + " (" + e(N, 3) + " m de face a face)." };
var Q = 0.5;
if (!L.vertical && F) {
var R = L.p2.x - L.p1.x, S = L.p2.z - L.p1.z, T = R * R + S * S;
if (T > 0) Q = ((F.x - L.p1.x) * R + (F.z - L.p1.z) * S) / T;
}
Q = Math.max(P / O, Math.min(1 - P / O, Q));
var U = { x: i(L.p1.x + (L.p2.x - L.p1.x) * Q), y: i(L.p1.y + (L.p2.y - L.p1.y) * Q), z: i(L.p1.z + (L.p2.z - L.p1.z) * Q) };
var V = u(G, H), W = H && V.some(function (Y) { return Y.id === H; }) ? H : (J.varianteAuto && a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro() ? J.varianteAuto(J.ACESSORIO_DA_FAM[G], L) : (V[0] ? V[0].id : Object.keys(K.variantes)[0]));
var X = { op: "acessorio", id: r._proxId("ac", I), famId: G, tipoId: W, trecho: L.id, novoId: r._proxId("t", I), x: U.x, y: U.y, z: U.z, comprimento: N };
return { ok: true, op: X, trecho: L, comprimento: N };
};
r._tuboPerto = function (C, D) {
var E = b(), F = null, G = 0.25;
((C && C.instalacoes && C.instalacoes.trechos) || []).forEach(function (H) {
if (E.SISTEMAS[H.sistema].grupo !== "agua") return;
var I = H.p2.x - H.p1.x, J = H.p2.z - H.p1.z, K = I * I + J * J, L;
if (K < 1e-9) L = Math.sqrt((D.x - H.p1.x) * (D.x - H.p1.x) + (D.z - H.p1.z) * (D.z - H.p1.z));
else { var M = Math.max(0, Math.min(1, ((D.x - H.p1.x) * I + (D.z - H.p1.z) * J) / K)), N = H.p1.x + I * M, O = H.p1.z + J * M; L = Math.sqrt((D.x - N) * (D.x - N) + (D.z - O) * (D.z - O)); }
if (L < G) { G = L; F = H; }
});
return F;
};
r.cliqueAcessorio = function (C, D) {
var E = r.cfg, F = C.edit, G = F.estado;
if (!D) { C.hint("Não achei o ponto — clique em cima do tubo."); return; }
var H = r._tuboPerto(G, D);
if (!H) { C.hint("Clique EM CIMA de um tubo de água fria ou quente (a até 25 cm dele, em planta)."); return; }
var I = r.opAcessorio(G, C.famAval, H.id, D, E.famId, E.tipoId, F.ops);
if (!I.ok) { C.hint(I.motivo); return; }
C.op(I.op);
C.hint(b().ACESSORIOS[b().ACESSORIO_DA_FAM[E.famId]].nome + " no trecho " + H.id + " (DN " + H.dn + ", " + e(I.comprimento, 3) + " m de face a face): o tubo foi dividido em " + H.id + " e " + I.op.novoId + ". Clique em outro tubo, ou Esc.");
C.marcar();
};
r.colocarAcessorioNoMeio = function (C, D, E) {
var F = c(), G = F && F.editarEstado ? F.editarEstado() : null; if (!G) return { ok: false, motivo: "O 3D ainda não abriu." };
var H = r.opAcessorio(G.estado, v(), C, null, D, E, F.editarOps ? F.editarOps() : []);
if (!H.ok) { j(H.motivo); m(H.motivo, "aviso"); return H; }
F.instOp(H.op); j("Registro colocado: o trecho " + C + " virou " + C + " e " + H.op.novoId + ".");
return H;
};
r.dicaAcessorio = function () {
var C = r.cfg, D = b(), E = D.ACESSORIOS[D.ACESSORIO_DA_FAM[C.famId]];
return (E ? E.nome : "Acessório") + ": clique EM CIMA de um tubo de água — ele é dividido e o acessório entra com o código SINAPI do mapa (ou pendente). Esc encerra.";
};
r.esquemaAcessorio = function () {
var C = r.cfg, D = b(), E = r;
var F = s.map(function (H) { var I = t(H); return { id: H, rotulo: I ? I.nome : H }; });
var G = u(C.famId, C.tipoId);
return { icone: "link", semEditarTipo: true, titulo: "Acessório de tubo",
secoes: [{ nome: "Acessório", params: [
{ id: "i:famId", rotulo: "Família", tipo: "lista", valor: C.famId, opcoes: F },
{ id: "i:tipoId", rotulo: "Tipo", tipo: "lista", valor: C.tipoId || (G[0] && G[0].id), opcoes: G },
{ id: "i:cota", rotulo: "Cota do plano de clique (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: C.cota },
w("i:ac-regra", "Como entra", "divide o tubo", "O tubo some debaixo do corpo do acessório e as duas metades ficam ligadas nas faces dele. Desfazer devolve o tubo inteiro; apagar o registro emenda.") ] },
{ nome: "Orçamento", params: [w("i:ac-sinapi", "SINAPI", "pelo mapa", "Latão e bronze são roscáveis: o DN do tubo vira a bitola de rosca pela ABNT NBR 5648 (PVC soldável). Outro material, ou sem composição: pendente com o motivo. Os adaptadores soldável × rosca não são deduzidos.")] }],
onMudar: function (H, I) { E.mudarCfg(H, I); if (H === "i:famId" || H === "i:tipoId") { r._p12.acFam = E.cfg.famId; r._p12.acTipo = E.cfg.tipoId; } return E.esquemaFerramenta(); } };
};
r.armarConexaoManual = function (C, D) {
var E = b(), F = c(), G = a.HidComponentes;
if (!E || !F || !F.editarArmar || !G) { m("O visualizador 3D ainda não abriu.", "aviso"); return false; }
if (!E.PECAS_LINHA || !a.HidPortas || !a.HidPortas.info(C)) { m("Conexão desconhecida: " + C + ".", "aviso"); return false; }
return r.armar("conexao-manual", { tipo: C, material: D || "" });
};
r.dicaConexaoManual = function () {
var C = r.cfg, D = b();
return "Conexão manual — " + D.nomeConexao(C.tipoConexao, C.matConexao) + ": clique NUM NÓ da rede (onde dois ou mais tubos se encontram). A escolha fica gravada no nó; se não servir (bocas, ângulo ou DN fora do catálogo) o OrçaPRO mantém a automática e avisa o porquê. Esc encerra.";
};
r.esquemaConexaoManual = function () {
var C = r.cfg, D = b();
return { icone: "link", semEditarTipo: true, titulo: "Conexão manual",
secoes: [{ nome: "Conexão", params: [w("i:cm-tipo", "Peça", D.nomeConexao(C.tipoConexao, C.matConexao)),
w("i:cm-mat", "Material do catálogo", (D.MATERIAIS[C.matConexao] || {}).nome || "—", "O DN é o dos tubos do nó; a peça precisa existir nesse DN no catálogo do material."),
w("i:cm-como", "Como entra", "grava no nó", "Clique num nó: a peça fica FORÇADA ali. Na Propriedade do nó, \"Voltar ao automático\" desfaz. Ctrl+Z também.")] }] };
};
r.cliqueConexaoManual = function (C, D) {
var E = r.cfg, F = b(), G = a.HidComponentes, H = C.edit, I = H.estado;
if (!G || !E) return;
if (!D) { C.hint("Não achei o ponto — clique em cima de um nó da rede."); return; }
var J = null; try { J = F.rede(I, C.famAval); } catch (Q) { J = null; }
var K = G.noEm(J, D);
if (!K) { C.hint("Clique EM CIMA de um nó (onde dois ou mais tubos se encontram, a até 25 cm em planta)."); return; }
var L = G.opsForcar(I, K, E.tipoConexao);
if (!L.ok) { C.hint(L.motivo); return; }
C.op(L.op);
var M = F.nomeConexao(E.tipoConexao, K.material) + " gravada no nó " + K.id + ".";
try {
var N = F.rede(C.edit.estado, C.famAval), O = G.noEm(N, K, 0.05), P = (N.avisos || []).filter(function (Q) { return Q.x != null && Math.abs(Q.x - K.x) < 0.05 && Math.abs(Q.z - K.z) < 0.05 && Math.abs(Q.y - K.y) < 0.05; });
if (O && O.tipo === E.tipoConexao) M = F.nomeConexao(E.tipoConexao, K.material) + " aplicada no nó " + K.id + ".";
else if (P.length) M = P[P.length - 1].texto;
} catch (Q) {}
C.hint(M + " Clique em outro nó, ou Esc.");
C.marcar();
};
r.voltarAoAutomatico = function (C) {
var D = c(), E = b(), F = a.HidComponentes, G = D && D.editarEstado ? D.editarEstado() : null;
if (!G || !F) return { ok: false, motivo: "O 3D ainda não abriu." };
var H = r._ultimaRede, I = H && H.conexoes ? H.conexoes.filter(function (K) { return K.id === C; })[0] : null;
if (!I) return { ok: false, motivo: "Não achei o nó." };
var J = F.opsAutomatico(G.estado, I);
if (!J.ok) { j(J.motivo); return J; }
D.instOp(J.op); j("Nó " + C + ": voltou à conexão automática.");
return J;
};
r.propsAcessorio = function (C, D) {
var E = b(), F = c(), G = F.editarEstado(), H = r;
var I = E.sinapiDe(E.itemAcessorio(D)), J = E.sistemas(G.estado, F.familiaAvaliar), K = J.de(D.trecho) || J.de(D.novoId);
var L = [{ nome: "Identidade", params: [w("p12:fam", "Família", D.nome), { id: "p12:tipo", rotulo: "Tipo", tipo: "lista", valor: D.variante, opcoes: u(D.famId, D.variante) },
w("p12:sis", "Sistema", E.SISTEMAS[D.sistema].nome), w("p12:nsis", "Nome do sistema", K ? K.codigo + " — " + K.nome : "—"),
w("p12:dn", "DN do tubo", String(D.dn)), w("p12:ff", "Face a face", e(D.comprimento, 3) + " m"), w("p12:tr", "Trechos", [D.trecho, D.novoId].filter(Boolean).join(" | "), "O tubo foi dividido aqui; apagar o acessório emenda.")] },
{ nome: "Orçamento (SINAPI pelo mapa)", params: I.status === "ok"
? [w("io:cod", "Composição", I.codigo + " (" + I.unidade + ")"), w("io:desc", "Descrição", I.descricao, I.descricao)]
: [w("io:pend", "Situação", "pendente", I.motivo)] },
{ nome: "Ações", params: [{ id: "p12:apagar", rotulo: "Acessório", tipo: "botao", rotuloBotao: "Apagar (emenda o tubo)", fn: function () { F.instOp({ op: "apagar", id: D.id }); } }] }];
return { daPeca: true, uid: C, semEditarTipo: true, icone: "link", titulo: D.nome + " (" + D.id + ")", secoes: L, motivoLeitura: D.avisos.join(" "),
onMudar: function (M, N) { H.mudarP12(C, M, N); return H.props(C); } };
};
r.secoesTrechoP12 = function (C) {
var D = b(), E = c(), F = E.editarEstado(), G = D.sistemas(F.estado, E.familiaAvaliar), H = G.de(C.id), I = [], J = r._p12, K = r;
I.push({ nome: "Sistema", params: [w("p12:codSis", "Número do sistema", H ? H.codigo : "—", "Trechos ligados (nó, peça ou acessório no meio) são um sistema, numerado por tipo na ordem do modelo."),
{ id: "p12:nomeSis", rotulo: "Nome do sistema", tipo: "texto", valor: H ? H.nome : "" }] });
var L = D.MATERIAIS[C.material] || {};
if (D.SISTEMAS[C.sistema].grupo === "agua" && !L.secao && !L.flexivel) I.push({ nome: "Acessório neste tubo", params: [
{ id: "p12:acFam", rotulo: "Família", tipo: "lista", valor: J.acFam, opcoes: s.map(function (M) { var N = t(M); return { id: M, rotulo: N ? N.nome : M }; }) },
{ id: "p12:acTipo", rotulo: "Tipo", tipo: "lista", valor: J.acTipo || (u(J.acFam)[0] || {}).id, opcoes: u(J.acFam, J.acTipo) },
{ id: "p12:acColocar", rotulo: "No meio do trecho", tipo: "botao", rotuloBotao: "Colocar (divide o tubo)", fn: function () { K.colocarAcessorioNoMeio(C.id, J.acFam, J.acTipo); } }] });
if (!C.vertical) I.push({ nome: "Paralelos", params: [
{ id: "p12:n", rotulo: "Quantos", tipo: "numero", passo: "1", valor: J.n },
{ id: "p12:esp", rotulo: "Espaçamento (eixo a eixo)", unidade: "m", tipo: "numero", passo: "0.05", valor: J.esp },
{ id: "p12:lado", rotulo: "Lado", tipo: "lista", valor: String(J.lado), opcoes: [{ id: "1", rotulo: "Esquerda do traço" }, { id: "-1", rotulo: "Direita do traço" }] },
{ id: "p12:parCriar", rotulo: "A linha inteira deste trecho", tipo: "botao", rotuloBotao: "Criar paralelos", fn: function () { K.criarParalelos(C.id); } }] });
return I;
};
r.mudarP12 = function (C, D, E) {
var F = c(), G = String(C).replace(/^edit:/, ""), H = String(D).replace(/^p12:/, ""), I = r._p12;
if (H === "nomeSis") return F.instOp({ op: "instSistema", id: G, nome: String(E == null ? "" : E).trim() });
if (H === "tipo") return F.instOp({ op: "instAlterar", id: G, tipoId: String(E) });
if (H === "acFam") { I.acFam = String(E); I.acTipo = ""; return true; }
if (H === "acTipo") { I.acTipo = String(E); return true; }
if (H === "n") { var J = Math.round(f(E, 1)); if (J >= 1 && J <= 10) I.n = J; return true; }
if (H === "esp") { var K = f(E, 0.15); if (K >= 0.02 && K <= 3) I.esp = K; return true; }
if (H === "lado") { I.lado = Number(E) < 0 ? -1 : 1; return true; }
return false;
};
r.opsParalelos = function (C, D, E, F) {
var G = b(), H = G.paralelos(C, D, E); if (!H.ok) return H;
var I = {}; C.instalacoes.trechos.forEach(function (L) { I[L.id] = L; });
var J = [], K = (F || []).slice();
H.copias.forEach(function (L) {
L.forEach(function (M) {
var N = I[M.de], O = G.MATERIAIS[N.material] || {};
var P = { op: "trecho", id: r._proxId("t", K), sistema: N.sistema, material: N.material, p1: M.p1, p2: M.p2 };
if (O.secao === "retangular") { P.larg = N.larg; P.alt = N.alt; if (N.bitola) P.bitola = N.bitola; if (N.iso) P.iso = N.iso; } else P.dn = N.dn;
["pn", "classe", "cabo"].forEach(function (Q) { if (N[Q]) P[Q] = N[Q]; });
if (N.iso && !O.secao) P.iso = N.iso;
if (!N.aplicacaoAuto) P.aplicacao = N.aplicacao;
J.push(P); K.push(P);
});
});
return { ok: true, ops: J, lote: { op: "lote", id: "paralelos-" + D + "-" + J.length + "-" + (K.length), origem: "instalacoes", pedido: "Paralelos de " + D + " (" + H.copias.length + " × " + H.cadeia.length + " trecho(s))", ops: J }, cadeia: H.cadeia, avisos: H.avisos };
};
r.criarParalelos = function (C) {
var D = c(), E = D && D.editarEstado ? D.editarEstado() : null; if (!E) return false;
var F = r._p12, G = r.opsParalelos(E.estado, C, { n: F.n, espacamento: F.esp, lado: F.lado }, D.editarOps ? D.editarOps() : []);
if (!G.ok) { j(G.motivo); m(G.motivo, "aviso"); return false; }
D.editarLote(G.lote);
j(G.ops.length + " trecho(s) paralelo(s) a " + G.cadeia.join(", ") + (G.avisos.length ? " — " + G.avisos.join("; ") : "") + ". Ctrl+Z desfaz tudo.");
return true;
};
var y = "#E0262B";
r.malhasP12 = function (C, D, E) {
var F = b(), G = [], H = r;
(C.acessorios || []).forEach(function (L) {
var M = typeof D === "function" ? D(L.famId, L.variante, { DN: L.dn }) : null, N = F.SISTEMAS[L.sistema].cor, O = [];
var P = new E.Vector3(L.dir.x, L.dir.y, L.dir.z).normalize(), Q = Math.abs(P.y) > 0.95 ? new E.Vector3(1, 0, 0) : new E.Vector3(0, 1, 0);
var R = Q.clone().sub(P.clone().multiplyScalar(P.dot(Q))).normalize(), S = new E.Vector3().crossVectors(P, R);
var T = new E.Matrix4().makeBasis(P, R, S).setPosition(L.centro.x, L.centro.y, L.centro.z);
((M && M.solidos) || []).forEach(function (Y) {
var Z;
if (Y.forma === "caixa") { Z = new E.Mesh(new E.BoxGeometry(Y.dx, Y.dy, Y.dz), H._mat(E, N)); Z.position.set(Y.x, Y.y + Y.dy / 2, Y.z); }
else if (Y.forma === "cilindro") {
Z = new E.Mesh(new E.CylinderGeometry(Y.raio, Y.raio, Y.altura, 18), H._mat(E, N));
if (Y.eixo === "x") { Z.rotation.z = -Math.PI / 2; Z.position.set(Y.x + Y.altura / 2, Y.y, Y.z); }
else if (Y.eixo === "z") { Z.rotation.x = Math.PI / 2; Z.position.set(Y.x, Y.y, Y.z + Y.altura / 2); }
else Z.position.set(Y.x, Y.y + Y.altura / 2, Y.z);
} else return;
Z.updateMatrix(); Z.applyMatrix4(T); O.push(Z);
});
if (H._nivelFeito === "baixo" && a.BimInstNivel) O = H._linhaMalhas(E, L.id, null);
else if (a.HidGeo) {
try {
var U = F.ACESSORIOS[L.acessorio].variantes[L.variante] || {}, V = a.HidGeo.registro({ centro: L.centro, dir: L.dir, comprimento: L.comprimento, dn: L.dn, material: L.material, variante: L.variante, acessorio: L.acessorio, varMaterial: U.material, base: L.base }, { lod: H._lod, frente: a.BimInstColocar ? a.BimInstColocar.frenteAcessorio(L) : null });
O = V.partes.map(function (Y) {
if (Y.papel === "marca") { var Z = H.modoCor === "sistema" ? null : H._matMarca(E, Y); if (!Z) return null; var _ = H._malhaG(E, Y.malha, Z); _.userData.semIfc = true; return _; }
return H._malhaG(E, Y.malha, H._matRegistro(E, L.material, L.sistema, Y.acab || Y.papel));
}).filter(Boolean);
} catch (Y) { O = []; }
}
if (!O.length && H._nivelFeito !== "baixo") {
var W = new E.Mesh(new E.CylinderGeometry(Math.max(L.dn / 1000, 0.015), Math.max(L.dn / 1000, 0.015), L.comprimento, 16), H._mat(E, N));
W.quaternion.setFromUnitVectors(new E.Vector3(0, 1, 0), P); W.position.set(L.centro.x, L.centro.y, L.centro.z); O.push(W);
}
var X = F.sinapiDe(F.itemAcessorio(L));
O.forEach(function (Y) { Y.userData.instPapel = "acessorio"; Y.userData.instNivel = H._nivelFeito; Y.userData.corProduto = true; });
G.push({ id: L.id, ifc: "IFCVALVE", malhas: O, disciplina: "hidraulica", codigo: X.codigo || null, nome: L.nome + " · DN " + L.dn + " (" + L.id + ")", qto: { contagem: 1 } });
});
if (r._desc) {
var I = a.HidGeo, J = {}; (C.trechos || []).forEach(function (L) { J[L.id] = L; });
var K = function (L, M, N, O) {
var P;
if (I) { var Q = I.marcador([L.x, L.y, L.z], N, O || 0.01, { lod: H._lod }); P = H._malhaG(E, Q.partes[0].malha, H._matAp(E, I.aparencia(null, null, "marcador"))); }
else { P = new E.Mesh(new E.SphereGeometry(0.03, 12, 8), H._mat(E, y)); P.position.set(L.x, L.y, L.z); }
P.userData.desconexao = true; G.push({ id: M, malhas: [P], marcador: true, desconexao: true });
};
C.pontasLivres.forEach(function (L) {
var M = J[L.trecho], N = null;
if (M) { var O = Math.hypot(M.p1.x - L.x, M.p1.y - L.y, M.p1.z - L.z) < 0.03, P = O ? M.p1 : M.p2, Q = O ? M.p2 : M.p1; N = [Q.x - P.x, Q.y - P.y, Q.z - P.z]; }
K(L, L.trecho, N, M && I ? I.cotasTubo(M.material, M.dn).de / 2000 : 0.01);
});
(C.conectoresMarcar || C.conectoresLivres).forEach(function (L) { K(L, L.famInst, [0, 1, 0], (L.dn || 20) / 2000); });
}
return G;
};
r.verificarSistemas = function () {
var C = c(), D = C && C.editarEstado ? C.editarEstado() : null; if (!D || !b()) return null;
r._verif = b().verificar(D.estado, C.familiaAvaliar);
r._crit = r.criterios(D.estado, C.familiaAvaliar);
r._achados = r.achadosCorr(D);
r.abrirPainel();
var E = r._verif, F = r._crit;
j((E.total ? "Verificar sistemas: " + E.total + " item(ns) — " + E.erros + " erro(s). A lista está no painel Instalações." : "Verificar sistemas: nada a corrigir (" + E.sistemas.length + " sistema(s)).") +
(F && F.trechos ? " Qualidade do traçado: " + F.nota + "/100 (" + F.conceito + ")" + (F.apontamentos.length ? ", " + F.apontamentos.length + " apontamento(s) de projetista." : ".") : ""));
return E;
};
r.criterios = function (C, D, E) {
var F = a.HidCriterios; if (!F || !C) return null;
try { return F.auditar(F.doEstado(C, D, E)); } catch (G) { return null; }
};
r.critMostrar = function (C) {
var D = r._crit && r._crit.apontamentos[C], E = c(); if (!D || !E) return false;
var F = D.ids.concat(D.obstaculo ? [D.obstaculo] : []).map(function (G) { return "edit:" + G; });
try { if (a.Gestao && a.Gestao._bimVxAtivar) a.Gestao._bimVxAtivar("3d"); } catch (G) {}
try { if (E.selecionar) E.selecionar(F); } catch (G) {}
try { if (E.enquadrarUids) E.enquadrarUids(F); } catch (G) {}
j(D.titulo + ": " + D.texto);
return true;
};
r.achadosCorr = function (C) {
var D = a.HidCorrigir, E = c(); if (!D || !C || !E) return null;
try { return D.achados({ estado: C.estado, avaliarFam: E.familiaAvaliar, ops: E.editarOps ? E.editarOps() : [] }); } catch (F) { return null; }
};
function z(C) { return Array.isArray(C) ? C : []; }
r._achadoDe = function (C, D) { var E = C + D + ":"; return z(r._achados).filter(function (F) { return String(F.chave).indexOf(E) === 0; })[0] || null; };
r._botaoCorrigir = function (C, D) {
var E = r._achadoDe(C, D); if (!E || !E.correcao || E.correcao.tipo === "rt") return "";
return ' <button class="btn sm" data-inst="ach-corrigir" data-k="' + d(E.chave) + '" title="' + d(E.correcao.texto || "") + '">Corrigir</button>';
};
r._htmlAmbientesCorrigir = function () {
var C = a.HidCorrigir, D = c(), E = D && D.editarEstado ? D.editarEstado() : null; if (!C || !E || !z(r._achados).length) return "";
var F = { estado: E.estado, avaliarFam: D.familiaAvaliar }, G = "";
z(E.estado.ambientes).forEach(function (H) {
var I = z(r._achados).filter(function (J) { return J.correcao && /^(inclinacao|ponta|bitola|luva|passante|misturador|cruzamento)$/.test(J.correcao.tipo) && C._int.noAmbiente(F, J, H); }).length;
if (I) G += ' <button class="btn sm" data-inst="amb-corrigir" data-id="' + d(H.id) + '" title="Corrige, um por um, o que se corrige sozinho neste cômodo (prévia antes; um Ctrl+Z desfaz)">Corrigir tudo neste ambiente: ' + d(H.nome || H.id) + " (" + I + ")</button>";
});
return G ? '<div data-inst="amb-corrigir-lista" style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0">' + G + "</div>" : "";
};
r.corrigirAchado = function (C) {
var D = a.HidKitUI, E = z(r._achados).filter(function (F) { return F.chave === C; })[0];
if (!E || !D || !D.corrigirAchado) { j("Corrigir: rode o Verificar sistemas de novo (o modelo mudou)."); return null; }
return D.corrigirAchado(E);
};
r.critCorrigir = function (C) {
var D = r._crit && r._crit.apontamentos[C], E = a.HidKitUI, F = D && D.corrigir; if (!D || !F) return false;
if (F.tipo === "rt") { j("Decisão do RT/estrutural: " + F.texto + " — " + D.texto); return false; }
var G = z(D.ids).map(String).join(","), H = z(r._achados).filter(function (L) { return L.origem === "criterio" && L.regra === D.regra && L.ids.join(",") === G; })[0] || null;
if (H && H.correcao && E && E.corrigirAchado) { E.corrigirAchado(H); return true; }
if (F.tipo === "juntar" && F.ids.length === 2) return r.critJuntar(F.ids[0], F.ids[1]);
if (F.tipo === "ops" && Array.isArray(F.ops) && F.ops.length) {
var I = c(), J = false; try { J = !!(I && I.editarLote && I.editarLote({ op: "lote", id: "hidgas-" + String(new Date().getTime()), origem: "hidcrit", ops: JSON.parse(JSON.stringify(F.ops)) })); } catch (L) { J = false; }
j(J ? "Corrigido: " + F.texto + " (Ctrl+Z desfaz)." : "O editor recusou a correção (" + F.texto + ").");
if (J) { try { var K = I.editarEstado ? I.editarEstado() : null; if (K) r._crit = r.criterios(K.estado, I.familiaAvaliar); } catch (L) {} x(); }
return J;
}
if (E && E.tracarAuto && z(F.aparelhos).length) { E.tracarAuto({ uids: F.aparelhos.map(function (L) { return "edit:" + L; }), todos: true }); return true; }
j("Corrigir: " + D.titulo + " — o trecho não está ligado a um aparelho; ajuste à mão (" + F.texto + ").");
return false;
};
r.critJuntar = function (C, D) {
var E = c(), F = E && E.editarEstado ? E.editarEstado() : null; if (!F) return false;
var G = z(F.estado.instalacoes && F.estado.instalacoes.trechos), H = G.filter(function (N) { return N.id === C; })[0], I = G.filter(function (N) { return N.id === D; })[0];
if (!H || !I) return false;
function J(N, O) { return Math.hypot(N.x - O.x, N.y - O.y, N.z - O.z); }
var K = [[H.p1, I.p2], [I.p1, H.p2]].sort(function (N, O) { return J(O[0], O[1]) - J(N[0], N[1]); })[0];
var L = { op: "trecho", id: C, sistema: H.sistema, material: H.material, dn: H.dn, p1: K[0], p2: K[1] };
if (H.cabo) L.cabo = H.cabo;
var M = false; try { M = E.editarLote({ op: "lote", id: "hidcrit-" + String(new Date().getTime()), origem: "hidcrit", ops: [{ op: "apagar", id: C }, { op: "apagar", id: D }, L] }); } catch (N) { M = false; }
j(M ? "Trechos " + C + " e " + D + " juntados (Ctrl+Z desfaz)." : "O editor recusou juntar " + C + " e " + D + ".");
if (M) r.verificarSistemas();
return M;
};
r.alternarDesconexoes = function (C) { r._desc = !!C; x(); var D = r._ultimaRede; if (C && D) j((D.pontasLivres.length + (D.conectoresMarcar || D.conectoresLivres).length) + " desconexão(ões) marcada(s) em vermelho."); };
r.vistaInst = { manual: null };
r.aoTrocarAba = function (C) {
var D = c(); if (!r.ativo() || !r._barraHidro() || !D || !D.vistaInstalacoes || r.vistaInst.manual != null) return false;
var E = C === "instalacoes" || C === "eletrica";
D.vistaInstalacoes(E); r._pintarBotaoVista(); r._corDaVista(E); return true;
};
r._corDaVista = function (C) {
var D = a.BimInstPadrao, E = D && D.modoCorPadrao ? D.modoCorPadrao() : null;
if (!E || r._modoCorManual) return false;
var F = C ? E : "material";
if (r.modoCor !== F) r.alternarModoCor(F);
return true;
};
r.filtrosAviso = function (C) {
var D = c(), E = a.BimInstPadrao, F = D && D.editarEstado ? D.editarEstado() : null;
if (!C || !E || !F || !b()) { r._avisos = null; r._corVerif = null; x(); return null; }
var G = b().verificar(F.estado, D.familiaAvaliar), H = E.mapaAvisos(G.itens, b().rede(F.estado, D.familiaAvaliar).trechos);
r._avisos = H; r._corVerif = H.mapa; x();
var I = Object.keys(H.mapa).length;
j(I ? "Filtros de aviso: " + I + " peça(s) pintada(s) — " + Object.keys(H.porFiltro).map(function (J) { return E.filtro(J).nome + " " + H.porFiltro[J]; }).join("; ") + "." : "Filtros de aviso: nada a apontar.");
return H;
};
r.alternarVistaInst = function (C) {
var D = c(); if (!D || !D.vistaInstalacoes) return false;
var E = C == null ? !D.vistaInstalacoes() : !!C;
D.vistaInstalacoes(E); r.vistaInst.manual = E; r._pintarBotaoVista(); r._corDaVista(E);
j(E ? "Vista Instalações: arquitetura em cinza translúcido — tubos dentro da parede e sob o piso à vista." : "Vista Instalações desligada: arquitetura opaca.");
return E;
};
r._ifcRef = function () { var C = c(); try { return !!(C && C.ifcReferenciaAberto && C.ifcReferenciaAberto()); } catch (D) { return false; } };
r.aposTracarIfc = function () {
var C = c(); if (!r._ifcRef() || !C || !C.vistaInstalacoes || r.vistaInst.manual === false) return false;
if (!C.vistaInstalacoes()) { C.vistaInstalacoes(true); r._pintarBotaoVista(); r._corDaVista(true); }
try { r.renderPainel(); } catch (D) {}
return true;
};
r._pintarBotaoVista = function () {
try { var C = c(), D = !!(C && C.vistaInstalacoes && C.vistaInstalacoes()); document.querySelectorAll('[data-rv-vb="vista-inst"]').forEach(function (E) { E.setAttribute("aria-pressed", D ? "true" : "false"); }); } catch (E) {}
};
r._barraHidro = function () { try { return !!(a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro()); } catch (C) { return false; } };
r.botaoBarra = function (C, D) {
if (!r.ativo() || !r._barraHidro()) return null;
var E = C("button", "rv-vb"), F = c();
E.type = "button"; E.setAttribute("data-rv-vb", "vista-inst");
E.setAttribute("aria-pressed", F && F.vistaInstalacoes && F.vistaInstalacoes() ? "true" : "false");
E.setAttribute("aria-label", "Vista Instalações"); E.title = "Vista Instalações: paredes, pisos e lajes em cinza translúcido para ver os tubos dentro deles";
E.innerHTML = D("camadas", 14);
E.onclick = function () { r.alternarVistaInst(); };
return E;
};
r.legendaPlanta = function (C) {
r._legenda = !!C;
try { var D = a.Bim2D; if (D && D.plantasAbertas) D.plantasAbertas().forEach(function (E) { D.atualizar(E); }); } catch (E) {}
if (C) j("Legenda de tubulação ligada nas plantas baixas (por sistema e DN).");
};
r.tabela = function () { var C = c(), D = C && C.editarEstado ? C.editarEstado() : null; return D && b() ? b().tabelaPecas(D.estado, C.familiaAvaliar) : null; };
r.esperaConferencia = function (C, D) {
var E = ((C && C.instalacoes && C.instalacoes.trechos) || []).some(function (I) { return I && /^(agua_fria|agua_quente|esgoto|ventilacao|pluvial|industrial|incendio)$/.test(String(I.sistema)); });
function F() { return !!(a.HidCalcUI && a.HidCalcUI.travaDn && a.HidDimensionar && a.HidDnCoerente); }
if (!E || F()) return false;
function G() { m("Não consegui carregar a conferência dos diâmetros: nada foi emitido. Recarregue a página e tente de novo.", "erro"); }
var H = a.Carregar; if (!H || !H.grupo) { G(); return true; }
H.grupo("hidro").then(function () { if (F()) D(); else G(); }, G);
return true;
};
r.baixarXlsx = function () {
var C = c(), D = C && C.editarEstado ? C.editarEstado() : null;
if (r.esperaConferencia(D && D.estado, function () { r.baixarXlsx(); })) return false;
var E = a.HidCalcUI && a.HidCalcUI.travaDn ? a.HidCalcUI.travaDn() : null;
if (E && E.bloqueia) { if (!(a.HidCalcUI.porta && a.HidCalcUI.porta(function () { r.baixarXlsx(); }, "baixar a tabela de peças"))) m(E.texto, "aviso"); return false; }
var F = r.tabela(); if (!F || !F.linhas.length) { m("Nada modelado nas instalações.", "aviso"); return false; }
var G = a.ExcelOrc; if (!G || !G.ensureExcelJS) { m("O gerador de planilha não carregou.", "erro"); return false; }
G.ensureExcelJS(function () {
var H = C && C.editarEstado ? C.editarEstado() : null;
if (r.esperaConferencia(H && H.estado, function () { r.baixarXlsx(); })) return;
var I = a.HidCalcUI && a.HidCalcUI.travaDn ? a.HidCalcUI.travaDn() : null;
if (I && I.bloqueia) { r.baixarXlsx(); return; }
F = r.tabela(); if (!F || !F.linhas.length) return;
var J = new a.ExcelJS.Workbook(), K = J.addWorksheet("Peças MEP");
K.addRow(["Tabela de peças das instalações — OrçaPRO (modelo)"]); K.getRow(1).font = { bold: true, size: 13 };
var L = K.addRow(F.colunas);
L.eachCell(function (M) { M.font = { bold: true, color: { argb: "FFFFFFFF" } }; M.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F2740" } }; M.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; });
F.linhas.forEach(function (M, N) {
var O = K.addRow([M.categoria, M.tipo, M.sistema, M.nomeSistema, M.tamanho, M.comprimento, M.quantidade, M.unidade, M.codigo || "pendente", M.situacao]);
O.getCell(6).numFmt = "#,##0.000"; O.getCell(7).numFmt = "#,##0.000";
if (N % 2) O.eachCell(function (P) { P.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEFF3F8" } }; });
});
[26, 44, 22, 26, 12, 16, 12, 9, 14, 11].forEach(function (M, N) { K.getColumn(N + 1).width = M; });
K.views = [{ state: "frozen", ySplit: 2 }];
J.xlsx.writeBuffer().then(function (M) {
var N = new Blob([M], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), O = document.createElement("a");
O.href = URL.createObjectURL(N); O.download = "tabela-pecas-instalacoes.xlsx"; document.body.appendChild(O); O.click();
setTimeout(function () { URL.revokeObjectURL(O.href); O.remove(); }, 1500);
});
});
return true;
};
function A(C) { return '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' + C + ';margin-right:5px"></span>'; }
function B(C) { return C.status === "ok" ? '<span title="' + d(C.descricao) + '">' + d(C.codigo) + "</span>" : '<span class="muted" title="' + d(C.motivo) + '">pendente</span>'; }
r.htmlP12 = function (C, D) {
var E = b(), F = c(), G = "";
if (D.acessorios && D.acessorios.length) {
G += '<b>Acessórios de tubo</b><table class="tbl" data-inst="acessorios" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Acessório</th><th>Tipo</th><th>DN</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
D.acessorios.forEach(function (P) { G += "<tr><td>" + A(E.SISTEMAS[P.sistema].cor) + d(P.nome) + "</td><td>" + d(E.ACESSORIOS[P.acessorio].variantes[P.variante].rot) + "</td><td>" + P.dn + (P.dnSinapi && !/^DN/.test(P.dnSinapi) && P.dnSinapi !== String(P.dn) ? " (" + d(P.dnSinapi) + "\")" : "") + "</td><td>" + P.n + "</td><td>" + B(P.sinapi) + "</td></tr>"; });
G += "</tbody></table>";
}
if (D.dispositivos && D.dispositivos.length) {
G += '<b>Dispositivos elétricos, luminárias e quadros</b><table class="tbl" data-inst="dispositivos" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Item</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
D.dispositivos.forEach(function (P) { var Q = Array.isArray(P.composicoes) && P.composicoes.length ? P.composicoes : null; G += "<tr><td>" + d(P.rotulo) + "</td><td>" + (P.aDefinir ? "a definir" : P.quantidade != null ? e(P.quantidade, 2) + " " + d(P.unidade || "un") : P.n) + "</td><td>" + (Q ? Q.map(function (R) { return B(R) + " × " + (P.n * (R.qtd != null ? R.qtd : 1)); }).join(" + ") : B(P.sinapi)) + "</td></tr>"; });
G += "</tbody></table>";
}
var H = E.sistemas(C.estado, F.familiaAvaliar);
if (H.lista.length) {
G += '<b>Sistemas</b><table class="tbl" data-inst="sistemas" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Nº</th><th>Nome</th><th>Trechos</th><th>Metros</th></tr></thead><tbody>';
H.lista.forEach(function (P) { G += "<tr><td>" + A(E.SISTEMAS[P.sistema].cor) + d(P.codigo) + "</td><td>" + d(P.nome) + "</td><td>" + P.trechos.length + "</td><td>" + e(P.metros, 2) + "</td></tr>"; });
G += "</tbody></table>";
}
if (r._verif) {
var I = r._verif;
G += '<div data-inst="verificacao" style="font-size:12px;margin:4px 0 10px"><b>Verificar sistemas</b> — ' + (I.total ? I.total + " item(ns), " + I.erros + " erro(s)" : "nada a corrigir") +
'<ul style="margin:4px 0;padding-left:18px">' + I.itens.slice(0, 60).map(function (P, Q) {
return '<li data-inst-verif="' + d(P.tipo) + '" style="color:' + (P.gravidade === "erro" ? "var(--vermelho,#b91c1c)" : "var(--amarelo,#b45309)") + '"><b>' + d(P.rotuloTipo) + ":</b> " + d(P.texto) +
(P.ids.length ? ' <button class="btn sm" data-inst="p12-ir" data-id="' + d(P.ids[0]) + '" title="Mostrar no 3D">ver</button>' : "") + r._botaoCorrigir("v", Q) + "</li>";
}).join("") + "</ul>" + r._htmlAmbientesCorrigir() + "</div>";
}
if (r._crit && r._crit.trechos) {
var J = r._crit, K = { dura: "var(--vermelho,#b91c1c)", alerta: "var(--amarelo,#b45309)", sugestao: "var(--texto2,#475569)" }, L = { dura: "PROIBIDO", alerta: "Alerta", sugestao: "Sugestão" };
G += '<div data-inst="criterios" style="font-size:12px;margin:4px 0 10px"><b>Critério de projetista</b> — <span data-inst-nota="' + J.nota + '">qualidade do traçado <b>' + J.nota + '/100</b> (' + d(J.conceito) + ")</span>" +
(J.apontamentos.length ? "" : " · nada que um projetista estranharia") + '<ul style="margin:4px 0;padding-left:18px">' + J.apontamentos.slice(0, 60).map(function (P, Q) {
return '<li data-inst-crit="' + d(P.regra) + '" style="color:' + K[P.gravidade] + ';margin-bottom:3px"><b>' + L[P.gravidade] + " · " + d(P.titulo) + ":</b> " + d(P.texto) +
' <button class="btn sm" data-inst="crit-ver" data-n="' + Q + '" title="Mostrar no 3D">Mostrar no 3D</button>' +
(P.corrigir ? ' <button class="btn sm" data-inst="crit-corrigir" data-n="' + Q + '" title="' + d(P.corrigir.texto || "") + '">' + (P.corrigir.tipo === "rt" ? "Decisão do RT" : "Corrigir") + "</button>" : "") +
'<details style="color:var(--texto2,#475569)"><summary>Por quê</summary>' + d(P.porque) + ' <i>Fonte: ' + d(P.fonte) + "</i></details></li>";
}).join("") + "</ul></div>";
}
var M = E.legenda(C.estado);
if (M.length) {
G += '<b>Legenda de tubulação</b><div data-inst="legenda" style="font-size:12px;margin:4px 0 10px">' + M.map(function (P) {
return '<div><span style="display:inline-block;width:22px;height:3px;background:' + P.cor + ';vertical-align:middle;margin-right:6px"></span><b>' + d(P.abrev) + "</b> — " + d(P.nome) + ": " + d(P.tamanhos.join(", ")) + " (" + e(P.metros, 2) + " m)</div>";
}).join("") + "</div>";
}
if (r._tabela) {
var N = E.tabelaPecas(C.estado, F.familiaAvaliar);
G += '<b>Tabela de peças</b><div style="max-height:320px;overflow:auto;margin:4px 0 10px"><table class="tbl" data-inst="tabela-pecas" style="font-size:11.5px"><thead><tr>' + N.colunas.map(function (P) { return "<th>" + d(P) + "</th>"; }).join("") + "</tr></thead><tbody>" +
N.linhas.map(function (P) { return '<tr data-id="' + d(P.id) + '"><td>' + d(P.categoria) + "</td><td>" + d(P.tipo) + "</td><td>" + d(P.sistema) + "</td><td>" + d(P.nomeSistema) + "</td><td>" + d(P.tamanho) + "</td><td>" + (P.comprimento != null ? e(P.comprimento, 3) : "") + "</td><td>" + (P.quantidade != null ? e(P.quantidade, 3) : "") + "</td><td>" + d(P.unidade) + "</td><td" + (P.motivo ? ' title="' + d(P.motivo) + '"' : "") + ">" + d(P.codigo || "pendente") + "</td><td>" + d(P.situacao) + "</td></tr>"; }).join("") +
"</tbody></table></div>";
}
var O = r._ifcRef() ? !!(F && F.vistaInstalacoes && F.vistaInstalacoes()) : null;
G += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">' +
(O != null ? '<button class="btn sm' + (O ? " primary" : "") + '" data-inst="p12-ver-ifc" aria-pressed="' + (O ? "true" : "false") + '" title="Deixa o IFC aberto (paredes, pisos, terreno, louças e móveis dele) em cinza translúcido para ver os tubos e as conexões por dentro">' + (O ? "Ver através do IFC: ligado" : "Ver através do IFC") + "</button>" : "") +
'<button class="btn sm" data-inst="p12-verificar">Verificar sistemas</button><button class="btn sm" data-inst="p12-desc">' + (r._desc ? "Ocultar desconexões" : "Mostrar desconexões") + '</button>' +
(a.EletIlumUI ? '<button class="btn sm" data-inst="p12-ilum" title="Ponto de luz, interruptores, eletroduto e fiação da iluminação do ambiente">Ligação da iluminação</button>' : "") +
'<button class="btn sm" data-inst="p12-legenda">' + (r._legenda ? "Tirar a legenda da planta" : "Legenda na planta") + '</button><button class="btn sm" data-inst="p12-tabela">' + (r._tabela ? "Fechar a tabela" : "Tabela de peças") + "</button>" +
(r._tabela ? '<button class="btn sm primary" data-inst="p12-xlsx">Baixar .xlsx</button>' : "") +
(r._barraHidro() ? '<button class="btn sm" data-inst="p12-cores" title="Alterna entre a cor real do material e a cor convencional de cada sistema">' + (r.modoCor === "sistema" ? "Cores: por sistema" : "Cores: do material") + "</button>" : "") +
(r._barraHidro() && a.BimInstPadrao && a.BimInstPadrao.pronto() ? '<button class="btn sm" data-inst="p12-avisos" title="Pinta na cor do filtro de aviso o tubo sem inclinação, a ponta solta e o ponto sem tubo">' + (r._avisos ? "Tirar filtros de aviso" : "Filtros de aviso") + "</button>" : "") + "</div>";
return G;
};
r.cliquePainelP12 = function (C, D) {
if (C === "p12-verificar") { r.verificarSistemas(); return true; }
if (C === "p12-ver-ifc") { r.alternarVistaInst(); r.renderPainel(); return true; }
if (C === "p12-ilum") { if (a.EletIlumUI) a.EletIlumUI.abrir(); return true; }
if (C === "crit-ver") { r.critMostrar(Number(D.getAttribute("data-n"))); return true; }
if (C === "crit-corrigir") { r.critCorrigir(Number(D.getAttribute("data-n"))); return true; }
if (C === "ach-corrigir") { r.corrigirAchado(D.getAttribute("data-k")); return true; }
if (C === "amb-corrigir") { var E = a.HidKitUI; if (E && E.corrigirAmbiente) E.corrigirAmbiente(D.getAttribute("data-id")); return true; }
if (C === "p12-desc") { r.alternarDesconexoes(!r._desc); r.renderPainel(); return true; }
if (C === "p12-cores") { r._modoCorManual = true; r.alternarModoCor(r.modoCor === "sistema" ? "material" : "sistema"); r.renderPainel(); return true; }
if (C === "p12-avisos") { r.filtrosAviso(!r._avisos); r.renderPainel(); return true; }
if (C === "p12-legenda") { r.legendaPlanta(!r._legenda); r.renderPainel(); return true; }
if (C === "p12-tabela") { r._tabela = !r._tabela; r.renderPainel(); return true; }
if (C === "p12-xlsx") { r.baixarXlsx(); return true; }
if (C === "p12-ir") { var F = D.getAttribute("data-id"), G = c(); try { if (G && G.enquadrarUids) G.enquadrarUids(["edit:" + F]); if (a.BimShell) a.BimShell.pintarProps(r.props("edit:" + F)); } catch (H) {} return true; }
return false;
};
r.extrasPaleta = function (C) { var D = r.props(C); return D ? D.secoes : []; };
r.mudarExtra = function (C, D, E) { var F = r.props(C); if (F && typeof F.onMudar === "function") F.onMudar(D, E); };
}
function p(r) {
function s() { return a.BimInstNivel || null; }
function t() { return a.Gestao || null; }
r._nivelFeito = null;
r._ult3d = "3d";
r._vistaAtiva = function () {
var w = t(), x = "3d", y = null;
try { var z = w && w._bimVxEst ? w._bimVxEst() : null; x = (z && z.ativa) || "3d"; y = w && w._bimVxAchar ? w._bimVxAchar(x) : null; } catch (A) { x = "3d"; }
return { id: x, tipo: y && (y.tipo === "2d" || y.tipo === "folha") ? y.tipo : (y && y.tipo === "delim" ? "folha" : "3d"), pv: y && y.pvId ? y.pvId : null };
};
function u(w) {
var x = t(), y = null; try { y = x && x._bimVxAchar ? x._bimVxAchar(w) : null; } catch (z) { y = null; }
return y && y.pvId ? "pv:" + y.pvId : String(w || "3d");
}
function v(w) {
var x = a.Bim2D; if (!x || !x.estado) return r._nivelMem || (r._nivelMem = {});
var y = x.estado(); if (!y.nivel3d || typeof y.nivel3d !== "object" || Array.isArray(y.nivel3d)) { if (!w) return {}; y.nivel3d = {}; }
return y.nivel3d;
}
r.nivelDaVista3d = function (w) { var x = s(), y = v(false)[u(w)]; return x ? x.norm(y, x.padraoVista("3d")) : "alto"; };
r.nivelCena = function () {
var w = r._vistaAtiva(); if (w.tipo === "3d") r._ult3d = w.id;
return r.nivelDaVista3d(r._ult3d);
};
r.nivelDaVista2d = function (w) {
var x = a.BimModeloVista; if (!x || !x.ativo || !x.ativo()) return null;
try { var y = x.estado().vistas[w]; return y ? x.efetivo(y, x.estado()).nivelDetalhe : x.vistaPadrao(/^d2c-/.test(String(w)) ? "corte" : "planta").nivelDetalhe; } catch (z) { return null; }
};
r.nivelAtivo = function () { var w = r._vistaAtiva(); if (w.tipo === "2d") { var x = r.nivelDaVista2d(w.id); if (x) return x; } return r.nivelCena(); };
r.definirNivel3d = function (w, x) {
var y = s(); if (!y || !y.NIVEIS[x]) return false;
v(true)[u(w)] = x;
try { if (a.Bim2D && a.Bim2D._gravar) a.Bim2D._gravar(); } catch (z) {}
r.aplicarNivelCena();
r._pintarBotaoNivel();
j("Nível de detalhe da vista: " + y.NIVEIS[x] + " — " + y.DICAS[x] + ".");
return true;
};
r.aplicarNivelCena = function () {
if (!r._barraHidro()) return false;
var w = r.nivelCena(), x = c();
if (r._nivelFeito === w || !x) return false;
var y = null;
try { y = x.instNivelRefazer ? x.instNivelRefazer() : null; } catch (z) { y = null; }
if (!y || !y.ok) { try { if (x.editarReconstruir) x.editarReconstruir(); } catch (z) {} }
try { a.dispatchEvent(new CustomEvent("bim:nivel-detalhe", { detail: { nivel: w } })); } catch (z) {}
return true;
};
r.aoAtivarVista = function () { r.aplicarNivelCena(); r._pintarBotaoNivel(); };
r.definirNivelAtivo = function (w) {
var x = r._vistaAtiva(), y = s(); if (!y || !y.NIVEIS[w]) return false;
if (x.tipo === "2d" && r.nivelDaVista2d(x.id)) {
try { if (a.Bim2D && a.Bim2D._mudar) a.Bim2D._mudar(x.id, "p6:nd", w); } catch (z) {}
r._pintarBotaoNivel();
j("Nível de detalhe da vista: " + y.NIVEIS[w] + " — " + y.DICAS[w] + ".");
try { if (a.BimShell && a.BimShell.repintarVista) a.BimShell.repintarVista(); } catch (z) {}
return true;
}
return r.definirNivel3d(x.id, w);
};
r.iconeNivel = function (w, x) {
x = x || 14;
var y = '<svg width="' + x + '" height="' + x + '" viewBox="0 0 14 14" aria-hidden="true" focusable="false" data-ico-nivel="' + w + '">' +
'<rect x="1.5" y="1.5" width="11" height="11" fill="#fdfdfd" stroke="#3a3d42" stroke-width="1"/>', z = "", A, B;
if (w === "medio") { for (A = 0; A < 3; A++) for (B = 0; B < 3; B++) if ((A + B) % 2 === 0) z += '<rect x="' + (2 + A * 3.333).toFixed(2) + '" y="' + (2 + B * 3.333).toFixed(2) + '" width="3.33" height="3.33" fill="#6b7076"/>'; }
if (w === "alto") { for (A = 0; A < 5; A++) for (B = 0; B < 5; B++) if ((A + B) % 2 === 0) z += '<rect x="' + (2 + A * 2) + '" y="' + (2 + B * 2) + '" width="2" height="2" fill="#3a3d42"/>'; }
return y + z + "</svg>";
};
r._cssMenuNivel = function () {
if (document.getElementById("rv-css-nivel")) return;
var w = document.createElement("style"); w.id = "rv-css-nivel";
w.textContent = ".rv-menu-nivel{position:fixed;z-index:10050;background:#f5f6f7;border:1px solid #8f959c;box-shadow:2px 2px 4px rgba(0,0,0,.22);padding:2px;min-width:92px;font:12px/1.25 'Segoe UI',Arial,sans-serif;color:#1b1d20}" +
".rv-menu-nivel button{display:flex;align-items:center;gap:7px;width:100%;height:22px;border:1px solid transparent;background:none;padding:0 12px 0 5px;cursor:pointer;color:inherit;font:inherit;text-align:left;border-radius:0}" +
".rv-menu-nivel button:hover,.rv-menu-nivel button:focus-visible{background:#dbe9f7;border-color:#9cc3ea;outline:none}" +
".rv-menu-nivel button[aria-checked=true]{background:#cfe3f6;border-color:#7fb0e2}" +
".rv-menu-nivel .rv-mn-ico{display:inline-flex;width:16px;height:16px;align-items:center;justify-content:center}";
document.head.appendChild(w);
};
r._pintarBotaoNivel = function () {
try {
var w = s(); if (!w) return;
var x = r.nivelAtivo();
document.querySelectorAll('[data-rv-vb="nivel-detalhe"]').forEach(function (y) {
y.innerHTML = r.iconeNivel(x, 14); y.setAttribute("data-nivel", x);
y.title = "Nível de detalhe: " + w.NIVEIS[x] + " (" + w.DICAS[x].toLowerCase() + ")"; y.setAttribute("aria-label", "Nível de detalhe: " + w.NIVEIS[x]);
});
} catch (y) {}
};
r.botaoNivel = function (w) {
if (!r.ativo() || !s() || !r._barraHidro()) return null;
var x = w("button", "rv-vb");
x.type = "button"; x.setAttribute("data-rv-vb", "nivel-detalhe"); x.setAttribute("aria-haspopup", "menu");
x.onclick = function () { r.menuNivel(x); };
setTimeout(function () { r._pintarBotaoNivel(); }, 0);
x.innerHTML = r.iconeNivel("alto", 14);
return x;
};
r._fecharMenuNivel = function () {
if (r._menuNivel && r._menuNivel.parentNode) r._menuNivel.parentNode.removeChild(r._menuNivel);
r._menuNivel = null;
if (r._menuFora) { document.removeEventListener("pointerdown", r._menuFora, true); r._menuFora = null; }
};
r.menuNivel = function (w) {
var x = s(); if (!x) return false;
if (r._menuNivel) { r._fecharMenuNivel(); return false; }
r._cssMenuNivel();
var y = r.nivelAtivo(), z = document.createElement("div");
z.className = "rv-menu-nivel"; z.setAttribute("role", "menu"); z.setAttribute("aria-label", "Nível de detalhe");
var A = "";
x.ORDEM.forEach(function (H) {
A += '<button type="button" role="menuitemradio" aria-checked="' + (H === y ? "true" : "false") + '" data-nivel="' + H + '" title="' + d(x.DICAS[H]) + '">' +
'<span class="rv-mn-ico">' + r.iconeNivel(H, 14) + '</span><span class="rv-mn-tx">' + d(x.NIVEIS[H]) + "</span></button>";
});
z.innerHTML = A;
document.body.appendChild(z);
var B = w && w.getBoundingClientRect ? w.getBoundingClientRect() : { left: 80, bottom: 80, top: 80 };
var C = z.getBoundingClientRect(), D = a.innerWidth || 1200, E = a.innerHeight || 800;
var F = B.top - C.height - 4; if (F < 6) F = Math.min(E - C.height - 6, B.bottom + 4);
z.style.position = "fixed"; z.style.left = Math.max(6, Math.min(B.left, D - C.width - 6)) + "px"; z.style.top = F + "px";
Array.prototype.forEach.call(z.querySelectorAll("button[data-nivel]"), function (H) {
H.onclick = function () { var I = H.getAttribute("data-nivel"); r._fecharMenuNivel(); r.definirNivelAtivo(I); try { if (w) w.focus(); } catch (J) {} };
});
z.addEventListener("keydown", function (H) {
if (H.key === "Escape") { H.preventDefault(); r._fecharMenuNivel(); try { if (w) w.focus(); } catch (K) {} return; }
if (H.key === "ArrowDown" || H.key === "ArrowUp") {
H.preventDefault();
var I = Array.prototype.slice.call(z.querySelectorAll("button")), J = I.indexOf(document.activeElement);
J = H.key === "ArrowDown" ? (J + 1) % I.length : (J - 1 + I.length) % I.length; try { I[J].focus(); } catch (K) {}
}
});
r._menuNivel = z;
r._menuFora = function (H) { if (r._menuNivel && !r._menuNivel.contains(H.target) && H.target !== w && !(w && w.contains(H.target))) r._fecharMenuNivel(); };
document.addEventListener("pointerdown", r._menuFora, true);
var G = z.querySelector('button[aria-checked="true"]') || z.querySelector("button");
try { if (G) G.focus(); } catch (H) {}
return true;
};
r._atalhoNivel = function (w) {
if (!w || !w.altKey || w.ctrlKey || w.metaKey || !r.ativo() || !s()) return;
var x = ({ "1": "baixo", "2": "medio", "3": "alto" })[w.key]; if (!x) return;
var y = w.target, z = y && y.tagName ? y.tagName.toLowerCase() : "";
if (z === "input" || z === "textarea" || z === "select" || (y && y.isContentEditable)) return;
if (!document.querySelector('[data-rv-vb="nivel-detalhe"]')) return;
w.preventDefault(); r.definirNivelAtivo(x);
};
try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", r._atalhoNivel); } catch (w) {}
r.paramNivel3d = function (w) {
var x = s(); if (!x || !r.ativo()) return null;
return { id: "nd3d", rotulo: "Nível de detalhe", tipo: "lista", valor: r.nivelDaVista3d(w), opcoes: x.ORDEM.map(function (y) { return { id: y, rotulo: x.NIVEIS[y] }; }) };
};
}
var q = {
cfg: null,
ativo: function () { try { return !!(a.BimPrevia && BimPrevia.modelador()); } catch (r) { return false; } },
registrarFita: function () {
var r = a.BimRibbon; if (!r) return;
r.SOBRE_MODELADOR = r.SOBRE_MODELADOR || {};
r.SOBRE_MODELADOR.tubo = { emBreve: false, tipo: "alterna", dica: "Tubo de água fria, água quente, esgoto, ventilação ou pluvial: escolha o material e o DN em Propriedades e clique os pontos. Esgoto e pluvial descem pela inclinação, e a cota de saída aparece a cada clique." };
r.SOBRE_MODELADOR.conexao = { emBreve: false, dica: "As conexões saem SOZINHAS onde dois trechos se encontram: joelho 90°/45°, tê, junção, luva e redução, pela geometria e pelo DN. Aqui abre a lista, com a composição SINAPI de cada uma." };
r.SOBRE_MODELADOR.aparelho = { emBreve: false, tipo: "alterna", dica: "Ralo sifonado, ralo seco e caixa sifonada — e as louças da biblioteca RA (bacia, lavatório, chuveiro, caixa d'água) com o ponto de ligação: o tubo que chega no ponto fica ligado." };
r.SOBRE_MODELADOR.eletroduto = { emBreve: false, tipo: "alterna", rotulo: "Eletroduto,\ncaixa e duto", dica: "Eletroduto (corrugado, reforçado, roscável, soldável), caixas 4×2, 4×4 e octogonal, e duto de ar (retangular de chapa ou flexível) — o mesmo jeito de traçar do tubo." };
},
comando: function (r, s, t) {
if (!this.ativo()) { m("Instalações estão na prévia do modelador: abra com ?previa=modelador.", "aviso"); return true; }
if (s && s.ligado === false) { if (c() && c().editarArmar) c().editarArmar(null); this.cfg = null; return true; }
this._G = t || this._G;
if (r === "conexao") { this.abrirPainel(); return true; }
if (r === "tubo") return this.armar("tubo");
if (r === "eletroduto") return this.armar("eletroduto");
if (r === "aparelho") return this.armar("peca", { sistema: "esgoto", peca: "ralo_sifonado" });
return false;
},
_cfgPadrao: function (r, s) {
var t = b(), u = (s && s.sistema) || (r === "eletroduto" ? "eletrica" : (r === "duto" ? "ar" : (r === "eletrocalha" ? "bandeja" : "agua_fria")));
var v = t.SISTEMAS[u], w = t.MATERIAIS[v.material];
var x = { ferramenta: r, sistema: u, material: v.material, dn: w.dn, pn: w.pn || "", classe: w.classe || "", iso: w.iso || "", bitola: w.bitola || "",
larg: w.larg || 0.40, alt: w.alt || 0.25, aplicacao: "", cota: n[u], inclinacao: this.inclinacaoDn(u, w.dn),
peca: (s && s.peca) || (u === "eletrica" ? "caixa_4x2" : "ralo_sifonado"), pecaDn: "", pecaMat: "pvc", alturaPiso: 0.30, dh: 2.50, cotaAuto: !!v.gravidade && this._previaHidro(),
sisEsc: !!(s && s.sistema), dnEsc: 0 };
return x;
},
_aplicarSentido: function (r, s) {
if (!r || !s || !s.gravidade) return;
if (r.sentido === "sobe") this._sobe = true; else if (r.sentido === "desce") this._sobe = false;
},
setaDescida: function (r, s, t, u, v) {
var w = b(), x = w && w.SISTEMAS[t]; if (!x || !x.gravidade || !r || !s) return null;
var y = Math.sqrt(Math.pow(s.x - r.x, 2) + Math.pow(s.z - r.z, 2)); if (!(y > 1e-3)) return null;
var z = f(s.y, 0) - f(r.y, 0);
if (Math.abs(z) / y > 50) return null;
if (Math.abs(z) > 1e-6) return z < 0 ? { de: r, para: s } : { de: s, para: r };
if (!(f(u, 0) > 0)) return null;
return v ? { de: s, para: r } : { de: r, para: s };
},
rotuloTraco: function (r, s) {
var t = this.cfg; if (!t || t.ferramenta === "peca") return null;
var u = b(), v = u && u.SISTEMAS[t.sistema], w = v && v.gravidade ? f(t.inclinacao, 0) : 0;
return { texto: "DN " + t.dn + (w > 0 ? " · " + e(w, 1) + " %" : ""), seta: this.setaDescida(r, s, t.sistema, w, !!this._sobe) };
},
conflitoTraco: function (r, s, t) {
t = t || {}; var u = this.cfg, v = b(), w = a.HidConflito; if (!u || !w || !v || !r || !s || u.ferramenta !== "tubo") return null;
var x = v.SISTEMAS[u.sistema]; if (!x || /^(eletrica|ar|frigorigeno)$/.test(x.grupo || "")) return null;
var y = Math.sqrt(Math.pow(s.x - r.x, 2) + Math.pow(s.z - r.z, 2)), z = !!this._sobe, A = s.y;
if (!t.comY || !isFinite(A)) { A = r.y; if (x.gravidade && f(u.inclinacao, 0) > 0) A = r.y + (z ? 1 : -1) * f(u.inclinacao, 0) / 100 * y; }
var B = { sistema: u.sistema, dn: f(u.dn, 0), material: u.material, p1: { x: r.x, y: r.y, z: r.z }, p2: { x: s.x, y: A, z: s.z } };
var C = this._ctxConflito(); var D = w.avaliar(C, B, { sobe: z });
return D && D.conflitos.length ? D : null;
},
_ctxConflito: function () {
var r = a.HidConflito, s = this._ctx(); if (!r || !r.contextoGuardado || !s || !s.edit || !s.edit.estado) return null;
return r.contextoGuardado(s.edit, s.famAval);
},
_setasPrevia: function (r) {
if (typeof document === "undefined") return;
var s = this, t = c(); if (this._elSetas) this._elSetas.innerHTML = "";
var u = (r || []).filter(function (w) { return w && w.op === "trecho"; }).map(function (w) { return s.setaDescida(w.p1, w.p2, w.sistema, 0, false); }).filter(function (w) { return w; });
if (!u.length || !t || !t.telaDe) { if (this._elSetas) this._elSetas.style.display = "none"; return; }
if (!this._elSetas) { this._elSetas = document.createElement("div"); this._elSetas.className = "bim-inst-setas"; this._elSetas.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:41;pointer-events:none"; document.body.appendChild(this._elSetas); }
this._elSetas.style.display = "";
u.forEach(function (w) {
var x = document.createElement("span"); x.setAttribute("data-seta-descida", "1"); x.textContent = "\u279c";
x.style.cssText = "position:absolute;font:700 16px/16px sans-serif;color:#b0413e;text-shadow:0 0 3px #fff;margin:-8px 0 0 -8px";
x._s = w; s._elSetas.appendChild(x);
});
var v = function () {
if (!s._ligacao || !s._elSetas || !s._elSetas.children.length) { if (s._elSetas) s._elSetas.style.display = "none"; return; }
[].slice.call(s._elSetas.children).forEach(function (w) {
var x = w._s, y = t.telaDe(x.de.x, x.de.y, x.de.z), z = t.telaDe(x.para.x, x.para.y, x.para.z);
if (!y || !z || y.atras || z.atras) { w.style.display = "none"; return; }
var A = Math.atan2(z.y - y.y, z.x - y.x) * 180 / Math.PI;
w.style.display = ""; w.style.left = ((y.x + z.x) / 2) + "px"; w.style.top = ((y.y + z.y) / 2) + "px"; w.style.transform = "rotate(" + A + "deg)"; w.setAttribute("data-ang", String(Math.round(A)));
});
if (typeof requestAnimationFrame === "function") requestAnimationFrame(v);
};
v();
},
armada: function () {
var r = c(), s = r && r._volEstado ? r._volEstado() : null;
return !!(s && s.on && (s.sub === "inst" || (s.sub === "familia" && this._famInst)));
},
sairDaFerramenta: function () {
if (!this.armada()) return false;
var r = c();
try { r.editarArmar(null); } catch (s) {}
this.aoSub(null);
j("Ferramenta encerrada. Clique seleciona.");
return true;
},
aoSub: function (r) {
if (r === "inst") return;
this._interligar = null; this._incHerdada = null; this._ref = null;
if (r !== "familia") this._famInst = false;
var s = !!this.cfg; this.cfg = null;
try {
var t = a.BimRibbon, u = false;
if (t && t.setAtivo) ["tubo", "aparelho", "eletroduto", "eletrocalha", "acessorio-tubo", "linha-ref"].forEach(function (w) { if (t.ativo && t.ativo(w) && t.comando && t.comando(w)) { t.setAtivo(w, false); u = true; } });
if (u && a.BimShell && BimShell.pintarFita) BimShell.pintarFita();
} catch (w) {}
try {
var v = a.BimShell;
if (s && this._esqProps && v && v.pintarProps && v._estado && v._estado.props === this._esqProps) v.pintarProps(null);
this._esqProps = null;
} catch (w) {}
},
armar: function (r, s) {
var t = b(), u = c(); if (!t || !u || !u.editarArmar) { m("O visualizador 3D ainda não abriu.", "aviso"); return false; }
var v = this.cfg;
this._interligar = null;
if (v && this._incHerdada != null) { v.inclinacao = this._incHerdada; } this._incHerdada = null;
this.cfg = this._cfgPadrao(r === "acessorio" || r === "conexao-manual" || r === "linha-ref" ? "tubo" : r, s);
this._ref = null;
if (r === "linha-ref") { this.cfg.ferramenta = "linha-ref"; var w = (s && s.sistema) || (v && v.sistema) || "esgoto"; if (this.cfg.sistema !== w) this.mudarCfg("i:sistema", w);
if (s && s.perfil && s.eletrico) { var x = a.EleEnterrada; if (!x) { m("O motor do perfil elétrico não carregou.", "erro"); return false; } this.cfg.perfil = { ele: 1, dn: x.PADRAO.dn, prof: x.PADRAO.prof }; }
else if (s && s.perfil) { var y = a.HidPerfil; if (!y) { m("O motor do perfil não carregou.", "erro"); return false; } this.cfg.perfil = { dn: y.PADRAO.dn, prof: y.PADRAO.prof, decl: y.minimoDe(y.PADRAO.dn) }; } }
if (r === "acessorio") { this.cfg.ferramenta = "acessorio"; this.cfg.famId = (s && s.famId) || "ra-registro-gaveta"; this.cfg.tipoId = (s && s.tipoId) || ""; }
if (r === "conexao-manual") { this.cfg.ferramenta = "conexao-manual"; this.cfg.tipoConexao = (s && s.tipo) || ""; this.cfg.matConexao = (s && s.material) || ""; }
if (v && r === "tubo" && v.ferramenta === "tubo") { ["sistema", "material", "dn", "pn", "classe", "iso", "cota", "cotaAuto", "inclinacao", "aplicacao", "angulo", "sentido"].forEach(function (B) { this.cfg[B] = v[B]; }, this); }
if (s && s.sistema && r === "tubo" && this.cfg.sistema !== s.sistema) this.mudarCfg("i:sistema", s.sistema);
this._eleDe = null; this._eleGancho2d();
u.editarArmar("inst", {});
try {
var z = a.BimRibbon, A = r === "peca" ? (this.cfg.sistema === "eletrica" ? "eletroduto" : "aparelho") : (r === "acessorio" ? "acessorio-tubo" : this.cfg.perfil ? "" : r);
if (z) { ["tubo", "aparelho", "eletroduto", "eletrocalha", "acessorio-tubo", "linha-ref"].forEach(function (B) { if (z.comando && z.comando(B)) z.setAtivo(B, B === A); }); if (a.BimShell && BimShell.pintarFita) BimShell.pintarFita(); }
} catch (B) {}
this._planoCota();
this.pintarProps();
this.dica();
return true;
},
automatico: function () {
var r = this.cfg; if (!r || r.ferramenta !== "tubo" || r.sisEsc || !this._previaHidro() || !a.HidMao || !a.HidMao.herdar) return false;
var s = this._ctx(); return !(s && s.edit && s.edit.p1);
},
_filtroSis: function () { var r = this.automatico(); return { sistema: r ? null : this.cfg.sistema, sistemas: r ? a.HidMao.sistemasTubo() : null, prefere: r ? this.cfg.sistema : null }; },
_agarrarQualquer: function (r, s, t, u) {
var v = this, w = this.cfg, x = null;
[w.sistema].concat(a.HidMao.sistemasTubo().filter(function (y) { return y !== w.sistema; })).forEach(function (y) {
var z = v.agarrar(r, s, t, y, 0.05, u, null); if (!z) return;
var A = Math.hypot(z.x - t.x, z.z - t.z); if (!x || A < x.d - 1e-6) x = { alvo: z, sistema: y, d: A };
});
return x;
},
_herdarTubo: function (r, s, t) {
var u = this.cfg, v = a.HidMao, w = v && v.herdar ? v.herdar(r, s, t, u, u.dnEsc) : null; if (!w) return "";
var x = b(), y = w.sistema !== u.sistema, z = u.dn;
["sistema", "material", "dn", "pn", "classe", "iso"].forEach(function (B) { u[B] = w[B]; });
var A = x.SISTEMAS[u.sistema];
if (y) { if (n[u.sistema] != null) u.cota = n[u.sistema]; u.aplicacao = ""; u.cotaAuto = !!A.gravidade; }
if (A.gravidade && (y || z !== u.dn)) u.inclinacao = this.inclinacaoDn(u.sistema, u.dn);
return w.trecho == null ? (y ? " " + A.nome + "." : "") : " " + A.nome + ", " + x.MATERIAIS[u.material].nome + ", DN " + u.dn + (w.aviso ? " ⚠ " + w.aviso : (u.dnEsc === u.dn ? " (o que você escolheu)" : "")) + ".";
},
cotaMostrada: function () {
var r = this._ctx(), s = r && r.edit;
return s && s.p1 && this.cfg && this.cfg.ferramenta === "tubo" && this._previaHidro() ? Math.round((s.p1.y - this._baseEmCurso(s)) * 1000) / 1000 : this.alturaTrabalho(false);
},
dnsLista: function () {
var r = this.cfg, s = b(), t = s.MATERIAIS[r.material], u = k(t && t.dns).slice();
if (this.automatico()) ["agua_fria", "esgoto", "pluvial"].forEach(function (v) { k(s.MATERIAIS[s.SISTEMAS[v].material].dns).forEach(function (w) { if (u.indexOf(w) < 0) u.push(w); }); });
return u.sort(function (v, w) { return v - w; });
},
escolhasTubo: function () {
var r = this.cfg, s = b(), t = this._ctx(), u = !(t && t.edit && t.edit.p1) && this._previaHidro(), v = { id: "auto", rotulo: "Do tubo clicado" };
return { solto: u,
sistema: { valor: u && !r.sisEsc ? "auto" : r.sistema, opcoes: (u ? [v] : []).concat(["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"].concat(/^(agua_fria|agua_quente|esgoto|ventilacao|pluvial)$/.test(r.sistema) ? [] : [r.sistema]).map(function (w) { return { id: w, rotulo: s.SISTEMAS[w].nome }; })) },
dn: { valor: u && !r.dnEsc ? "auto" : String(u ? r.dnEsc : r.dn), opcoes: (u ? [v] : []).concat(this.dnsLista().map(function (w) { return { id: String(w), rotulo: "DN " + w }; })) } };
},
aoFimTraco: function () {
if (this._eleDe) { this._eleDe = null; this._eleUlt = null; this.eleNaCaixa = false; this._eleDesenhar(null); }
var r = this, s = this.cfg; if (!s || s.ferramenta !== "tubo") return;
setTimeout(function () { var t = r._ctx(); if (r.cfg === s && t && t.edit && !t.edit.p1) r.pintarProps(); }, 0);
},
dica: function () {
var r = this.cfg; if (!r) return;
var s = b(), t = s.SISTEMAS[r.sistema];
var u;
if (r.ferramenta === "acessorio") u = this.dicaAcessorio();
else if (r.ferramenta === "conexao-manual") u = this.dicaConexaoManual();
else if (r.ferramenta === "linha-ref") u = this.dicaLinhaRef();
else if (r.ferramenta === "peca") u = s.PECAS[r.peca].nome + ": clique onde colocar" + (t.grupo === "eletrica" ? " (altura do piso em Propriedades)" : " (no piso)") + ". Esc encerra.";
else if (!this._previaHidro()) u = t.nome + " " + (s.MATERIAIS[r.material] && s.MATERIAIS[r.material].secao === "retangular" ? Math.round(r.larg * 100) + "×" + Math.round(r.alt * 100) + " cm" : "DN " + r.dn) +
": clique o INÍCIO e os pontos seguintes (cota inicial " + e(r.cota, 2) + " m" + (t.gravidade ? (r.sentido === "sobe" ? ", subindo " : ", descendo ") + e(r.inclinacao, 2) + "%" : "") + "). Clique num ponto de aparelho, na ponta ou no meio de outro tubo para ligar. Esc encerra.";
else u = t.nome + " " + (s.MATERIAIS[r.material] && s.MATERIAIS[r.material].secao === "retangular" ? Math.round(r.larg * 100) + "×" + Math.round(r.alt * 100) + " cm" : "DN " + r.dn) +
": clique o INÍCIO e os pontos seguintes (altura de trabalho " + e(this.alturaTrabalho(false), 2) + " m do nível" + (r.cotaAuto && t.gravidade ? " — automática, logo abaixo do piso" : "") + (t.gravidade ? ", inclinação " + e(r.inclinacao, 2) + "%" : "") + "; o traço anda a 90° e 45°" + (r.angulo === "livre" ? " — ÂNGULO LIVRE ligado" : "") + "). Clique num ponto de aparelho, num tubo vertical, na ponta ou no meio de outro tubo para ligar. Esc encerra.";
if (this._eleLigado()) u += " Entre duas caixas ou tomadas, o eletroduto vai " + this._nomeCaminho().toLowerCase() + " (Propriedades › Caminho).";
j(u);
try { var v = this._ctx(); if (v) v.hint(u); } catch (w) {}
},
_ctx: function () { var r = c(); return r && r._instCtx ? r._instCtx() : null; },
_planoCota: function () {
var r = this._ctx(), s = this.cfg; if (!r || !s || r.edit.p1) return;
r.edit.instY = this.planoY(r.edit.base || 0);
},
planoY: function (r) {
var s = this.cfg, t = b(); r = r || 0; if (!s || !t) return r;
if (s.ferramenta === "peca") return t.PECAS[s.peca].sistemas[0] === "eletrica" ? (s.peca === "caixa_octogonal" ? r + f(s.cota, 2.75) : r + f(s.alturaPiso, 0.3)) : r;
return r + this.alturaTrabalho(false);
},
COBRIMENTO: 0.02,
alturaTrabalho: function (r) {
var s = this.cfg, t = b(); if (!s) return 0;
var u = t && t.SISTEMAS[s.sistema];
if (!s.cotaAuto || !u || !u.gravidade || s.ferramenta === "peca") return f(s.cota, 0);
if (r) return f(n[s.sistema], -0.3);
return h(-(this.COBRIMENTO + f(s.dn, 100) / 2000));
},
_nivelTraco: function (r, s, t) {
var u = a.HidPavimentos, v = a.BimEdit, w = [];
try { w = v && v.niveisAtuais ? v.niveisAtuais() || [] : []; } catch (B) { w = []; }
var x = null, y = u && u.K ? u.K.tolDy : 0.01;
(w || []).forEach(function (B) { if (B && isFinite(+B.elevacao) && Math.abs(+B.elevacao - t) <= y) x = x || B; });
var z = x ? String(x.nome || "Nível") : "da vista";
this._baseTraco = null;
var A = null; try { A = u && u.nivelDaPeca ? u.nivelDaPeca(r, s, w) : null; } catch (B) { A = null; }
if (A && Math.abs(A.cota - t) > y) {
this._baseTraco = { cota: A.cota, nome: A.nome };
return { base: A.cota, aviso: " ⚠ A vista ativa é «" + z + "» (" + e(t, 2) + " m), mas a peça está em «" + A.nome + "» (" + e(A.cota, 2) + " m): o traço usa o nível da peça." };
}
if (!s && x && u && u.K && u.K.foraDosNiveis && u.K.foraDosNiveis.test(String(x.nome || "")))
return { base: t, aviso: " ⚠ A vista ativa é «" + z + "» (" + e(t, 2) + " m): o ponto solto nasce nessa cota. Para a instalação de um pavimento, abra a planta dele ou comece no ponto da peça." };
return { base: t, aviso: "" };
},
_baseEmCurso: function (r) { return this._baseTraco && r && r.p1 ? this._baseTraco.cota : (r && r.base) || 0; },
_proxId: function (r, s) {
var t = 0, u = new RegExp("^" + r + "(\\d+)$");
(s || []).forEach(function (w) { var x = u.exec(String(w && w.id || "")); if (x) t = Math.max(t, parseInt(x[1], 10)); });
this._seq = this._seq || {};
var v = Math.max(t, this._seq[r] || 0) + 1; this._seq[r] = v;
return r + v;
},
agarrar: function (r, s, t, u, v, w, x) {
var y = b(); v = v || 0.15;
if (!t || !r) return null;
function z(H) { var I = H.x - t.x, J = H.z - t.z; return Math.sqrt(I * I + J * J); }
function A(H) { return !!x && Math.abs(H.x - x.x) + Math.abs(H.z - x.z) <= y.TOL + 1e-6 && (H.y == null || x.y == null || Math.abs(H.y - x.y) <= y.TOL + 1e-6); }
var B = null, C = v;
function D(H, I, J) { if (A(H)) return; if (I <= C + 1e-9 && (!B || J < B.prio || (J === B.prio && I < C))) { B = H; B.prio = J; C = I; } }
y.conectoresDoEstado(r, s).forEach(function (H) { if (H.sistema === u) D({ tipo: "aparelho", x: H.x, y: H.y, z: H.z, dn: H.dn, nome: H.nome, famInst: H.famInst, parede: H.parede || null, dirTubo: H.dirTubo || null, papel: H.papel || null, cabe: H.cabe === 1 && H.pecaCabe === 1 ? 1 : 0 }, z(H), 0); });
var E = r.instalacoes || { trechos: [], pecas: [] };
function F(H) { return !!x && (A(H.p1) || A(H.p2)); }
E.trechos.forEach(function (H) {
if (H.sistema !== u || F(H)) return;
var I = Math.abs(H.p1.x - H.p2.x) < 1e-6 && Math.abs(H.p1.z - H.p2.z) < 1e-6, J = Math.min(H.p1.y, H.p2.y), K = Math.max(H.p1.y, H.p2.y);
if (I && w != null && isFinite(w) && w > J + y.TOL && w < K - y.TOL) { D({ tipo: "vertical", x: H.p1.x, y: h(w), z: H.p1.z, dn: H.dn, trecho: H.id }, z(H.p1), 1); return; }
[H.p1, H.p2].forEach(function (L) { D({ tipo: "ponta", x: L.x, y: L.y, z: L.z, dn: H.dn, trecho: H.id }, z(L), 1); });
});
E.pecas.forEach(function (H) { if (H.sistema === u) D({ tipo: "peca", x: H.x, y: H.y, z: H.z, peca: H.peca, id: H.id, hub: H.hub || null }, z(H), 2); });
if (!B) E.trechos.forEach(function (H) {
if (H.sistema !== u || H.vertical || F(H)) return;
var I = H.p2.x - H.p1.x, J = H.p2.z - H.p1.z, K = I * I + J * J; if (!(K > 0)) return;
var L = ((t.x - H.p1.x) * I + (t.z - H.p1.z) * J) / K; if (L <= 0.02 || L >= 0.98) return;
var M = { x: H.p1.x + I * L, y: H.p1.y + (H.p2.y - H.p1.y) * L, z: H.p1.z + J * L };
if (!(y.SISTEMAS[u] && y.SISTEMAS[u].gravidade) && w != null && isFinite(w) && Math.abs(M.y - w) > 0.30) return;
D({ tipo: "meio", x: h(M.x), y: h(M.y), z: h(M.z), dn: H.dn, trecho: H.id }, z(M), 3);
});
if (B && B.tipo === "ponta") {
var G = k(E.pecas).filter(function (H) { var I = y.PECAS[H.peca]; return H.sistema === u && I && /^(caixa_sifonada|ralo_|caixa_inspecao)/.test(H.peca) && Math.hypot(H.x - B.x, H.z - B.z) <= f(I.captura, 0) + y.TOL; })[0];
if (G) B = { tipo: "peca", x: G.x, y: G.y, z: G.z, peca: G.peca, id: G.id, hub: G.hub || null, prio: 2 };
}
return B;
},
agarrarTomadaVent: function (r, s) {
var t = b(), u = 0.15; this._avisoTomada = ""; if (!t || !r || !s) return null;
var v = ((r.instalacoes || {}).trechos || []).filter(function (I) { return I && I.sistema === "esgoto" && I.p1 && I.p2; });
function w(I) { var J = I.p2.x - I.p1.x, K = I.p2.y - I.p1.y, L = I.p2.z - I.p1.z, M = Math.sqrt(J * J + K * K + L * L); return M > 0 && Math.sqrt(J * J + L * L) <= 0.05 * M; }
function x(I, J) { return Math.sqrt((I.x - J.x) * (I.x - J.x) + (I.z - J.z) * (I.z - J.z)); }
function y(I, J) { return Math.sqrt((I.x - J.x) * (I.x - J.x) + (I.y - J.y) * (I.y - J.y) + (I.z - J.z) * (I.z - J.z)); }
var z = this, A = null;
function B(I) { if (!I.predio) return false; A = A || I; return true; }
var C = null;
v.forEach(function (I) {
if (w(I)) {
var J = I.p1.y >= I.p2.y ? I.p1 : I.p2, K = x(J, s);
if (K <= u && B(I)) return;
if (K <= u && (!C || K < C.d)) C = { modo: "topo", t: I, q: J, d: K };
return;
}
var L = I.p2.x - I.p1.x, M = I.p2.z - I.p1.z, N = L * L + M * M; if (!(N > 1e-9)) return;
var O = ((s.x - I.p1.x) * L + (s.z - I.p1.z) * M) / N; if (O <= 0.02 || O >= 0.98) return;
var P = { x: I.p1.x + L * O, y: I.p1.y + (I.p2.y - I.p1.y) * O, z: I.p1.z + M * O }, Q = x(P, s);
if (Q <= u && (!C || Q < C.d)) C = { modo: "corpo", t: I, q: P, d: Q };
});
var D = function () { if (A) z._avisoTomada = " O tubo de queda " + A.id + " é do prédio (Projeto): a ventilação dele já sai do Projeto — a tomada não é feita nele."; return null; };
if (!C) return D();
if (C.modo === "corpo") return { tipo: "tomada", modo: "corpo", x: h(C.q.x), y: i(C.q.y), z: h(C.q.z), dn: Number(C.t.dn) || 0, trecho: C.t.id };
var E = C.t, F = C.q, G = [E], H = true;
while (H) {
H = false;
v.forEach(function (I) {
if (H || !E || G.indexOf(I) >= 0 || !w(I)) return;
var J = I.p1.y <= I.p2.y ? I.p1 : I.p2, K = J === I.p1 ? I.p2 : I.p1;
if (y(J, F) <= t.TOL + 1e-6 && K.y > F.y + 1e-6) { if (B(I)) { H = false; E = null; return; } E = I; F = K; G.push(I); H = true; }
});
if (!E) return D();
}
return { tipo: "tomada", modo: "topo", x: F.x, y: F.y, z: F.z, dn: Number(E.dn) || 0, trecho: E.id };
},
alvoSobreLouca: function (r, s, t, u) {
var v = b(); if (!v || !r || !t || !v.volumesFamilias || !v.conectoresDoEstado) return null;
var w = [], x = []; try { w = v.volumesFamilias(r, s); x = v.conectoresDoEstado(r, s); } catch (C) { return null; }
var y = 0.02, z = null;
var A = isFinite(Number(t.y));
w.forEach(function (C) {
var D = t.x - C.cx, E = t.z - C.cz, F = D * C.ux + E * C.uz, G = -D * C.uz + E * C.ux;
if (Math.abs(F) > C.hl + y || Math.abs(G) > C.hw + y) return;
var H = C.hl * C.hw;
k(x).forEach(function (I) {
if (String(I.famInst) !== String(C.id) || I.sistema !== u) return;
var J = Math.hypot(I.x - t.x, I.z - t.z, A ? (I.y - t.y) * 0.5 : 0);
if (!z || H < z.area - 1e-9 || (Math.abs(H - z.area) <= 1e-9 && J < z.d)) z = { area: H, d: J, k: I };
});
});
if (!z) return null;
var B = z.k;
return { tipo: "aparelho", x: B.x, y: B.y, z: B.z, dn: B.dn, nome: B.nome, famInst: B.famInst, parede: B.parede || null, corpo: true };
},
_caminhoElet: "teto",
caminhoElet: function () { return this._caminhoElet === "parede" ? "parede" : "teto"; },
_nomeCaminho: function (r) { return (r || this.caminhoElet()) === "parede" ? "Pela parede" : "Por cima (teto)"; },
_eleLigado: function () { var r = this.cfg; return !!(a.EleManual && r && r.ferramenta === "eletroduto" && r.sistema === "eletrica" && this._previaHidro()); },
_eleAchar: function (r, s, t) {
var u = a.EleManual, v = c();
if (t && t._alvo) { var w = u.pontaDe(r, t._alvo, 0.12); if (w) return w; }
if (t && isFinite(t.clientX) && v && v.telaDe) {
var x = null;
r.forEach(function (y) {
var z = v.telaDe(y.p[0], y.p[1], y.p[2]); if (!z || z.atras) return;
var A = v.telaDe(y.p[0], y.p[1] + 0.07, y.p[2]), B = Math.max(18, A ? Math.sqrt((A.x - z.x) * (A.x - z.x) + (A.y - z.y) * (A.y - z.y)) : 18);
var C = Math.sqrt((z.x - t.clientX) * (z.x - t.clientX) + (z.y - t.clientY) * (z.y - t.clientY));
if (C <= B && (!x || C < x.d)) x = { P: y, d: C };
});
return x ? x.P : null;
}
return s ? u.pontaDe(r, { x: s.x, z: s.z }, 0.15) : null;
},
_elePlano: function (r, s, t, u) {
var v = this.cfg;
return a.EleManual.plano({ estado: r.edit.estado, avaliar: r.famAval, de: s, para: t, caminho: u || this.caminhoElet(), dn: v.dn, material: v.material, prefixo: "elm-" + Date.now().toString(36) });
},
_eleDeAqui: function (r) { return { id: r.fam.length ? r.fam[0] : r.id, p: { x: r.p[0], y: r.p[1], z: r.p[2] } }; },
eleClique: function (r, s, t) {
if (!this._eleLigado() || !r || !r.edit || (t && (t._ensaio || t._forcar || t._doConector || t._eleLivre))) return false;
var u = r.edit, v = a.EleManual; if (this._eleDe && !u.p1) this._eleDe = null;
if (!u.estado || (u.p1 && !this._eleDe)) return false;
var w = v.pontas(u.estado, r.famAval), x = this._eleAchar(w, s, t);
var y = t ? { clientX: t.clientX, clientY: t.clientY, shiftKey: !!t.shiftKey, altKey: !!t.altKey, _planta: t._planta, _corte: t._corte } : {};
if (!u.p1) {
if (!x) return false;
var z = this._eleDeAqui(x); z.clique = { p: s ? { x: s.x, y: s.y, z: s.z } : z.p, ev: y };
r.inicio(z.p); this._eleDe = z;
r.hint("Saindo da caixa. Caminho: " + this._nomeCaminho() + " (a tecla C troca). Clique a outra caixa, tomada ou interruptor; Esc cancela.");
this.pintarProps();
return true;
}
var A = v.pontaDe(w, { id: this._eleDe.id }, 0.12);
if (!A) { this._eleFim(r); return false; }
if (!x) {
var B = this._eleDe.clique || { p: this._eleDe.p, ev: {} }, C = u.base || 0;
this._eleFim(r);
var D = this.agarrar(u.estado, r.famAval, B.p, this.cfg.sistema, null, C + this.alturaTrabalho(true), null);
this.clique(r, B.p, { _forcar: true, _eleLivre: true, _alvo: D });
if (r.edit.p1) { var E = {}; Object.keys(t || {}).forEach(function (K) { E[K] = t[K]; }); E.clientX = t && t.clientX; E.clientY = t && t.clientY; E._eleLivre = true; this.clique(r, s, E); }
return true;
}
if (x.id === A.id) { r.hint("É a mesma caixa: clique na outra ponta, ou Esc."); return true; }
var F = this.caminhoElet(), G = this._elePlano(r, A, x, F);
if (!G.ok) {
var H = "Não dá para ir " + this._nomeCaminho(F).toLowerCase() + ": " + G.motivo + ".";
if (G.porCima && typeof a.confirm === "function" && a.confirm(H + "\n\nFazer este eletroduto por cima (pelo teto)?")) { F = "teto"; G = this._elePlano(r, A, x, F); }
if (!G.ok) { r.hint(H + " Nada foi criado."); j(H); return true; }
}
this._eleDesenhar(null);
r.op({ op: "lote", id: "elm-lote-" + Date.now().toString(36), origem: "ele-manual", pedido: "Eletroduto à mão entre duas caixas", ops: G.ops });
var I = this._eleDeAqui(x); this._eleDe = null;
r.inicio(I.p); this._eleDe = I; r.marcar();
var J = "Eletroduto criado " + this._nomeCaminho(F).toLowerCase() + ": " + e(G.comprimento, 2) + " m" + (G.curvas ? ", " + G.curvas + (G.curvas > 1 ? " curvas" : " curva") : "") + "." + (G.avisos.length ? " ⚠ " + G.avisos.join("; ") + "." : "") + " Clique a próxima caixa para continuar, ou Esc.";
r.hint(J); j(J); this.pintarProps();
return true;
},
_eleFim: function (r) { this._eleDe = null; this._eleUlt = null; this.eleNaCaixa = false; this._eleDesenhar(null); if (r && r.fim) r.fim(); },
_eleDesenhar: function (r) {
var s = [], t = c(), u;
for (u = 1; r && u < r.length; u++) s.push({ a: { x: r[u - 1][0], y: r[u - 1][1], z: r[u - 1][2] }, b: { x: r[u][0], y: r[u][1], z: r[u][2] }, sistema: "eletrica" });
try { if (t && t.sugestaoInst && (s.length || this._eleRota)) t.sugestaoInst(s.length ? s : null); } catch (v) {}
this._eleRota = s.length ? r : null;
if (!r && typeof document !== "undefined") Array.prototype.forEach.call(document.querySelectorAll("g.ele-man"), function (v) { v.parentNode.removeChild(v); });
},
_elePrevia: function (r, s, t) {
var u = a.EleManual, v = u.pontas(r.edit.estado, r.famAval), w = u.pontaDe(v, { id: this._eleDe.id }, 0.12), x = this._eleAchar(v, s, t);
if (!w || !x || x.id === w.id) { this._eleDesenhar(null); return false; }
var y = this._elePlano(r, w, x);
if (!y.ok) { this._eleDesenhar(null); j(this._nomeCaminho() + " não dá: " + y.motivo + ". Clique para ver a opção por cima, ou tecla C."); return true; }
this._eleDesenhar(y.pontos);
j(this._nomeCaminho() + " · " + e(y.comprimento, 2) + " m" + (y.curvas ? " · " + y.curvas + (y.curvas > 1 ? " curvas" : " curva") : "") + ". Clique para criar (C troca o caminho).");
return true;
},
eleMover: function (r) {
this.eleNaCaixa = false;
var s = this._eleDe ? this._ctx() : null;
if (!s || !s.edit || !s.edit.p1 || !this._eleLigado()) { if (this._eleDe && s && s.edit && !s.edit.p1) { this._eleDe = null; this._eleDesenhar(null); } return false; }
this._eleUlt = { e: { clientX: r.clientX, clientY: r.clientY } };
this.eleNaCaixa = this._elePrevia(s, null, this._eleUlt.e);
return this.eleNaCaixa;
},
eleMover2d: function (r, s) {
var t = this._eleDe ? this._ctx() : null, u = a.Bim2D, v = a.BimInstCon, w = u && u._cache ? u._cache[r] : null;
if (typeof document !== "undefined") Array.prototype.forEach.call(document.querySelectorAll("g.ele-man"), function (D) { D.parentNode.removeChild(D); });
if (!t || !t.edit || !t.edit.p1 || !this._eleLigado() || !w || !w.svg || !s || !v) return;
var x = u.def ? u.def(r) : null; if (!x) return;
var y = x.tipo === "planta" ? { x: s[0], z: s[1] } : v.doDesenho(x, { x: s[0], y: s[1] }); if (!y) return;
this._eleUlt = { id: r, p: s };
if (!this._elePrevia(t, y, null) || !this._eleRota) return;
var z = "http://www.w3.org/2000/svg", A = document.createElementNS(z, "g"), B = "";
A.setAttribute("class", "ele-man"); A.setAttribute("pointer-events", "none");
this._eleRota.forEach(function (D, E) { var F = v.noDesenho(x, { x: D[0], y: D[1], z: D[2] }); if (F) B += (E ? "L" : "M") + h(F.x) + " " + h(F.y); });
var C = document.createElementNS(z, "path"); C.setAttribute("d", B); C.setAttribute("fill", "none"); C.setAttribute("stroke", "#b91c1c"); C.setAttribute("stroke-width", "2"); C.setAttribute("stroke-dasharray", "7 4"); C.setAttribute("vector-effect", "non-scaling-stroke");
A.appendChild(C); w.svg.appendChild(A);
},
_eleRefazerPrevia: function () {
var r = this._eleUlt; if (!r || !this._eleDe) return;
if (r.e) this.eleMover(r.e); else this.eleMover2d(r.id, r.p);
},
_teclaCaminho: function (r) {
var s = q; if (!r || (r.key !== "c" && r.key !== "C") || r.ctrlKey || r.metaKey || r.altKey || !s._eleDe || !s._eleLigado()) return;
var t = r.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable) return;
var u = s._ctx(); if (!u || !u.edit || !u.edit.p1) return;
r.preventDefault(); r.stopImmediatePropagation();
s.mudarCfg("i:caminho", s.caminhoElet() === "parede" ? "teto" : "parede"); s.pintarProps();
},
_eleGancho2d: function () {
var r = a.BimPlantaModelar, s = this; if (!r || !r.mover2d || r._eleManEmb) return;
var t = r.mover2d; r._eleManEmb = true;
r.mover2d = function (u, v, w) { var x = t.apply(this, arguments); try { if (s._eleDe) s.eleMover2d(u, w); } catch (y) {} return x; };
},
infoCaminho: function (r) {
var s = c(), t = a.EleManual; if (!t || !s || !s.editarEstado) return null;
var u = String(r).replace(/^edit:/, ""), v = s.editarEstado(); if (!v) return null;
var w = ((v.estado.instalacoes || {}).trechos || []).filter(function (x) { return String(x.id) === u && x.sistema === "eletrica"; })[0]; if (!w) return null;
return t.caminhoDe(v.estado, function (x, y, z) { return s.familiaAvaliar(x, y, z); }, u);
},
trocarCaminho: function (r, s) {
var t = c(), u = a.EleManual; if (!u || !t || !t.editarEstado || !t.editarLote) return false;
var v = String(r).replace(/^edit:/, ""), w = t.editarEstado(); if (!w) return false;
this._caminhoElet = s === "parede" ? "parede" : "teto";
var x = this.infoCaminho(v); if (x && x.ok && x.onde === this.caminhoElet()) { m("Este eletroduto já vai " + this._nomeCaminho().toLowerCase() + ".", "info"); return false; }
var y = u.refazer({ estado: w.estado, avaliar: function (B, C, D) { return t.familiaAvaliar(B, C, D); }, trecho: v, caminho: this.caminhoElet(), prefixo: "elm-" + Date.now().toString(36) });
if (!y.ok) { var z = "O eletroduto continua como estava: " + y.motivo + "."; m(z, "aviso"); j(z); return false; }
if (!t.editarLote({ op: "lote", id: "elm-troca-" + Date.now().toString(36), origem: "ele-manual", pedido: "Mudar o caminho do eletroduto", ops: y.ops })) { m("Não consegui gravar o novo caminho.", "erro"); return false; }
try { t.selecionar(["edit:" + y.trechos[0]], "trocar"); } catch (B) {}
var A = "Caminho trocado para " + this._nomeCaminho().toLowerCase() + ": " + e(y.comprimento, 2) + " m. Ctrl+Z volta." + (y.avisos.length ? " ⚠ " + y.avisos.join("; ") + "." : "");
m(A, y.avisos.length ? "aviso" : "ok"); j(A);
return true;
},
clique: function (r, s, t) {
if (this.cfg && this.cfg.ferramenta === "conexao-manual") { this.cliqueConexaoManual(r, s); return; }
if (this.cfg && this.cfg.ferramenta === "linha-ref") { this.cliqueLinhaRef(r, s, t); return; }
if (!this._previaHidro()) return this._cliqueMaster(r, s);
var u = this.cfg, v = b(); if (!u || !r || !v) return;
if (!(t && t._ensaio) && !this._ensaio) this.sugestaoLimpar();
if (this.eleClique(r, s, t)) return;
if (!s) { r.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
var w = r.edit, x = w.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] }, y = w.base || 0;
var z = w._travaModo || null; w._travaModo = null;
var A = !!w._paredeModo; w._paredeModo = false;
if (A && !(t && t._corte)) t = { _corte: true, _alvo: null, altKey: false, shiftKey: !!(t && t.shiftKey) };
if (z && w.p1 && !(t && t._corte)) t = { _corte: true, _alvo: null, _trava: z, altKey: false, shiftKey: !!(t && t.shiftKey) };
if (this._interligar && !w.p1 && u.ferramenta === "tubo" && !(t && t._forcar)) {
var B = this._interligar; this._interligar = null;
this.clique(r, { x: B.x, y: B.y, z: B.z }, { _forcar: true, _alvo: B });
if (r.edit && r.edit.p1) return this.clique(r, s, t);
}
if (u.ferramenta === "acessorio") { this.cliqueAcessorio(r, s); return; }
if (u.ferramenta === "peca") {
var C = v.PECAS[u.peca], D = C.sistemas[0] === "eletrica" ? y + f(u.alturaPiso, 0.30) : y;
if (u.peca === "caixa_octogonal") D = y + f(u.cota, 2.75);
var E = { op: "peca", id: this._proxId("k", w.ops), peca: u.peca, sistema: C.sistemas.indexOf(u.sistema) >= 0 ? u.sistema : C.sistemas[0],
x: h(s.x), y: h(D), z: h(s.z), rotY: 0 };
if (u.pecaDn) E.dn = u.pecaDn;
if (C.materiais) E.material = u.pecaMat;
if (C.sistemas[0] === "eletrica") E.alturaPiso = h(D - y);
r.op(E);
r.hint(C.nome + " colocada" + (C.sistemas[0] === "eletrica" && u.peca !== "caixa_octogonal" ? " a " + e(D - y, 2) + " m do piso" : "") + ". Clique para outra, ou Esc.");
r.marcar(); return;
}
var F = !(t && (t._ensaio || t._doConector)) && this.automatico();
var G = v.SISTEMAS[u.sistema], H = this.livre(t) && !(t && t._trava);
if (!(t && t._alvo !== undefined) && !(t && t._corte) && a.HidSelecaoUI && a.HidSelecaoUI.encaixeDoClique) {
var I = a.HidSelecaoUI.encaixeDoClique(F ? null : u.sistema);
if (I) { s = { x: I.P.x, y: I.P.y, z: I.P.z }; t = Object.assign({}, t || {}, { _encaixe: true, _alvo: I.alvo, _sis: I.sistema }); }
}
if (F && !(t && t._alvo !== undefined)) { var J = this._agarrarQualquer(x, r.famAval, s, y + this.alturaTrabalho(true)); if (J) t = Object.assign({}, t || {}, { _forcar: true, _alvo: J.alvo, _sis: J.sistema }); }
var K = "";
if (!w.p1 && u.ferramenta === "tubo" && !(t && t._ensaio) && t && t._alvo && (F || /^(ponta|meio|vertical)$/.test(t._alvo.tipo))) { K = this._herdarTubo(x, t._alvo, t._sis || u.sistema); G = v.SISTEMAS[u.sistema]; }
var L = t && (t._corte || t._forcar || t._encaixe) && t._alvo !== undefined ? t._alvo : this.agarrar(x, r.famAval, s, u.sistema, null, w.p1 ? w.p1.y : y + this.alturaTrabalho(true), w.p1 || null);
if (L && !w.p1 && !K && u.ferramenta === "tubo" && !(t && t._ensaio) && /^(ponta|meio|vertical)$/.test(L.tipo)) K = this._herdarTubo(x, L, u.sistema);
this._encurtar = !!(L && w.p1 && this._contDe && u.ferramenta === "tubo" && L.trecho != null && String(L.trecho) === String(this._contDe.id) && (L.tipo === "meio" || L.tipo === "vertical"));
if (this._encurtar && !(a.HidCanto && a.HidCanto.solta(x, this._contDe.id, this._contDe.naP1 ? "p1" : "p2", r.famAval))) {
this._encurtar = false; r.hint("Esta ponta do tubo já está ligada a outra peça: solte a ligação antes de encurtar. Clique outro ponto, ou Esc."); return;
}
if (this._encurtar) { s = { x: s.x, y: t && t._corte ? s.y : L.y, z: s.z }; L = null; }
var M = false;
if (!L && !this._encurtar && !H && u.ferramenta === "tubo" && !(t && (t._corte || t._forcar || t._encaixe || t._alvo !== undefined))) {
var N = this.alvoSobreLouca(x, r.famAval, s, u.sistema);
if (N) { L = N; M = true; s = { x: N.x, y: N.y, z: N.z }; }
}
if (!w.p1 && !L && !H && u.ferramenta === "tubo" && u.sistema === "ventilacao" && !(t && (t._corte || t._ensaio))) {
var O = this.agarrarTomadaVent(x, s), P = this._avisoTomada || "";
if (O) { L = O; s = { x: O.x, y: O.y, z: O.z }; }
}
var Q = "";
if (!w.p1) { var R = this._nivelTraco(x, L, y); y = R.base; Q = R.aviso + (P || ""); }
else if (this._baseTraco) y = this._baseTraco.cota;
var S = "";
if (L && w.p1 && G && G.gravidade && L.tipo === "ponta" && a.HidMao && a.HidMao.cantoParaMeio) {
var T = a.HidMao.cantoParaMeio(x, L, u.sistema, this._inicio && this._inicio.alvo ? this._inicio.alvo : w.p1);
if (T) { L = T; s = { x: T.x, y: T.y, z: T.z }; S = " — o canto do ramal tem dois tubos: entra no tubo " + T.trecho + " " + Math.round(a.HidMao.DESLOC_CANTO * 100) + " cm " + (T.lado === "montante" ? "antes" : "depois") + " do canto, com junção a 45°"; }
}
this._cantoMsg = S;
var U = null;
if (!L && !(t && t._corte) && !(t && t._ensaio) && !H && a.BimInstConectar && a.BimInstConectar.snapProlongamento) {
U = a.BimInstConectar.snapProlongamento((x.instalacoes || {}).trechos, s, u.sistema, null, w.p1 || null);
if (U) { s = { x: U.x, y: s.y, z: U.z }; this._ultimoSnap = U; }
}
this._ultimaGuia = null;
if (!L && !U && !this._encurtar && !(t && (t._corte || t._ensaio || t._encaixe || t._forcar))) {
var V = this.alinharPonto(w.p1, s, t);
if (V) { s = { x: V.p.x, y: s.y, z: V.p.z }; this._ultimaGuia = V; }
}
if (a.HidGuias && !(t && t._ensaio)) a.HidGuias.limpar();
if (!w.p1) {
this._tomadaVent = null;
if (this._dnTomada) { if (u.sistema === "ventilacao" && u.dn === this._dnTomada.herdado) u.dn = this._dnTomada.antes; this._dnTomada = null; }
if (u.dnEsc && u.dn !== u.dnEsc && !(t && (t._doConector || t._forcar)) && k(v.MATERIAIS[u.material] && v.MATERIAIS[u.material].dns).indexOf(u.dnEsc) >= 0) { u.dn = u.dnEsc; if (G.gravidade) u.inclinacao = this.inclinacaoDn(u.sistema, u.dn); }
if (L && L.tipo === "aparelho" && L.dn > 0 && L.famInst != null && L.dn !== u.dn) {
var W = (x.familias || []).filter(function (wc) { return String(wc.id) === String(L.famInst); })[0], X = W && r.famAval ? r.famAval(W.famId, W.tipoId, W.inst) : null, Y = v.MATERIAIS[u.material];
if (X && X.importada) {
if (Y && (Y.dns || []).indexOf(L.dn) >= 0) { u.dn = L.dn; this.pintarProps(); }
else r.hint("O conector pede DN " + L.dn + ", que " + (Y ? Y.nome : u.material) + " não tem na lista comercial: o tubo segue DN " + u.dn + " e a redução entra no nó.");
}
}
var Z = K;
if (t && !t._ensaio && (t._doConector || t._forcar)) { u.sisEsc = false; if (t._doConector) u.dnEsc = 0; }
if (L && L.tipo === "aparelho" && a.HidMao && !(L.famInst != null && L.dn > 0 && L.dn === u.dn)) {
var _ = a.HidMao.dnDoPonto(x, L, u.sistema), $ = v.MATERIAIS[u.material];
if (_ && _ !== u.dn && $ && ($.dns || []).indexOf(_) >= 0) { u.dn = _; if (G.gravidade) u.inclinacao = this.inclinacaoDn(u.sistema, _); Z = " DN " + _ + " (o do aparelho)."; }
}
if (M) Z += " (clique no corpo da peça: o traço parte do ponto de ligação dela.)";
this._sobe = !!(L && G.gravidade && (L.tipo === "vertical" || L.tipo === "meio" || (L.tipo === "ponta" && this._pontaDeCima(x, L))));
this._aplicarSentido(u, G);
var aa = null; if (L && L.tipo === "aparelho" && L.famInst != null) aa = (x.familias || []).filter(function (wc) { return String(wc.id) === String(L.famInst); })[0] || null;
var ba = !!(aa && a.BimInstCon && a.BimInstCon.ehCaixaRalo && a.BimInstCon.ehCaixaRalo(aa.famId) && L.cabe === 1);
var ca = !!(ba && !L.parede && G.gravidade && L.dirTubo && Math.abs(L.dirTubo.y) < 0.5);
if (ca) this._sobe = /^(entrada|succao)$/.test(String(L.papel || ""));
this._bocaCx = ca ? { y: L.y } : null;
var da = ca ? h(L.y) : h(y + this.alturaTrabalho(this._sobe));
if (L && L.tipo === "aparelho" && !G.gravidade && a.HidMao) da = h(a.HidMao.nivelPonto(da, L.y));
var ea = L ? { x: L.x, y: L.tipo === "vertical" && !(t && (t._corte || t._encaixe)) ? da : L.y, z: L.z } : { x: h(s.x), y: da, z: h(s.z) };
if (L && L.tipo === "peca" && L.hub && !L.boca && da >= L.hub.yBot && da <= L.hub.yTop) ea.y = da;
if (!L && t && t._corte && isFinite(s.y)) ea.y = i(s.y);
if (L && L.tipo === "peca" && G.gravidade && /^esgoto$|^pluvial$/.test(String(u.sistema)) && a.HidBocas && !(t && t._corte)) {
var fa = ((x.instalacoes || {}).pecas || []).filter(function (wc) { return String(wc.id) === String(L.id); })[0];
var ga = L.boca != null ? String(L.boca) : null;
var ha = fa ? a.HidBocas.bocas(x, fa).filter(function (wc) { return ga != null ? String(wc.id) === ga : wc.papel === "saida"; })[0] : null;
if (ha && ga != null) ea = { x: h(ha.x), y: h(ha.y), z: h(ha.z) };
else if (ha && !ha.ocupada) ea = { x: h(ha.x), y: h(ha.y), z: h(ha.z) };
if (ha && !ha.ocupada && !u.dnEsc && f(ha.dn, 0) > 0 && f(ha.dn, 0) !== u.dn) {
var ia = v.MATERIAIS[u.material];
if (ia && (ia.dns || []).indexOf(f(ha.dn, 0)) >= 0) { u.dn = f(ha.dn, 0); u.inclinacao = this.inclinacaoDn(u.sistema, u.dn); Z += " DN " + u.dn + " (o da saída da peça)."; this.pintarProps(); }
}
}
if (U) ea.y = U.y;
if (L && L.tipo === "aparelho") {
var ja = ((x.instalacoes || {}).trechos || []).filter(function (wc) { return wc.sistema === u.sistema && [wc.p1, wc.p2].some(function (xc) { return Math.abs(xc.x - L.x) + Math.abs(xc.z - L.z) <= v.TOL + 1e-6 && Math.abs(xc.y - L.y) <= v.TOL + 1e-6; }); })[0];
if (ja) {
var ka = Math.abs(ja.p1.x - L.x) + Math.abs(ja.p1.z - L.z) <= v.TOL + 1e-6 && Math.abs(ja.p1.y - L.y) <= v.TOL + 1e-6, la = ka ? ja.p2 : ja.p1;
L = { tipo: "ponta", x: la.x, y: la.y, z: la.z, dn: ja.dn, trecho: ja.id, nome: L.nome };
ea = { x: la.x, y: la.y, z: la.z };
}
}
var ma = L && L.tipo === "aparelho" && !ca && (L.parede || Math.abs(L.y - da) > v.TOL) ? this.pernaAparelho(L, da, true) : null, na = 0;
if (ma) {
var oa = [], pa = { x: L.x, y: L.y, z: L.z };
ma.forEach(function (wc) { var xc = this._opTrecho(pa, wc, w.ops); if (v.normTrecho(xc)) { oa.push(xc); w.ops.push(xc); } pa = wc; }, this);
if (oa.length) { w.ops.pop(); r.op(oa[oa.length - 1]); ea = pa; r.marcar(); na = oa.length; }
}
this._inicio = L ? { alvo: JSON.parse(JSON.stringify(L)), nIni: na, idsProv: na ? oa.map(function (wc) { return wc.id; }) : [], provs: na ? w.ops.slice(w.ops.length - na) : [], y: ea.y } : null;
this._traco = { ids: [], fixos: [], flex: !L || (L.tipo === "aparelho"), famInst: L && L.famInst != null ? L.famInst : null };
if (ma && oa && oa.length) { this._traco.ids = oa.map(function (wc) { return wc.id; }); this._traco.fixos = [{ x: L.x, y: L.y, z: L.z }, ma[0]]; }
else if (L && L.tipo === "aparelho") this._traco.fixos = [{ x: L.x, y: L.y, z: L.z }];
this._dnOrigem = (function () {
var wc = L && L.dn != null ? Number(L.dn) || 0 : 0;
((x.instalacoes || {}).trechos || []).forEach(function (xc) { if (xc.sistema === u.sistema && [xc.p1, xc.p2].some(function (yc) { return Math.abs(yc.x - ea.x) + Math.abs(yc.z - ea.z) + Math.abs(yc.y - ea.y) <= 3 * v.TOL + 1e-6; })) wc = Math.max(wc, Number(xc.dn) || 0); });
return wc || null;
})();
this._contDe = null;
if (this._incHerdada != null) { u.inclinacao = this._incHerdada; this._incHerdada = null; }
if (L && L.tipo === "ponta" && L.trecho != null && !ma) {
var qa = ((x.instalacoes || {}).trechos || []).filter(function (wc) { return String(wc.id) === String(L.trecho); })[0];
if (qa) {
var ra = Math.abs(qa.p1.x - L.x) + Math.abs(qa.p1.z - L.z) + Math.abs(qa.p1.y - L.y) <= 3 * v.TOL + 1e-6, sa = ra ? qa.p2 : qa.p1, ta = ra ? qa.p1 : qa.p2;
var ua = Math.hypot(ta.x - sa.x, ta.z - sa.z);
this._contDe = { id: qa.id, longe: { x: sa.x, y: sa.y, z: sa.z }, perto: { x: ta.x, y: ta.y, z: ta.z }, naP1: ra, i: ua > 1e-6 ? (ta.y - sa.y) / ua : null };
if (G.gravidade && ua > 1e-6 && Math.abs(ta.y - sa.y) > 1e-6) { this._incHerdada = u.inclinacao; u.inclinacao = h(Math.abs(ta.y - sa.y) / ua * 100); this._sobe = ta.y > sa.y; this._aplicarSentido(u, G); }
this._contDe.cfg = this._cfgTubo(u, G);
}
}
this._meioAgua = null;
if (L && L.tipo === "meio" && !G.gravidade) {
var va = ((x.instalacoes || {}).trechos || []).filter(function (wc) { return String(wc.id) === String(L.trecho); })[0];
if (va) this._meioAgua = { u: { x: va.p2.x - va.p1.x, z: va.p2.z - va.p1.z }, P: { x: ea.x, z: ea.z }, material: u.material, dn: u.dn };
}
if (L && L.tipo === "meio" && v.dividirTrecho) {
var wa = ((x.instalacoes || {}).trechos || []).filter(function (wc) { return String(wc.id) === String(L.trecho); })[0];
var xa = v.dividirTrecho(x, L.trecho, ea);
if (xa.length) {
w.ops.push(xa[0]); r.op(xa[1]);
if (this._inicio && wa) { this._inicio.nIni += xa.length; this._inicio.tOrig = JSON.parse(JSON.stringify(wa)); this._inicio.idsDiv = xa.map(function (wc) { return wc.id; }); this._inicio.idsProv = (this._inicio.idsProv || []).concat(this._inicio.idsDiv); this._inicio.provs = (this._inicio.provs || []).concat(w.ops.slice(w.ops.length - xa.length)); }
}
}
if (L && L.tipo === "tomada") {
this._inicio = null;
this._tomadaVent = { x: ea.x, y: ea.y, z: ea.z, trecho: L.trecho, idMarcado: null };
if (L.modo === "topo" && L.dn > 0 && L.dn !== u.dn) {
var ya = v.MATERIAIS[u.material];
if (ya && (ya.dns || []).indexOf(L.dn) >= 0) { this._dnTomada = { antes: u.dn, herdado: L.dn }; Z += " DN " + L.dn + " (o do tubo de queda; o próximo traço volta ao DN " + u.dn + ")."; u.dn = L.dn; }
}
if (da > ea.y + v.TOL) {
var za = { x: ea.x, y: da, z: ea.z }, Aa = this._opTrecho(ea, za, w.ops);
if (v.normTrecho(Aa)) { r.op(Aa); r.marcar(); this._traco.ids.push(Aa.id); ea = za; Z += " A ventilação subiu " + e(da - L.y, 2) + " m na vertical a partir do esgoto."; }
} else if (L.modo === "topo") Z += " O topo do tubo de queda já está acima da altura de trabalho: digite uma cota mais alta (Propriedades) para a ventilação subir dele — saindo deitada ela não liga.";
}
r.inicio(ea);
r.hint((L ? "Ligado em " + this._rotAlvo(L) + (ma ? " (desceu embutido até a cota de trabalho)" : "") + "." + Z + " " : "") + "Altura de trabalho " + e(ea.y - y, 2) + " m do nível" +
(G.gravidade ? (this._sobe ? ", subindo " : ", descendo ") + e(u.inclinacao, 2) + "%" : "") + ". Clique o próximo ponto: o traço anda a 90° e 45° (Alt, ou Ângulo livre em Propriedades, para outra direção)." + Q);
this.pintarProps();
return;
}
var Ba = { x: w.p1.x, y: w.p1.y, z: w.p1.z };
if (this._ligacao) { this.confirmarLigacao(); return; }
if (L && (Math.hypot(L.x - Ba.x, L.z - Ba.z) <= v.TOL + 1e-6 && (L.tipo !== "vertical") && Math.abs(f(L.y, Ba.y) - Ba.y) <= 0.10 ||
(this._inicio && this._inicio.alvo && L.tipo === this._inicio.alvo.tipo && Math.hypot(L.x - this._inicio.alvo.x, L.y - this._inicio.alvo.y, L.z - this._inicio.alvo.z) <= v.TOL + 1e-6))) {
r.hint("É o mesmo ponto de onde o traço saiu — clique o destino (outro ponto, tubo ou caixa), ou Esc."); return;
}
if (L && L.tipo === "aparelho" && !(t && t._corte) && !(t && t._ensaio) && !(this._inicio && this._inicio.alvo && this._inicio.alvo.tipo === "aparelho" && Math.hypot(L.x - this._inicio.alvo.x, L.y - this._inicio.alvo.y, L.z - this._inicio.alvo.z) <= v.TOL + 1e-6)) {
var Ca = ((x.instalacoes || {}).trechos || []).filter(function (wc) { return wc.sistema === u.sistema && [wc.p1, wc.p2].some(function (xc) { return Math.abs(xc.x - L.x) + Math.abs(xc.z - L.z) <= v.TOL + 1e-6 && Math.abs(xc.y - L.y) <= v.TOL + 1e-6; }); })[0];
if (Ca) { r.hint("Este ponto de " + (L.nome || "aparelho") + " já tem tubo (" + Ca.id + "). Para derivar dele, clique no meio do tubo ou na ponta — dois tubos no mesmo ponto fariam uma cruzeta."); return; }
}
var Da = null, Ea = this._traco;
if (L && !H && Ea && Ea.flex && a.HidMao && !(t && t._corte)) {
var Fa = null, Ga = f(L.y, NaN);
if (L.tipo === "aparelho" && !G.gravidade && isFinite(Ga) && Math.abs(Ga - Ba.y) > v.TOL && Math.abs(Ga - Ba.y) < a.HidMao.LIMIAR_DEGRAU) Fa = Ga - Ba.y;
if (Fa != null) { Da = this._renivelarTraco(x, Fa, y, G); if (Da.ok) Ba = { x: Ba.x, y: i(Ba.y + Fa), z: Ba.z }; }
}
var Ha = t && t._corte && !L ? this.pontoCorte(Ba, s, H, t._trava) : null;
if (Ha) Ha = this.alinharCorte(Ba, Ha, t);
if (Ha && Ha.tipo === "horizontal" && t._mudaPlano) Ha = null;
if (L && !H && this._inicio && this.tentarLigacao(r, this._inicio, L, y)) return;
this._inicio = null;
var Ia = null, Ja = null, Ka = null, La = 0.15;
if (L && L.tipo === "peca" && !H && !Ha && G.gravidade && !this._sobe && /^esgoto$|^pluvial$/.test(String(u.sistema)) && a.HidBocas) {
var Ma = ((x.instalacoes || {}).pecas || []).filter(function (wc) { return String(wc.id) === String(L.id); })[0];
if (Ma && a.HidBocas.bocas(x, Ma).length) {
var Na = a.HidBocas.entradasLivres(x, Ma, Ba, u.dn);
if (Na.ok && Na.bocas.length) Ia = (L.boca && Na.bocas.filter(function (wc) { var xc = Ba.x - Ma.x, yc = Ba.z - Ma.z, zc = Math.hypot(xc, yc) || 1; return String(wc.id) === String(L.boca) && (wc.dir.x * xc + wc.dir.z * yc) / zc > 0.3; })[0]) || Na.bocas[0];
if (Na.ok && Ia && f(Ia.dn, 0) > f(u.dn, 0)) Ka = f(Ia.dn, 0);
else if (Na.dnDiferente && f(Na.dnBoca, 0) > 0 && f(Na.dnBoca, 0) < f(u.dn, 0)) {
var Oa = this._dnOrigem;
if (Oa != null && Oa > f(Na.dnBoca, 0)) Ja = "o tubo vem de um ramal DN " + Oa + " (bacia / ramal de esgoto) e não entra na caixa sifonada, que só recebe ramal de descarga DN " + Na.dnBoca + " (NBR 8160) - ligue na caixa de inspeção ou no tubo de queda";
else {
var Pa = a.HidBocas.entradasLivres(x, Ma, Ba, Na.dnBoca);
if (Pa.ok && Pa.bocas.length) { Ia = Pa.bocas[0]; Ka = f(Na.dnBoca, 0); }
else if (Pa.erro) Ja = Pa.erro;
}
}
else if (Na.erro) Ja = Na.erro;
}
}
var Qa = Ia ? this.caminhoPlanta(Ba, s, { tipo: "ponto", x: h(Ia.x + Ia.dir.x * La), z: h(Ia.z + Ia.dir.z * La) }, { livre: false, gravidade: true, estado: x, so90: u.angulo === "orto" })
: Ha && Ha.tipo === "horizontal" ? [{ x: Ha.p.x, z: Ha.p.z }] : this.caminhoPlanta(Ba, s, L, { livre: H, gravidade: !!G.gravidade, estado: x, so90: u.angulo === "orto" });
if (Ha && Ha.tipo !== "horizontal") Qa = [];
if (!L && !Ha && Qa.length === 1) {
var Ra = this._fugirSobreposicao(x, Ba, Qa[0], s, u.sistema);
if (Ra === false) { r.hint("O tubo sairia por dentro do tubo que já sai desta boca — clique em outra direção."); return; }
if (Ra) Qa = [Ra];
}
var Sa = this._meioAgua, Ta = null; this._meioAgua = null;
if (Sa && !L && !G.gravidade && !Ha && Qa.length && Math.abs(Ba.x - Sa.P.x) + Math.abs(Ba.z - Sa.P.z) < 1e-6 && a.BimInstConectar && a.BimInstConectar.saida45Agua) {
Ta = a.BimInstConectar.saida45Agua(Sa.u, Sa.P, Qa[0], Sa.material, Sa.dn);
if (Ta) Qa = [{ x: h(Ta.toco.x), z: h(Ta.toco.z) }].concat(Qa.map(function (wc) { return { x: h(wc.x + Ta.desl.x), z: h(wc.z + Ta.desl.z) }; }));
}
var Ua = G.gravidade ? (this._sobe ? 1 : -1) : 0, Va = Ba.y, Wa = Ba, Xa = [];
if (Ha && Ha.tipo !== "horizontal") { Xa.push(Ha.p); Va = Ha.p.y; }
Qa.forEach(function (wc) {
var xc = Math.sqrt((wc.x - Wa.x) * (wc.x - Wa.x) + (wc.z - Wa.z) * (wc.z - Wa.z));
Va = Va + Ua * f(u.inclinacao, 0) / 100 * xc;
if (xc > 0.005) Xa.push({ x: h(wc.x), y: i(Va), z: h(wc.z) });
Wa = wc;
});
var Ya = L && G.gravidade && !this._sobe && (L.tipo === "meio" || L.tipo === "ponta") && Va < L.y - v.TOL;
if (Ya && (!Da || !Da.ok) && Ea && Ea.flex && !H && !(t && t._corte) && a.HidMao) {
var Za = L.tipo === "meio" ? f(u.inclinacao, 2) / 100 * 0.35 : 0;
var _a = i(L.y + Za - Va), $a = this._renivelarTraco(x, _a, y, G);
if ($a.ok) { Da = $a; Ba = { x: Ba.x, y: i(Ba.y + _a), z: Ba.z }; Xa = Xa.map(function (wc) { return { x: wc.x, y: i(wc.y + _a), z: wc.z }; }); Va = i(Va + _a); Ya = false; }
else Da = $a;
}
var ab = L && L.tipo === "meio" ? f(u.inclinacao, 2) / 100 * 0.35 : 0;
var bb = L && G.gravidade && !this._sobe && (L.tipo === "meio" || L.tipo === "ponta") && Va > L.y + ab + v.TOL && a.HidMao && Va - (L.y + ab) < a.HidMao.LIMIAR_DEGRAU;
if (bb && (!Da || !Da.ok) && Ea && Ea.flex && !H && !(t && t._corte)) {
var cb = i(L.y + ab - Va), db = this._renivelarTraco(x, cb, y, G);
if (db.ok) { Da = db; Ba = { x: Ba.x, y: i(Ba.y + cb), z: Ba.z }; Xa = Xa.map(function (wc) { return { x: wc.x, y: i(wc.y + cb), z: wc.z }; }); Va = i(Va + cb); }
}
var eb = false, fb = null, gb = null;
if (Ia) {
var hb = f(u.inclinacao, 0) / 100, ib = Xa.length ? Xa[Xa.length - 1] : Ba;
if (a.HidMao && Ma) {
var jb = a.HidMao.entradaCaixa(x, Ma, Ba, Ka || u.dn, ib.y - hb * La, Ia.id);
if (jb.ok) {
if (jb.rebaixo > 0) {
var kb = a.HidLigar && a.HidLigar.opsRebaixo ? a.HidLigar.opsRebaixo(x, r.famAval, Ma, jb.rebaixo) : null;
if (kb && kb.ops) { fb = { ops: kb.ops, dd: jb.rebaixo }; Ia = jb.boca; }
else gb = "a caixa precisaria descer " + e(jb.rebaixo * 100, 1) + " cm com o prolongador e o arraste recusou" + (kb && kb.erro ? " (" + kb.erro + ")" : "");
} else Ia = jb.boca;
} else if (jb.erro && !jb.dnDiferente) gb = jb.erro;
}
var lb = h(Ia.y + hb * La);
if (Math.abs(ib.y - lb) > v.TOL) { Xa.push({ x: ib.x, y: lb, z: ib.z }); eb = lb > ib.y; }
Xa.push({ x: h(Ia.x), y: h(Ia.y), z: h(Ia.z) });
}
else if (L && L.tipo === "aparelho") this.pernaAparelho(L, Va, false).forEach(function (wc) { Xa.push(wc); });
else if (L && L.tipo === "peca" && L.hub && Va >= L.hub.yBot && Va <= L.hub.yTop) { }
else if (L && L.tipo !== "vertical" && Math.abs(L.y - Va) > v.TOL) Xa.push({ x: h(L.x), y: h(L.y), z: h(L.z) });
if (!Xa.length) { r.hint("Pontos muito próximos — clique um ponto distinto."); return; }
var mb = Ba, nb = [];
for (var ob = 0; ob < Xa.length; ob++) {
var pb = this._sobe && G.gravidade ? this._opTrecho(Xa[ob], mb, w.ops) : this._opTrecho(mb, Xa[ob], w.ops);
if (!v.normTrecho(pb)) { r.hint("Trecho inválido (comprimento zero?)."); return; }
nb.push(pb); mb = Xa[ob];
}
if (Ka) nb.forEach(function (wc) { wc.dn = Ka; });
var qb = this;
var rb = this._contDe; this._contDe = null;
if (rb && rb.cfg !== this._cfgTubo(u, G)) rb = null;
if (rb && nb.length && !this._ligacao) {
var sb = nb[0], B = this._sobe && G.gravidade ? sb.p2 : sb.p1, tb = B === sb.p1 ? sb.p2 : sb.p1;
var ub = ((x.instalacoes || {}).trechos || []).filter(function (wc) { return String(wc.id) === String(rb.id); })[0];
var vb = ub ? (rb.naP1 ? ub.p1 : ub.p2) : rb.perto, wb = ub ? (rb.naP1 ? ub.p2 : ub.p1) : rb.longe;
var xb = ub && a.HidCanto && sb.sistema === ub.sistema && Math.abs(B.x - vb.x) + Math.abs(B.z - vb.z) + Math.abs(B.y - vb.y) <= 3 * v.TOL + 1e-6 ? a.HidCanto.noEixo(wb, vb, tb) : null;
if (xb && xb.encurta && (!this._encurtar || nb.length > 1)) xb = null;
if (xb) {
if (!L || nb.length > 1) {
tb = xb.P; Xa[0] = xb.P;
if (nb.length > 1) { if (this._sobe && G.gravidade) nb[1].p2 = { x: xb.P.x, y: xb.P.y, z: xb.P.z }; else nb[1].p1 = { x: xb.P.x, y: xb.P.y, z: xb.P.z }; }
}
rb.longe = { x: wb.x, y: wb.y, z: wb.z };
var yb = { op: "trecho", id: rb.id };
Object.keys(sb).forEach(function (wc) { if (wc !== "op" && wc !== "id" && wc !== "p1" && wc !== "p2") yb[wc] = sb[wc]; });
if (ub) Object.keys(ub).forEach(function (wc) { if (wc !== "op" && wc !== "id" && wc !== "p1" && wc !== "p2" && wc !== "comprimento" && yb[wc] == null) yb[wc] = ub[wc]; });
if (ub) ["dn", "material", "sistema", "aplicacao", "pn", "classe", "iso", "cabo"].forEach(function (wc) { if (ub[wc] != null) yb[wc] = ub[wc]; });
if (rb.naP1) { yb.p1 = { x: tb.x, y: tb.y, z: tb.z }; yb.p2 = rb.longe; } else { yb.p1 = rb.longe; yb.p2 = { x: tb.x, y: tb.y, z: tb.z }; }
nb[0] = yb;
}
}
var zb = false;
if (L && L.tipo === "meio" && G.gravidade && !this._sobe && /^esgoto$|^pluvial$/.test(String(u.sistema)) && a.HidLigar && nb.length) {
var Ab = nb[nb.length - 1], Bb = Ab.p1, Cb = ((x.instalacoes || {}).trechos || []).filter(function (wc) { return String(wc.id) === String(L.trecho); })[0];
var Db = false;
if (Cb) { var Eb = Cb.p2.x - Cb.p1.x, Fb = Cb.p2.z - Cb.p1.z, Gb = Math.hypot(Eb, Fb), Hb = Ab.p2.x - Ab.p1.x, Ib = Ab.p2.z - Ab.p1.z, Jb = Math.hypot(Hb, Ib);
if (Cb.p1.y < Cb.p2.y) { Eb = -Eb; Fb = -Fb; }
Db = Gb > 1e-6 && Jb > 1e-6 && Math.abs((Eb * Hb + Fb * Ib) / (Gb * Jb) - Math.SQRT1_2) < 0.02; }
if (Cb && !Db) {
var Kb = Math.hypot(Eb, Fb), Lb = Eb / Kb, Mb = Fb / Kb, Nb = -Mb, Ob = Lb, Pb = nb[0].p1;
if ((Pb.x - L.x) * Nb + (Pb.z - L.z) * Ob < 0) { Nb = -Nb; Ob = -Ob; }
var Qb = f(Ab.dn, 0) || f(u.dn, 50), Rb = Math.max(0.15, (f(Cb.dn, 50) + Qb) / 2000 + 0.10), Sb = f(v.inclinacaoMinima ? v.inclinacaoMinima(u.sistema, Qb) : null, 2) / 100;
var Tb = { x: h(L.x), y: h(L.y), z: h(L.z) }, Ub = { x: h(Tb.x - Lb * Rb + Nb * Rb), z: h(Tb.z - Mb * Rb + Ob * Rb) };
Ub.y = i(Tb.y + Sb * Math.hypot(Ub.x - Tb.x, Ub.z - Tb.z));
var Vb = Ab.p1, Wb = { x: Ub.x, y: i(Vb.y - Sb * Math.hypot(Ub.x - Vb.x, Ub.z - Vb.z)), z: Ub.z };
if (Wb.y >= Ub.y - 1e-6) {
var Xb = [], Yb = Vb, Zb = this;
[Wb, Math.abs(Wb.y - Ub.y) > v.TOL ? Ub : null, Tb].forEach(function (wc) { if (!wc) return; if (Math.hypot(wc.x - Yb.x, wc.y - Yb.y, wc.z - Yb.z) < 0.005) { Yb = wc; return; } var xc = Zb._opTrecho(Yb, wc, w.ops); if (v.normTrecho(xc)) Xb.push(xc); Yb = wc; });
if (Xb.length) { nb.pop(); Xb.forEach(function (wc) { nb.push(wc); }); Xa[Xa.length - 1] = Tb; }
} else r.hint("Esgoto no meio do tubo: sem altura para a entrada a 45° (a junção pede " + ((Ub.y - Wb.y) * 100).toFixed(1).replace(".", ",") + " cm a mais) — ficou o tê; confira.");
}
}
var _b = null, $b = [];
try { _b = (w.ops || []).slice(); } catch (wc) { _b = []; }
if (!zb && L && L.tipo === "meio" && v.dividirTrecho) { var ac = Xa[Xa.length - 1]; $b = v.dividirTrecho(x, L.trecho, ac); $b.forEach(function (wc) { w.ops.push(wc); }); }
var bc = !!(Da && Da.ok && Da.ops.length), cc = fb ? fb.ops : [];
var dc = null; if (v.ajustarViradas && G.gravidade && !bc && !cc.length) { try { dc = v.ajustarViradas(x, r.famAval, nb, !!L); } catch (wc) { dc = null; } }
if (dc && dc.ajustes.length) { nb = dc.novos; Xa[Xa.length - 1] = this._sobe && G.gravidade ? nb[nb.length - 1].p1 : nb[nb.length - 1].p2; }
var ec = dc && dc.ajustes.length ? dc.extras : [];
var fc = null; this._transp = null;
if (!G.gravidade && !bc && !cc.length && a.HidTranspAuto && !this._ensaio) { try { fc = a.HidTranspAuto.auto(x, r.famAval, _b, nb, { antes: $b, traco: ((this._traco && this._traco.ids) || []).concat(L && L.trecho != null ? [L.trecho] : []).concat($b.map(function (wc) { return wc.id; })) }); } catch (wc) { fc = null; } }
if (fc && fc.ops.length) r.op({ op: "lote", id: "hid-transp-" + Date.now(), origem: "hidtransp", ops: ec.concat(nb, fc.ops) });
else if (bc || cc.length) r.op({ op: "lote", id: "hid-mao-" + Date.now(), origem: "hidmao", ops: cc.concat(bc ? Da.ops : []).concat(nb) });
else if (ec.length) r.op({ op: "lote", id: "hid-virada-" + Date.now(), origem: "hidvirada", ops: ec.concat(nb) });
else {
nb.forEach(function (wc, xc) { if (xc < nb.length - 1) w.ops.push(wc); });
r.op(nb[nb.length - 1]);
}
var gc = Xa[Xa.length - 1];
var hc = nb.reduce(function (wc, xc) { var yc = v.geometria(xc.p1, xc.p2); return wc + yc.comprimento; }, 0);
var ic = nb.length + (nb.length > 1 ? " trechos" : " trecho") + " (" + e(hc, 2) + " m)";
if (Ta) ic += " — saída a 45° no meio do tubo de água: tê de 90° + toco de " + e(Ta.L * 100, 1) + " cm + joelho de 45° (não existe tê a 45° na água)" + (Ta.semMedida ? " ⚠ sem a medida das peças no catálogo: toco de 10 cm, confira" : "");
if (G.gravidade) ic += ", cota de saída " + e(gc.y - y, 3) + " m (desnível " + e(Ba.y - gc.y, 3) + " m)";
if (t && t._trava && a.HidTrava) ic += " — travado: " + (a.HidTrava.NOMES[t._trava] || t._trava);
if (Ha && Ha.tipo !== "horizontal" && G.gravidade && ((!this._sobe && Ha.p.y > Ba.y + 1e-6) || (this._sobe && Ha.p.y < Ba.y - 1e-6))) ic += " ⚠ o trecho SOBE contra o escoamento (o esgoto desce de p1 para p2): confira o sentido";
if (dc && dc.ajustes.length) ic += " — virada afastada " + dc.ajustes.map(function (wc) { return wc.mm + " mm (trecho " + wc.trecho + ")"; }).join(", ") + ": o trecho entre as conexões era mais curto que o encaixe conexão-conexão";
if (dc && dc.avisos.length) ic += " ⚠ " + dc.avisos.join("; ");
if (Ia) ic += " — termina na " + Ia.id + " da " + qb._rotAlvo(L) + (eb ? " ⚠ o traço veio MAIS BAIXO que a entrada: o último pedaço sobe contra o escoamento — suba a altura de trabalho" : "");
if (Ka) ic += " - o tubo chega na caixa no DN da entrada (DN " + Ka + ")";
if (Ja) ic += " ⚠ " + Ja + ": o traço ficou como foi, ao centro da peça";
if (Ya) ic += " ⚠ chegou " + e((L.y - Va) * 100, 1) + " cm ABAIXO do tubo de destino: o trecho sobe para ligar — baixe o ramal de destino ou suba a altura de trabalho";
if (Da && Da.ok) ic += " — o traço " + (Da.dy > 0 ? "subiu " : "desceu ") + e(Math.abs(Da.dy) * 100, 1) + " cm inteiro para chegar no destino sem degrau (a mesma declividade)";
else if (Da && !Da.ok && Da.erro && (Ya || (L && L.tipo === "aparelho"))) ic += " (não deu para renivelar o traço: " + Da.erro + ")";
if (fb) ic += " — a caixa desceu " + e(fb.dd * 100, 1) + " cm com o prolongador (a entrada fica acima do fecho hídrico; os tubos dela desceram junto)";
else if (Ia && !eb && Math.abs(Ia.y - Xa[Xa.length - 1].y) < 1e-6 && a.HidMao) ic += ", entra na altura em que chega";
if (gb) ic += " ⚠ " + gb;
if (G.gravidade && this._sobe && this._bocaCx && /^esgoto$|^pluvial$/.test(String(u.sistema)) && Ba.y + f(u.dn, 100) / 2000 <= y + 1e-6) {
var jc = y, kc = f(u.dn, 100) / 2000, lc = 0, mc = null, nc = Ba;
Xa.forEach(function (wc) {
if (mc != null) return;
var xc = Math.sqrt(Math.pow(wc.x - nc.x, 2) + Math.pow(wc.z - nc.z, 2));
if (xc < 1e-3) { nc = wc; return; }
if (nc.y + kc > jc + 1e-6) mc = lc;
else if (wc.y + kc > jc + 1e-6 && Math.abs(wc.y - nc.y) > 1e-9) mc = lc + xc * (jc - kc - nc.y) / (wc.y - nc.y);
lc += xc; nc = wc;
});
if (mc != null) ic += " ⚠ o ramal sobe " + e(u.inclinacao, 1) + " % e fura o piso a " + Math.round(mc * 100) + " cm da caixa: desça a caixa com o Prolongador ou comece o ramal mais baixo";
}
if (fc && fc.postas.length) {
var oc = fc.postas[fc.postas.length - 1]; this._transp = { P: oc.P, primeiro: oc.novo, fim: { x: gc.x, y: gc.y, z: gc.z } };
ic += " — curva de transposição " + (fc.postas.length > 1 ? "em " + fc.postas.length + " cruzamentos" : oc.rotulo) + ". Espaço: passa para o outro tubo ou vira";
}
if (fc && fc.recusas.length) ic += " ⚠ cruza o tubo " + fc.recusas.map(function (wc) { return wc.outro; }).join(", ") + " sem curva de transposição: " + String(fc.recusas[0].motivo || "").replace(/^Curva de transposição não cabe aqui: /, "").replace(/\.$/, "");
if (a.HidMao && a.HidMao._int && a.HidMao._int.colide && !H) {
try {
var pc = (this._traco ? this._traco.ids : []).concat(L && L.trecho != null ? [L.trecho] : []).concat(nb.map(function (wc) { return wc.id; }));
var qc = nb.filter(function (wc, xc) { return !(xc === 0 && qb._traco && qb._traco.ids.length === 0 && qb._traco.famInst != null); }).map(function (wc) { return { a: wc.p1, b: wc.p2, sistema: wc.sistema }; });
if (fc && (fc.postas.length || fc.recusas.length)) pc = pc.concat(fc.postas.concat(fc.recusas).map(function (wc) { return wc.outro; }), fc.ops.map(function (wc) { return wc.id; }));
var rc = qc.length ? a.HidMao._int.colide(x, r.famAval, qc, u.dn, pc, [L && L.famInst, this._traco && this._traco.famInst]) : null;
if (rc) ic += " ⚠ o traço " + rc + " — confira (Ctrl+Z desfaz)";
} catch (wc) {}
}
if (this._traco) nb.concat(fc ? this._pedacosDe(fc, nb) : []).forEach(function (wc) { if (qb._traco.ids.indexOf(wc.id) < 0) qb._traco.ids.push(wc.id); });
if (L) { this._traco = null; r.fim(); this._sobe = false; this._bocaCx = null; this._planoCota(); r.hint(ic + " — ligado em " + qb._rotAlvo(L) + (qb._cantoMsg || "") + ". Clique o início do próximo, ou Esc."); }
else {
r.inicio(gc); r.hint(ic + ". Continuando do fim — clique o próximo ponto, ou Esc.");
if (u.ferramenta === "tubo" && nb.length) {
var sc = nb[nb.length - 1], tc = !!(this._sobe && G.gravidade), uc = tc ? sc.p1 : sc.p2, vc = tc ? sc.p2 : sc.p1;
this._contDe = { id: sc.id, longe: { x: vc.x, y: vc.y, z: vc.z }, perto: { x: uc.x, y: uc.y, z: uc.z }, naP1: tc, i: null, cfg: this._cfgTubo(u, G) };
if (fc && fc.ops.length) this._contRefaz(fc.estado, gc);
}
}
this._ultimaSaida = gc.y - y;
r.marcar();
this.pintarProps();
},
_pedacosDe: function (r, s) {
var t = g(r.estado && r.estado.instalacoes && r.estado.instalacoes.trechos), u = [];
s.forEach(function (v) { var w = Math.sqrt(Math.pow(v.p2.x - v.p1.x, 2) + Math.pow(v.p2.y - v.p1.y, 2) + Math.pow(v.p2.z - v.p1.z, 2)); if (!(w > 0)) return;
t.forEach(function (x) { if (x.sistema !== v.sistema) return; var y = ["p1", "p2"].every(function (z) { var A = Math.sqrt(Math.pow(x[z].x - v.p1.x, 2) + Math.pow(x[z].y - v.p1.y, 2) + Math.pow(x[z].z - v.p1.z, 2)), B = Math.sqrt(Math.pow(x[z].x - v.p2.x, 2) + Math.pow(x[z].y - v.p2.y, 2) + Math.pow(x[z].z - v.p2.z, 2)); return A + B - w < 1e-4; }); if (y) u.push({ id: x.id }); }); });
return u;
},
_contRefaz: function (r, s) {
var t = this._contDe; if (!t) return;
var u = g(r && r.instalacoes && r.instalacoes.trechos).filter(function (x) { return ["p1", "p2"].some(function (y) { return Math.abs(x[y].x - s.x) + Math.abs(x[y].y - s.y) + Math.abs(x[y].z - s.z) < 1e-3; }); }); if (u.length !== 1) return;
u = u[0]; var v = Math.abs(u.p1.x - s.x) + Math.abs(u.p1.y - s.y) + Math.abs(u.p1.z - s.z) < 1e-3, w = v ? u.p2 : u.p1;
t.id = u.id; t.naP1 = v; t.longe = { x: w.x, y: w.y, z: w.z };
},
girarTransposicao: function (r) {
var s = c(), t = a.HidTranspAuto; if (!s || !t || !r || !r.P) return false;
var u = s.editarEstado ? s.editarEstado() : null; u = u && u.estado; if (!u || !t.curvaEm(u, r.P)) return false;
var v = this._transpMem;
var w = t.ciclo(u, s.familiaAvaliar, s.editarOps ? s.editarOps() : [], r.P, { primeiro: r.primeiro != null ? r.primeiro : (v && Math.abs(v.P.x - r.P.x) + Math.abs(v.P.y - r.P.y) + Math.abs(v.P.z - r.P.z) < 0.02 ? v.primeiro : null) });
if (!w.ok) { j("Curva de transposição: " + w.motivo); return true; }
var x = r.fim && this._ctx ? this._ctx() : null, y = { op: "lote", id: "hid-transp-" + Date.now(), origem: "hidtransp", ops: w.ops };
if (x && x.edit && x.edit.p1) x.op(y); else s.editarLote(y);
this._transpMem = { P: w.P, primeiro: w.novo };
if (r.fim) {
this._transp = { P: w.P, primeiro: w.novo, fim: r.fim };
var z = s.editarEstado ? s.editarEstado() : null; if (z && z.estado) this._contRefaz(z.estado, r.fim);
if (this._traco) { var A = this._traco.ids; w.ops.forEach(function (C) { if (C.op === "trecho" && String(w.novo) === String(C.id) && A.indexOf(C.id) < 0) A.push(C.id); }); }
}
var B = "Curva de transposição " + w.rotulo + ". Espaço de novo muda outra vez."; j(B); try { if (x) x.hint(B); } catch (C) {}
return true;
},
mudarAltura: function (r) {
if (!this._previaHidro()) return false;
var s = this._ctx(), t = this.cfg, u = b(); if (!s || !t || !u || !s.edit || !s.edit.p1 || t.ferramenta === "peca" || t.ferramenta === "linha-ref") return false;
var v = s.edit, w = this._baseEmCurso(v), x = { x: v.p1.x, y: v.p1.y, z: v.p1.z }, y = i(w + f(r, 0));
if (Math.abs(y - x.y) <= 1e-3) return false;
var z = u.SISTEMAS[t.sistema], A = { x: x.x, y: y, z: x.z };
var B = this._sobe && z.gravidade ? this._opTrecho(A, x, v.ops) : this._opTrecho(x, A, v.ops);
if (!u.normTrecho(B)) return false;
s.op(B); s.inicio(A); s.marcar(); this._inicio = null;
if (this._traco) this._traco.ids.push(B.id);
var C = z.gravidade && ((!this._sobe && y > x.y) || (this._sobe && y < x.y));
var D = (y > x.y ? "Subiu " : "Desceu ") + e(Math.abs(y - x.y), 2) + " m na vertical (joelhos no pé e no topo). Altura de trabalho agora " + e(y - w, 2) + " m — continue o traço." +
(C ? " ⚠ o esgoto não pode SUBIR no sentido do escoamento: confira (desenhe a partir do tubo de queda para subir até o aparelho)." : "");
j(D); try { s.hint(D); } catch (E) {}
return true;
},
pontoCorte: function (r, s, t, u) {
if (u && a.HidTrava) { var v = a.HidTrava.pontoTravado(r, s, u, this._setaDir); if (v) return v; }
var w = s.x - r.x, x = s.z - r.z, y = Math.sqrt(w * w + x * x), z = s.y - r.y;
if (t) return { tipo: "livre", p: { x: h(s.x), y: i(s.y), z: h(s.z) } };
var A = Math.atan2(z, y), B = Math.PI / 4, C = Math.round(A / B), D = Math.sqrt(y * y + z * z);
if (Math.abs(C) >= 2) return { tipo: "vertical", p: { x: r.x, y: i(r.y + (z >= 0 ? 1 : -1) * Math.abs(z)), z: r.z } };
if (C === 0) return { tipo: "horizontal", p: { x: h(s.x), y: r.y, z: h(s.z) } };
var E = Math.SQRT1_2 * D, F = y > 1e-9 ? w / y : 0, G = y > 1e-9 ? x / y : 0;
return { tipo: "inclinado", p: { x: h(r.x + F * E), y: i(r.y + (z >= 0 ? E : -E)), z: h(r.z + G * E) } };
},
alvoEm: function (r) {
if (!this._previaHidro()) return false;
var s = this._ctx(), t = this.cfg; if (!s || !t || !r || t.ferramenta === "peca") return false;
var u = s.edit, v = u.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
if (this.automatico() && this._agarrarQualquer(v, s.famAval, { x: r.x, z: r.z }, (u.base || 0) + this.alturaTrabalho(true))) return true;
return !!this.agarrar(v, s.famAval, { x: r.x, z: r.z }, t.sistema, null, u.p1 ? u.p1.y : (u.base || 0) + this.alturaTrabalho(true), u.p1 || null);
},
_pontoDigCorte: function (r, s, t, u, v) {
var w;
if (v !== null) {
var x = a.BimInstCon, y = x.doDesenho(r, { x: 0, y: 0 }), z = x.doDesenho(r, { x: 1, y: 0 }); if (!y || !z) return null;
var A = z.x - y.x, B = z.z - y.z, C = Math.sqrt(A * A + B * B); if (!(C > 1e-9)) return null;
var D = Math.cos(v * Math.PI / 180), E = Math.sin(v * Math.PI / 180); w = { x: D * A / C, y: E, z: D * B / C };
} else {
if (!t) return null;
var F = t.x - s.x, G = t.y - s.y, H = t.z - s.z, I = Math.sqrt(F * F + G * G + H * H); if (!(I > 1e-6)) return null;
w = { x: F / I, y: G / I, z: H / I };
}
return { x: h(s.x + w.x * u), y: i(s.y + w.y * u), z: h(s.z + w.z * u) };
},
_fecharDigCorte: function () {
var r = this._digCorte; this._digCorte = null; if (!r) return;
try { if (r.box.contains(document.activeElement)) document.activeElement.blur(); r.box.parentNode.removeChild(r.box); } catch (s) {}
},
_confirmarDigCorte: function () {
var r = this._digCorte, s = a.Bim2D, t = a.BimPrecisao, u = this.cfg ? this._ctx() : null; if (!r || !t || !u || !u.edit || !u.edit.p1) { this._fecharDigCorte(); return false; }
var v = s && s.def ? s.def(r.id) : null, w = r.box.querySelector('[data-pm="comp"]').value, x = r.box.querySelector('[data-pm="ang"]').value;
var y = t.lerNumero(w), z = x.trim() ? t.lerAngulo(x) : null;
if (y == null || !(y > 0.005)) { u.hint("Comprimento inválido: use metros (2,50) ou 250 cm."); return false; }
if (x.trim() && z == null) { u.hint("Ângulo inválido: use graus (45 ou -90)."); return false; }
var A = this._ultDirCorte, B = v ? this._pontoDigCorte(v, u.edit.p1, A && A.p, y, z) : null;
if (!B) { u.hint("Mova o mouse para a direção do tubo (ou digite o ângulo) e tecle Enter."); return false; }
var C = this.travaCorte ? this.travaCorte() : null;
this._fecharDigCorte();
if (a.HidGuias) a.HidGuias.limpar();
this.clique(u, B, { _corte: true, _trava: C || undefined });
return true;
},
_teclaCorte: function (r) {
var s = q;
if (s._digCorte && s._digCorte.box.contains(r.target)) {
if (r.key === "Enter") { r.preventDefault(); r.stopImmediatePropagation(); s._confirmarDigCorte(); }
else if (r.key === "Escape") { r.preventDefault(); r.stopImmediatePropagation(); s._fecharDigCorte(); }
else if (r.key === "Tab") { r.preventDefault(); r.stopImmediatePropagation(); var t = s._digCorte.box.querySelector('[data-pm="comp"]'), u = s._digCorte.box.querySelector('[data-pm="ang"]'); (document.activeElement === t ? u : t).focus(); }
else r.stopPropagation();
return;
}
if (r.ctrlKey || r.metaKey || r.altKey || !/^[0-9.,]$/.test(r.key)) return;
if (!s.cfg || s.cfg.ferramenta !== "tubo" || !s.travaContexto || s.travaContexto() !== "corte") return;
var v = r.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(v.tagName || "") || v.isContentEditable || document.getElementById("modal-bg")) return;
var w = s._ultCorte, x = a.Bim2D, y = w && x && x._cache ? x._cache[w.id] : null; if (!y || !y.tela) return;
r.preventDefault(); r.stopImmediatePropagation();
s._fecharDigCorte();
var z = document.createElement("div"); z.className = "pm-dig"; z.setAttribute("data-pm", "digita-corte");
z.innerHTML = '<label>Comprimento <input data-pm="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
'<label>Ângulo <input data-pm="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus: 0 direita, 90 sobe"></label>';
y.tela.appendChild(z);
var A = y.tela.getBoundingClientRect(), B = w.ev;
if (B && isFinite(B.clientX)) { z.style.left = (B.clientX - A.left + 16) + "px"; z.style.top = (B.clientY - A.top + 14) + "px"; }
z.style.display = "flex";
var C = z.querySelector('[data-pm="comp"]'); C.value = r.key; C.focus();
s._digCorte = { id: w.id, box: z };
},
cliqueCorte: function (r, s, t) {
this._fecharDigCorte();
if (!this._previaHidro()) return false;
var u = a.Bim2D, v = a.BimInstCon, w = u && u.def ? u.def(r) : null;
if (!w || w.tipo === "planta" || !v || !t || !this.cfg) return false;
var x = this._ctx(), y = this.cfg; if (!x) return false;
var z = x.edit, A = { x: t[0], y: t[1] }, B = { _corte: true, altKey: !!(s && s.altKey), shiftKey: !!(s && s.shiftKey) };
if (z.p1 && this.travaCorte) B._trava = this.travaCorte() || undefined;
if (!v.pickCorte || y.ferramenta === "peca" || y.ferramenta === "acessorio" || y.ferramenta === "conexao-manual") { var C = v.doDesenho(w, A); if (!C) return false; this.clique(x, C, B); return true; }
var D = z.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
var E = B._trava ? null : v.pickCorte(D, x.famAval, w, A, Object.assign(this._filtroSis(), { tol: this._tolCorte(r) })), F;
if (E) {
F = E.P; B._alvo = E.alvo; B._sis = E.sistema;
if (!z.p1) this._planoC = { vista: r, t: E.t, rot: E.rotulo, modo: "peca" };
} else {
var G = this._tPlano(r, w, z);
F = v.noPlano(w, A, G); if (!F) return false;
B._alvo = null;
if (z.p1) B._mudaPlano = Math.abs(v.profundidade(w, z.p1) - G) > 0.005;
else if (!v.naFaixa(w, G, (f(y.dn, 50) || 50) / 2000)) { this._avisoFaixa(r, w, A, G); return true; }
}
this.clique(x, F, B);
this._indicadorPlano(r, E);
return true;
},
_tolCorte: function (r) {
var s = a.Bim2D, t = s && s._cache ? s._cache[r] : null, u = t && (t.svg || (t.el && t.el.querySelector ? t.el.querySelector("svg") : null));
var v = u && u.getScreenCTM ? u.getScreenCTM() : null; return v && v.a > 0 ? 10 / v.a : 0.08;
},
_tPlano: function (r, s, t) {
var u = a.BimInstCon, v = this._planoC && this._planoC.vista === r ? this._planoC : null;
if (v && v.modo === "corte") return 0;
if (t && t.p1) return u.profundidade(s, t.p1);
return v ? v.t : 0;
},
trocarPlanoCorte: function () {
var r = typeof document !== "undefined" ? document.querySelector('.bim-tela[data-ativa="1"]') : null, s = r ? r.getAttribute("data-vista") : null;
if (!this.cfg || !s || !/^d2[cv]-/.test(String(s))) return false;
var t = this._planoC && this._planoC.vista === s ? this._planoC : (this._planoC = { vista: s, t: 0, rot: "plano do corte", modo: "peca" });
t.modo = t.modo === "corte" ? "peca" : "corte";
this._indicadorPlano(s, null);
return true;
},
_indicadorPlano: function (r, s) {
if (typeof document === "undefined") return;
var t = a.Bim2D, u = a.BimInstCon, v = t && t._cache ? t._cache[r] : null, w = t && t.def ? t.def(r) : null; if (!v || !v.el || !w || !u) return;
var x = this.cfg && this._ctx() ? this._ctx().edit : null, y = this._planoC && this._planoC.vista === r ? this._planoC : null;
var z = s ? s.t : this._tPlano(r, w, x), A = s ? s.rotulo : (y && y.modo === "corte" ? "plano do corte" : (y ? y.rot : "plano do corte"));
var B = document.querySelector('.bim-inst-plano[data-vista="' + r + '"]');
if (!B) { B = document.createElement("div"); B.className = "bim-inst-plano"; B.setAttribute("data-vista", r); B.style.cssText = "position:fixed;z-index:41;pointer-events:none;background:rgba(255,255,255,.92);border:1px solid #9cc3ea;border-radius:4px;padding:2px 6px;font:11px sans-serif;color:#0b3b5c"; document.body.appendChild(B); }
var C = v.el.getBoundingClientRect(); B.style.left = (C.left + 10) + "px"; B.style.top = (C.bottom - 28) + "px";
B.textContent = (s ? "Começa em: " : "Plano: ") + A + ", prof. " + e(z, 2) + " m" + (y || s ? " · Tab: " + (y && y.modo === "corte" ? "plano da peça" : "plano do corte") : "");
B.setAttribute("data-prof", String(z));
B.style.display = this.cfg ? "" : "none";
var D = this;
if (!this._tIndPlano) this._tIndPlano = setInterval(function () {
var E = document.querySelectorAll(".bim-inst-plano"); if (!E.length) { clearInterval(D._tIndPlano); D._tIndPlano = null; return; }
var F = document.querySelector('.bim-tela[data-ativa="1"]'), G = F ? F.getAttribute("data-vista") : null, H = a.BimPlantaModelar;
var I = !!D.cfg && (!H || !H.ferramenta || H.ferramenta() === "inst");
for (var J = 0; J < E.length; J++) { var K = I && E[J].getAttribute("data-vista") === G; if ((E[J].style.display !== "none") !== K) E[J].style.display = K ? "" : "none"; }
}, 500);
},
_avisoFaixa: function (r, s, t, u) {
if (typeof document === "undefined") { this._ultimoAvisoFaixa = { id: r, t: u }; return; }
var v = a.BimInstCon, w = this, x = this._ctx(), y = this.cfg, z = v.quadro(s), A = a.Bim2D;
var B = x ? v.maisPerto(x.edit.estado || { instalacoes: { trechos: [], pecas: [] } }, x.famAval, s, t, y.sistema) : null;
var C = document.querySelector(".bim-inst-faixa"); if (C) C.parentNode.removeChild(C);
var D = document.createElement("div"); D.className = "bim-inst-faixa"; D.setAttribute("role", "dialog");
D.style.cssText = "position:fixed;z-index:62;left:50%;bottom:64px;transform:translateX(-50%);max-width:540px;background:#fff;border:2px solid #b45309;border-radius:8px;padding:10px 12px;font:13px/1.35 sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.3)";
var E = "de 0 a " + (z && z.prof ? e(z.prof, 2) + " m" : "todo o modelo");
var F = /^d2c-/.test(String(r)) && A && A.def && A.def(r) && A.def(r).corte;
D.innerHTML = '<div style="font-weight:700;margin-bottom:4px">⚠ O tubo vai ficar fora da faixa de vista</div><div data-faixa-msg>No plano a ' + e(u, 2) + " m de profundidade o tubo fica " +
(u < 0.05 ? "em cima do plano do corte (cortado ao meio, não aparece)" : "atrás da profundidade de vista") + " — a faixa do corte vai " + E + ". Nada foi criado.</div>" +
'<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><button type="button" class="btn sm" data-faixa="ajustar"' + (F ? "" : " disabled") + ">Ajustar a faixa</button>" +
'<button type="button" class="btn sm" data-faixa="peca"' + (B ? "" : " disabled") + ">Usar o plano da peça mais próxima" + (B ? " (" + B.rotulo + ", " + e(B.t, 2) + " m)" : "") + "</button>" +
'<button type="button" class="btn sm" data-faixa="cancelar">Cancelar</button></div>';
document.body.appendChild(D);
D.addEventListener("click", function (G) {
var H = G.target && G.target.closest ? G.target.closest("[data-faixa]") : null; if (!H || H.disabled) return;
var I = H.getAttribute("data-faixa"); if (D.parentNode) D.parentNode.removeChild(D);
if (I === "cancelar") { j("Nada criado."); return; }
var J = u;
if (I === "peca" && B) { J = B.t; w._planoC = { vista: r, t: B.t, rot: B.rotulo, modo: "peca" }; }
if (I === "ajustar") {
var K = A.def(r).corte, L = (f(y.dn, 50) || 50) / 2000;
if (z.prof != null && u > z.prof - L) K.prof = Math.ceil((u + L + 0.5) * 10) / 10;
else { var M = L + 0.15 - u; K.ax = h(K.ax - z.nx * M); K.az = h(K.az - z.nz * M); K.bx = h(K.bx - z.nx * M); K.bz = h(K.bz - z.nz * M); J = u + M; }
try { if (A._gravar) A._gravar(); if (A.redesenhar) A.redesenhar(r, true); } catch (P) {}
}
var N = A.def(r), O = v.noPlano(N, I === "ajustar" ? v.noDesenho(N, v.noPlano(s, t, u)) : t, I === "ajustar" ? (v.profundidade(N, v.noPlano(s, t, u))) : J);
if (O && w._ctx()) { w.clique(w._ctx(), O, { _corte: true, _alvo: null }); w._indicadorPlano(r, null); }
});
j("O tubo ficaria fora da faixa de vista do corte: escolha ajustar a faixa ou o plano da peça mais próxima.");
},
pickTela: function (r, s) {
if (!this._previaHidro()) return null;
var t = c(); if (!t || !t.telaDe || !t.editarEstado) return null;
var u = t.editarEstado(), v = u && u.estado ? u.estado.instalacoes : null; if (!v) return null;
var w = null, x = 14;
(v.pecas || []).forEach(function (y) { var z = t.telaDe(y.x, y.y, y.z); if (!z || z.atras) return; var A = Math.sqrt((z.x - r) * (z.x - r) + (z.y - s) * (z.y - s)); if (A < x) { x = A; w = "edit:" + y.id; } });
if (w) return w;
x = 8;
(v.trechos || []).forEach(function (y) {
var z = t.telaDe(y.p1.x, y.p1.y, y.p1.z), A = t.telaDe(y.p2.x, y.p2.y, y.p2.z); if (!z || !A || z.atras || A.atras) return;
var B = A.x - z.x, C = A.y - z.y, D = B * B + C * C, E = D > 0 ? Math.max(0, Math.min(1, ((r - z.x) * B + (s - z.y) * C) / D)) : 0;
var F = z.x + E * B - r, G = z.y + E * C - s, H = Math.sqrt(F * F + G * G);
if (H < x) { x = H; w = "edit:" + y.id; }
});
if (w) return w;
return this.pickRefTela(r, s);
},
pickRefTela: function (r, s) {
if (!this._previaHidro()) return null;
var t = c(); if (!t || !t.telaDe || !t.editarEstado) return null;
var u = t.editarEstado(), v = u && u.estado ? u.estado.instalacoes : null, w = v && v.referencias; if (!w || !w.length) return null;
var x = null, y = 7;
w.forEach(function (z) {
var A = z.pts || [];
for (var B = 0; B + 1 < A.length; B++) {
var C = t.telaDe(A[B].x, A[B].y, A[B].z), D = t.telaDe(A[B + 1].x, A[B + 1].y, A[B + 1].z); if (!C || !D || C.atras || D.atras) continue;
var E = D.x - C.x, F = D.y - C.y, G = E * E + F * F, H = G > 0 ? Math.max(0, Math.min(1, ((r - C.x) * E + (s - C.y) * F) / G)) : 0;
var I = C.x + H * E - r, J = C.y + H * F - s, K = Math.sqrt(I * I + J * J);
if (K < y) { y = K; x = "edit:" + z.id; }
}
});
return x;
},
moverCorte: function (r, s, t) {
if (!this._previaHidro()) return false;
var u = a.Bim2D, v = a.BimInstCon, w = u && u.def ? u.def(r) : null;
if (!w || w.tipo === "planta" || !v || typeof document === "undefined") return false;
var x = u._cache && u._cache[r]; if (!x || !x.svg) return false;
var y = x.svg.querySelector("g.inst-corte-prev");
var z = function () { if (y && y.parentNode) y.parentNode.removeChild(y); };
var A = this.cfg ? this._ctx() : null, B = A && A.edit, C = b();
var D = this.cfg && this.cfg.ferramenta !== "peca" && this.cfg.ferramenta !== "acessorio" && t && C && B && v.pickCorte ? this._hoverCorte(r, w, x, A, { x: t[0], y: t[1] }) : null;
if (!this.cfg || this.cfg.ferramenta === "peca" || !B || !B.p1 || !t || !C) { z(); return !!this.cfg; }
var E = D ? D.P : (v.noPlano ? v.noPlano(w, { x: t[0], y: t[1] }, this._tPlano(r, w, B)) : v.doDesenho(w, { x: t[0], y: t[1] })); if (!E) { z(); return true; }
this._ultCorte = { id: r, ev: s, p: t };
var F = this.travaCorte ? this.travaCorte() : null;
var G = D && !F ? { tipo: "ligar", p: E } : this.alinharCorte(B.p1, this.pontoCorte(B.p1, E, !!(s && s.altKey), F), F ? { _trava: F, altKey: !!(s && s.altKey) } : s, { desenhar: true }), H = v.noDesenho(w, B.p1), I = v.noDesenho(w, G.p);
this._ultDirCorte = { p1: B.p1, p: G.p };
if (!H || !I) { z(); return true; }
var J = "http://www.w3.org/2000/svg";
if (!y) { y = document.createElementNS(J, "g"); y.setAttribute("class", "inst-corte-prev"); y.setAttribute("pointer-events", "none"); y.setAttribute("data-inst-corte-prev", "1"); }
if (y.parentNode !== x.svg || x.svg.lastChild !== y) x.svg.appendChild(y);
while (y.firstChild) y.removeChild(y.firstChild);
var K = C.SISTEMAS[this.cfg.sistema] || {}, L = K.cor || "#2d6a9c";
var M = a.BimTuboPrevia, N = null; try { N = M && M.deTubo ? M.deTubo(this.cfg, a.HidGeo, C.MATERIAIS) : null; } catch (ka) { N = null; }
var O = v.noDesenho(w, { x: B.p1.x, y: B.p1.y + 1, z: B.p1.z }), P = O ? Math.sqrt(Math.pow(O.x - H.x, 2) + Math.pow(O.y - H.y, 2)) : 0;
var Q = I.x - H.x, R = I.y - H.y, S = Math.sqrt(Q * Q + R * R), T;
if (N > 0 && P > 0 && S > 1e-9) {
var U = N * P / 2, V = -R / S * U, W = Q / S * U;
T = document.createElementNS(J, "polygon");
T.setAttribute("points", (H.x + V) + "," + (H.y + W) + " " + (I.x + V) + "," + (I.y + W) + " " + (I.x - V) + "," + (I.y - W) + " " + (H.x - V) + "," + (H.y - W));
T.setAttribute("fill", L); T.setAttribute("fill-opacity", "0.55"); T.setAttribute("stroke", L); T.setAttribute("stroke-width", "0.9"); T.setAttribute("vector-effect", "non-scaling-stroke");
T.setAttribute("class", "inst-corte-tubo"); T.setAttribute("data-de", String(N)); T.setAttribute("data-largura", String(2 * U));
y.appendChild(T);
var X = document.createElementNS(J, "circle"); X.setAttribute("cx", H.x); X.setAttribute("cy", H.y); X.setAttribute("r", U * 1.25);
X.setAttribute("fill", L); X.setAttribute("fill-opacity", "0.9"); X.setAttribute("class", "inst-corte-encaixe"); y.appendChild(X);
} else {
T = document.createElementNS(J, "line");
T.setAttribute("x1", H.x); T.setAttribute("y1", H.y); T.setAttribute("x2", I.x); T.setAttribute("y2", I.y);
T.setAttribute("stroke", L); T.setAttribute("stroke-width", "2"); T.setAttribute("stroke-dasharray", "6 4"); T.setAttribute("vector-effect", "non-scaling-stroke");
y.appendChild(T);
}
if (F && this._travaGuiaCorte) this._travaGuiaCorte(y, J, H, I, F, x.vb);
var Y = G.p.x - B.p1.x, Z = G.p.y - B.p1.y, _ = G.p.z - B.p1.z, $ = Math.sqrt(Y * Y + Z * Z + _ * _);
var aa = x.vb || { w: 10 }, ba = document.createElementNS(J, "text");
ba.setAttribute("x", (H.x + I.x) / 2); ba.setAttribute("y", (H.y + I.y) / 2); ba.setAttribute("font-size", String(aa.w / 70)); ba.setAttribute("fill", L);
ba.setAttribute("paint-order", "stroke"); ba.setAttribute("stroke", "#fff"); ba.setAttribute("stroke-width", String(aa.w / 400));
var ca = this.rotuloTraco(B.p1, G.p);
ba.textContent = (F ? "trava " : "") + ({ vertical: "vertical", horizontal: "horizontal", inclinado: "45°", livre: "livre", ligar: "liga em " + (D ? D.rotulo : "") }[G.tipo] || G.tipo) + " · " + e($, 2) + " m" + (ca ? " · " + ca.texto : "");
var da = null; try { da = this.conflitoTraco(B.p1, G.p, { comY: true }); } catch (ka) { da = null; }
if (da) { ba.textContent += " " + da.texto; ba.setAttribute("fill", "#c62828"); T.setAttribute("stroke", "#c62828"); if (T.tagName === "polygon") T.setAttribute("fill", "#c62828"); T.setAttribute("data-conflito", da.tipos.join(",")); y.setAttribute("data-conflito", da.tipos.join(",")); }
y.appendChild(ba);
var ea = ca && ca.seta, fa = ea ? v.noDesenho(w, ea.de) : null, ga = ea ? v.noDesenho(w, ea.para) : null;
if (fa && ga && Math.sqrt(Math.pow(ga.x - fa.x, 2) + Math.pow(ga.y - fa.y, 2)) > 1e-6) {
var ha = Math.atan2(ga.y - fa.y, ga.x - fa.x) * 180 / Math.PI, ia = aa.w / 90, ja = document.createElementNS(J, "polygon");
ja.setAttribute("points", ia + ",0 " + (-ia) + "," + (ia * 0.6) + " " + (-ia) + "," + (-ia * 0.6)); ja.setAttribute("fill", "#b0413e"); ja.setAttribute("data-seta-descida", "1"); ja.setAttribute("data-ang", String(Math.round(ha)));
ja.setAttribute("transform", "translate(" + ((H.x + I.x) / 2) + "," + ((H.y + I.y) / 2 + aa.w / 120) + ") rotate(" + ha + ")");
y.appendChild(ja);
}
this._previaCorte = { id: r, tipo: G.tipo, comprimento: $, p: G.p };
return true;
},
_hoverCorte: function (r, s, t, u, v) {
var w = a.BimInstCon, x = b(), y = "http://www.w3.org/2000/svg", z = u.edit.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
var A = w.pickCorte(z, u.famAval, s, v, Object.assign(this._filtroSis(), { tol: this._tolCorte(r) }));
if (A && this.automatico() && x.SISTEMAS[A.sistema]) A.rotulo = x.SISTEMAS[A.sistema].nome + " · " + A.rotulo + (A.alvo.dn ? " (DN " + A.alvo.dn + ")" : "");
var B = t.svg.querySelector("g.inst-corte-hover");
if (!A) { if (B && B.parentNode) B.parentNode.removeChild(B); this._hoverPk = null; this._indicadorPlano(r, null); return null; }
if (!B) { B = document.createElementNS(y, "g"); B.setAttribute("class", "inst-corte-hover"); B.setAttribute("pointer-events", "none"); }
if (B.parentNode !== t.svg) t.svg.appendChild(B);
while (B.firstChild) B.removeChild(B.firstChild);
B.setAttribute("data-inst-hover", A.alvo.tipo); B.setAttribute("data-rotulo", A.rotulo); B.setAttribute("data-prof", String(A.t));
var C = t.vb || { w: 10 }, D = "#00b4d8";
var E = A.alvo.trecho, F = E ? ((z.instalacoes || {}).trechos || []).filter(function (L) { return L.id === E; })[0] : null;
if (F) {
var G = w.noDesenho(s, F.p1), H = w.noDesenho(s, F.p2), I = document.createElementNS(y, "line");
I.setAttribute("x1", G.x); I.setAttribute("y1", G.y); I.setAttribute("x2", H.x); I.setAttribute("y2", H.y);
I.setAttribute("stroke", D); I.setAttribute("stroke-width", "7"); I.setAttribute("stroke-opacity", "0.45"); I.setAttribute("stroke-linecap", "round"); I.setAttribute("vector-effect", "non-scaling-stroke");
B.appendChild(I);
}
var J = w.noDesenho(s, A.P), K = document.createElementNS(y, "circle");
K.setAttribute("cx", J.x); K.setAttribute("cy", J.y); K.setAttribute("r", String(C.w / 180)); K.setAttribute("fill", "#fff"); K.setAttribute("stroke", D); K.setAttribute("stroke-width", "2.5"); K.setAttribute("vector-effect", "non-scaling-stroke");
B.appendChild(K);
this._hoverPk = A; this._indicadorPlano(r, A);
return A;
},
_renivelarTraco: function (r, s, t, u) {
var v = this._traco, w = a.HidMao; if (!v || !v.flex || !w) return { ok: false, erro: "o traço começou num tubo ou numa caixa (a cota está presa nela)" };
var x = ((r.instalacoes || {}).trechos || []).filter(function (z) { return v.ids.indexOf(z.id) >= 0; });
if (!x.length && v.fixos.length) return { ok: false, erro: "o traço saiu do ponto sem descida embutida" };
var y = w.renivelar(x, s, v.fixos, u && u.gravidade ? { piso: t, cobrimento: this.COBRIMENTO } : {});
return y.erro ? { ok: false, erro: y.erro } : { ok: true, ops: y.ops, dy: s };
},
pontoLigacao: function (r, s) {
var t = r || {}, u = { x: t.x, y: t.y, z: t.z, sistema: s.sistema, dn: t.dn > 0 ? t.dn : (t.tipo === "aparelho" ? 0 : s.dn) };
if (t.tipo === "aparelho") { u.tipo = "conector"; u.famInst = t.famInst; u.parede = t.parede || null; return u; }
if (t.tipo === "peca") { u.tipo = "peca"; u.id = t.id; u.y = t.hub ? h(Math.min(t.hub.yTop - 0.03, Math.max(t.hub.yBot + 0.03, t.y - 0.06))) : t.y; return u; }
if (t.tipo === "vertical") { var v = this._trecho(t.trecho); u.tipo = "vertical"; u.trecho = t.trecho; if (v) { u.yBase = Math.min(v.p1.y, v.p2.y); u.yTopo = Math.max(v.p1.y, v.p2.y); } return u; }
if (t.tipo === "meio" || t.tipo === "ponta") { u.tipo = t.tipo; u.trecho = t.trecho; return u; }
return null;
},
pontoInterligar: function (r, s, t) {
var u = b(); if (!u || !r || t == null) return null; t = String(t).replace(/^edit:/, "");
var v = k(r.instalacoes && r.instalacoes.pecas).filter(function (y) { return String(y.id) === t; })[0];
if (v && u.PECAS[v.peca] && u.PECAS[v.peca].sistemas[0] !== "eletrica") return { tipo: "peca", id: v.id, peca: v.peca, x: v.x, y: v.y, z: v.z, hub: v.hub || null, sistema: v.sistema };
var w = []; try { w = u.conectoresDoEstado(r, s).filter(function (y) { return String(y.famInst) === t && /^(esgoto|agua_fria|pluvial)$/.test(y.sistema); }); } catch (y) { w = []; }
w.sort(function (y, z) { return (y.sistema === "esgoto" ? 0 : 1) - (z.sistema === "esgoto" ? 0 : 1); });
var x = w[0]; return x ? { tipo: "aparelho", famInst: x.famInst, x: x.x, y: x.y, z: x.z, dn: x.dn, parede: x.parede || null, sistema: x.sistema, nome: x.nome } : null;
},
interligarDe: function (r) {
var s = this._ctx(); if (!s) return false;
var t = this.pontoInterligar(s.edit && s.edit.estado || s.estado, s.famAval || s.avaliarFam, r); if (!t) { m("Interligar: escolha uma peça (caixa, ralo) ou um aparelho com ponto de ligação.", "aviso"); return false; }
if (!this.armar("tubo", { sistema: t.sistema })) return false;
var u = this._ctx(); if (!u) return false;
this._interligar = t;
try { u.hint("Interligar a…: clique no destino (outro equipamento, caixa, ponta ou meio de um tubo). O fluxo e a inclinação saem sozinhos; Esc cancela."); } catch (v) {}
return true;
},
ligarNaCaixa: function (r) {
var s = this._ctx(), t = a.HidLigar; if (!s || !t || !t.caixaMaisPerto) return false;
var u = s.edit && s.edit.estado || s.estado, v = s.famAval || s.avaliarFam;
var w = this.pontoInterligar(u, v, r);
if (!w || w.tipo !== "aparelho" || w.sistema !== "esgoto") { m("Ligar na caixa sifonada: escolha um aparelho com saída de esgoto.", "aviso"); return false; }
var x = t.caixaMaisPerto(u, v, w);
if (!x) { m("Não há caixa sifonada neste pavimento: coloque uma (Hidrossanitário › Peça) e tente de novo.", "aviso"); return false; }
if (!this.armar("tubo", { sistema: "esgoto" })) return false;
var y = this._ctx(); if (!y) return false;
var z = x.pk; this._interligar = w;
try { y.hint("Ligar na caixa sifonada: " + ((b().PECAS || {})[z.peca] || {}).nome + " " + z.id + " (a " + e(x.dist, 2) + " m" + (x.mesmoAmbiente ? ", no mesmo ambiente" : "") + ")."); } catch (A) {}
this.clique(y, { x: z.x, y: z.y, z: z.z }, { _encaixe: true, _alvo: { tipo: "peca", x: z.x, y: z.y, z: z.z, id: z.id, peca: z.peca, hub: z.hub || null, sistema: z.sistema } });
return true;
},
cliqueLinhaRef: function (r, s, t) {
var u = this.cfg, v = r.edit, w = v.base || 0;
if (!s) { r.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
var x = this.livre(t), y = i(w + this.alturaTrabalho(false)), z = { x: h(s.x), z: h(s.z) }, A = null;
if (t && t._corte && isFinite(Number(s.y))) y = i(s.y);
if (u.perfil) y = i(w);
if (!(t && t._corte) && a.HidSelecaoUI && a.HidSelecaoUI.encaixeDoClique) { try { A = a.HidSelecaoUI.encaixeDoClique(u.sistema); } catch (D) { A = null; } }
if (A && A.P) z = { x: h(A.P.x), z: h(A.P.z) };
if (!v.p1) this._ref = null;
var B = this._ref;
if (!B) {
this._ref = { pts: [{ x: z.x, y: y, z: z.z }] };
r.inicio({ x: z.x, y: y, z: z.z });
if (u.perfil) { r.hint("Perfil longitudinal: clique os pontos do caminho (90° e 45°; Alt = ângulo livre). Enter ou duplo clique termina; Esc cancela."); return; }
r.hint("Linha de referência: 1º ponto a " + e(y - w, 2) + " m do nível. Clique os pontos seguintes (90° e 45°; Alt = ângulo livre). Enter ou duplo clique termina; Esc cancela.");
return;
}
var C = B.pts[B.pts.length - 1];
if (!A && !x) z = this.travar({ x: C.x, z: C.z }, z, u.angulo === "orto");
if (Math.hypot(z.x - C.x, z.z - C.z) < 0.03) { this.fecharLinhaRef(r); return; }
B.pts.push({ x: z.x, y: y, z: z.z });
r.inicio({ x: z.x, y: y, z: z.z });
this._previaRef();
r.hint((u.perfil ? "Perfil longitudinal: " : "Linha de referência: ") + B.pts.length + " pontos (" + e(this._compRef(B.pts), 2) + " m). Clique o próximo; Enter ou duplo clique termina; Esc cancela.");
},
_mudarPerfil: function (r, s) {
var t = a.HidPerfil, u = this.cfg && this.cfg.perfil, v = Number(String(s).replace(",", ".")); if (!u || !t || !isFinite(v) || v <= 0) return;
if (u.ele) { if (r === "i:pf-dn") u.dn = v; else if (r === "i:pf-prof") u.prof = Math.min(v, 10); return; }
if (r === "i:pf-dn") { var w = u.decl === t.minimoDe(u.dn); u.dn = v; if (w) u.decl = t.minimoDe(v); }
else if (r === "i:pf-decl") u.decl = Math.min(v, 45);
else if (r === "i:pf-prof") u.prof = Math.min(v, 10);
},
_compRef: function (r) { var s = 0; for (var t = 1; t < r.length; t++) s += Math.hypot(r[t].x - r[t - 1].x, r[t].z - r[t - 1].z); return s; },
_previaRef: function () {
var r = c(), s = this._ref; if (!r || !r.editarPreviaInst) return;
try { r.editarPreviaInst(s && s.pts.length >= 2 ? [{ op: "instRef", id: "rf-previa", pts: JSON.parse(JSON.stringify(s.pts)) }] : null); } catch (t) {}
},
fecharLinhaRef: function (r) {
r = r || this._ctx(); var s = this._ref; if (!r || !s) return false;
if (this.cfg && this.cfg.perfil) return this._fecharPerfil(r, s);
if (s.pts.length < 2) { r.hint("Linha de referência: clique pelo menos mais um ponto (Esc cancela)."); return false; }
var t = r.edit, u = { op: "instRef", id: this._proxId("rf", t.ops), pts: JSON.parse(JSON.stringify(s.pts)) };
this._ref = null; this._previaRef();
r.op(u); r.fim(); this._refUltima = u.id; r.marcar();
var v = "Linha de referência gravada (" + u.pts.length + " pontos, " + e(this._compRef(u.pts), 2) + " m). Agora, com a ferramenta Tubo, clique no aparelho e no destino: o traçado segue a linha (1ª opção da prévia). Ctrl+Z desfaz; Delete apaga a linha.";
j(v); try { r.hint(v); } catch (w) {}
return true;
},
_fecharPerfil: function (r, s) {
var t = a.HidPerfil, u = r.edit, v = this.cfg; if (!t) return false;
if (s.pts.length < 2) { r.hint("Perfil longitudinal: clique pelo menos mais um ponto (Esc cancela)."); return false; }
if (v.perfil.ele) return this._fecharPerfilEle(r, s);
var w = { dn: v.perfil.dn, prof: v.perfil.prof, terreno: i(u.base || 0) }; if (typeof v.perfil.decl === "number") w.decl = v.perfil.decl;
var x = { op: "instRef", id: this._proxId("rf", u.ops), nome: t.proximoNome(u.estado), pts: JSON.parse(JSON.stringify(s.pts)), perfil: w };
this._ref = null; this._previaRef(); r.op(x); r.fim(); r.marcar();
var y = null, z = { id: x.id, nome: x.nome, pontos: x.pts }; for (var A in w) z[A] = w[A];
try { y = t.montar(u.estado, null, z); } catch (C) { y = null; }
var B = t.resumo(y) + " Sai na folha \"PERFIL LONGITUDINAL - " + x.nome + "\" das pranchas. Ctrl+Z desfaz; Delete apaga a linha.";
j(B); try { r.hint(B); } catch (C) {} m(t.resumo(y), y ? "ok" : "aviso");
if (y && a.HidPranchasUI && a.HidPranchasUI.perfilNaFolha) setTimeout(function () { try { a.HidPranchasUI.perfilNaFolha(x.id); } catch (C) { m("A folha do perfil não abriu: " + (C && C.message || C), "erro"); } }, 60);
return true;
},
_fecharPerfilEle: function (r, s) {
var t = a.EleEnterrada, u = r.edit, v = this.cfg; if (!t) return false;
var w = { ele: 1, dn: v.perfil.dn, prof: v.perfil.prof };
var x = { op: "instRef", id: this._proxId("rf", u.ops), nome: t.proximoNome(u.estado), pts: JSON.parse(JSON.stringify(s.pts)), perfil: w };
this._ref = null; this._previaRef(); r.op(x); r.fim(); r.marcar();
var y = null, z = { id: x.id, nome: x.nome, pontos: x.pts }; for (var A in w) z[A] = w[A];
var B = null; try { var C = c(); if (a.EleCircuitos) B = a.EleCircuitos.analisar({ estado: u.estado, avaliarFam: C && C.familiaAvaliar ? function (E, F, G) { return C.familiaAvaliar(E, F, G); } : null }); } catch (E) {}
try { y = t.montar(u.estado, z, { A: B }); } catch (E) { y = null; }
var D = t.resumo(y) + " Sai na folha \"PERFIL LONGITUDINAL - " + x.nome + "\" das pranchas elétricas. Duplo clique na linha abre o perfil; Ctrl+Z desfaz; Delete apaga a linha.";
j(D); try { r.hint(D); } catch (E) {} m(t.resumo(y), y && !(y.violacoes || []).length ? "ok" : "aviso");
if (y && a.HidPerfilUI) setTimeout(function () { try { a.HidPerfilUI.abrir(x.id); } catch (E) { m("O perfil não abriu: " + (E && E.message || E), "erro"); } }, 60);
return true;
},
cancelarLinhaRef: function (r) {
r = r || this._ctx(); if (!this._ref) return false;
this._ref = null; this._previaRef();
try { if (r) r.fim(); } catch (s) {}
j(this.cfg && this.cfg.perfil ? "Perfil longitudinal cancelado." : "Linha de referência cancelada."); return true;
},
dicaLinhaRef: function () {
var r = this.cfg, s = b();
if (r.perfil) return "Perfil longitudinal: clique os pontos do caminho na planta, por cima do tubo ou em lugar vazio. Enter ou duplo clique termina; Esc cancela.";
return "Linha de referência (" + s.SISTEMAS[r.sistema].nome + ", a " + e(this.alturaTrabalho(false), 2) + " m do nível): clique os pontos da linha tracejada (90° e 45°). Enter ou duplo clique termina; Esc cancela. Depois, com a ferramenta Tubo, clique no aparelho e no destino: o tubo segue a linha.";
},
esquemaLinhaRef: function () {
var r = this.cfg, s = b(), t = this;
var u = function (v, w, x, y) { return { id: v, rotulo: w, leitura: true, valor: x, motivo: y }; };
if (r.perfil && r.perfil.ele) return { icone: "regua", semEditarTipo: true, titulo: "Perfil elétrico",
secoes: [{ nome: "Onde já existe eletroduto enterrado", params: [u("i:pf-le", "O que sai", "o do projeto", "DN, cotas, caixas e circuitos vêm do modelo. A distância é medida no eixo do eletroduto, não no risco.")] },
{ nome: "Onde não há eletroduto (proposta)", params: [
{ id: "i:pf-dn", rotulo: "Diâmetro", tipo: "lista", valor: String(r.perfil.dn), opcoes: ["20", "25", "32"].map(function (v) { return { id: v, rotulo: "DN " + v }; }) },
{ id: "i:pf-prof", rotulo: "Profundidade", unidade: "m", tipo: "numero", passo: "0.05", valor: r.perfil.prof }] }],
onMudar: function (v, w) { t._mudarPerfil(v, w); return t.esquemaFerramenta(); } };
if (r.perfil) return { icone: "regua", semEditarTipo: true, titulo: "Perfil longitudinal",
secoes: [{ nome: "Onde já existe tubo", params: [u("i:pf-le", "O que sai", "o do projeto", "DN, caimento, cotas e profundidade das caixas vêm do modelo. A distância é medida no eixo do tubo, não no risco.")] },
{ nome: "Onde não há tubo (proposta)", params: [
{ id: "i:pf-dn", rotulo: "Diâmetro", tipo: "lista", valor: String(r.perfil.dn), opcoes: ["75", "100", "150", "200"].map(function (v) { return { id: v, rotulo: "DN " + v }; }) },
{ id: "i:pf-decl", rotulo: "Caimento", unidade: "%", tipo: "numero", passo: "0.1", valor: r.perfil.decl },
{ id: "i:pf-prof", rotulo: "Profundidade da 1ª caixa", unidade: "m", tipo: "numero", passo: "0.05", valor: r.perfil.prof }] }],
onMudar: function (v, w) { t._mudarPerfil(v, w); return t.esquemaFerramenta(); } };
return { icone: "eixo", semEditarTipo: true, titulo: "Linha de referência",
secoes: [{ nome: "Linha", params: [
{ id: "i:sistema", rotulo: "Sistema (define a altura)", tipo: "lista", valor: r.sistema, opcoes: ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"].map(function (v) { return { id: v, rotulo: s.SISTEMAS[v].nome }; }) },
{ id: "i:cota", rotulo: "Cota da linha (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: this.alturaTrabalho(false) },
u("i:rf-como", "Como usar", "puxe e ligue", "Desenhe a linha tracejada; depois, com o Tubo, clique no aparelho e no destino: o tubo segue a linha (a 1ª opção da prévia, Tab troca). Não entra em orçamento nem em lista de material.")] }],
onMudar: function (v, w) { t.mudarCfg(v, w); return t.esquemaFerramenta(); } };
},
_ensaiarTraco: function (r, s, t, u, v, w) {
var x = a.BimEdit, y = b(), z = this, A = this.cfg; if (!x || !y || !A) return { ok: false, erro: "sem motor" };
var B = {}, C = ["_inicio", "_traco", "_baseTraco", "_sobe", "_dnOrigem", "_contDe", "_meioAgua", "_incHerdada", "_cantoMsg", "_ultimoSnap", "_ultimaSaida", "_interligar", "_ligacao", "_ensaio", "_tomadaVent", "_dnTomada"];
C.forEach(function (wa) { B[wa] = z[wa]; });
var D = JSON.stringify(A), E = Object.prototype.hasOwnProperty.call(this, "pintarProps"), F = this.pintarProps;
var G = [], H = { p1: null, base: t, ops: s.slice(), estado: null }, I = { ok: false, erro: "não rodou" };
var J = null;
function K(wa) { var xa = y.novoEstado(); x.achatar(wa).forEach(function (ya) { if (ya && ya.op) y.aplicarOp(xa, ya); }); return xa; }
function L(wa, xa) {
if (y.ehOp && y.ehOp(wa.op)) return true;
return (wa.op === "apagar" || wa.op === "mover") && wa.id != null && !!(xa.trechos[wa.id] || xa.pecas[wa.id] || (xa.acessorios && xa.acessorios[wa.id]) || (xa.referencias && xa.referencias[wa.id]));
}
if (!this._ensaioLento && y.novoEstado && r.edit && r.edit.estado && r.edit.estado.instalacoes && x.achatar) {
try {
var M = y.fechar(K(r.edit.ops || []));
if (JSON.stringify(M) === JSON.stringify(r.edit.estado.instalacoes)) J = { inst: K(s), casca: r.edit.estado, lento: false, n: s.length };
} catch (wa) { J = null; }
}
function N() {
if (J && !J.lento) {
if (J.n > H.ops.length) J.lento = true;
else {
var wa = x.achatar(H.ops.slice(J.n));
for (var xa = 0; xa < wa.length; xa++) if (!wa[xa] || !L(wa[xa], J.inst)) { J.lento = true; break; }
if (!J.lento) {
wa.forEach(function (za) { y.aplicarOp(J.inst, za); });
J.n = H.ops.length;
var ya = {}; Object.keys(J.casca).forEach(function (za) { ya[za] = J.casca[za]; });
ya.instalacoes = y.fechar(J.inst); H.estado = ya; return;
}
}
}
H.estado = x.aplicar(H.ops);
}
var O = { edit: H, famAval: r.famAval, hint: function (wa) { G.push(String(wa)); }, marcar: function () {},
op: function (wa) { H.ops.push(wa); N(); }, inicio: function (wa) { H.p1 = { x: wa.x, y: wa.y, z: wa.z }; }, fim: function () { H.p1 = null; } };
function P(wa) { return JSON.parse(JSON.stringify(wa)); }
function Q(wa, xa) { return Math.hypot(wa.x - xa.x, wa.z - xa.z) <= 0.01; }
try {
this.pintarProps = function () {}; this._ensaio = true;
this._interligar = null; this._ligacao = null; this._inicio = null; this._traco = null; this._baseTraco = null; this._sobe = false; this._contDe = null; this._meioAgua = null;
N();
var R = function (wa) { return { _forcar: true, _alvo: wa, _ensaio: true }; };
this.clique(O, { x: u.x, y: u.y, z: u.z }, R(P(u)));
if (!H.p1) throw new Error("o ponto de partida não abriu o traço");
var S = A.angulo === "livre";
for (var T = 0; T < v.length; T++) {
var U = v[T], V = { x: H.p1.x, z: H.p1.z }, W = U.x - V.x, X = U.z - V.z, Y = Math.hypot(W, X), Z = [U];
if (Y < 0.05) continue;
var _ = Math.PI / (A.angulo === "orto" ? 2 : 4), $ = Math.atan2(X, W), aa = Math.round($ / _), ba = Y * Math.abs(Math.sin($ - aa * _));
var ca = 0.08, da = ba > 0.002 && ba <= ca && Y > 3 * ca;
if (!S && ba > 0.002 && !da) {
var ea = v[T + 1] || (w ? { x: w.x, z: w.z } : U), fa = Math.abs(ea.x - U.x) >= Math.abs(ea.z - U.z);
var ga = { x: U.x, z: V.z }, ha = { x: V.x, z: U.z }, ia = fa ? [ha, ga] : [ga, ha], ja = false;
ia.forEach(function (wa) { if (!ja && Math.hypot(wa.x - V.x, wa.z - V.z) >= 0.05 && Math.hypot(wa.x - U.x, wa.z - U.z) >= 0.05) { Z = [wa, U]; ja = true; } });
}
for (var ka = 0; ka < Z.length; ka++) {
var la = H.ops.length, ma = H.p1 ? H.p1.y : 0;
this.clique(O, { x: Z[ka].x, y: ma, z: Z[ka].z }, R(null));
if (H.ops.length === la || !H.p1) throw new Error("o traço recusou o vértice " + (T + 1) + (G.length ? " (" + G[G.length - 1] + ")" : ""));
}
if (!Q(H.p1, U) && !(da && Math.hypot(H.p1.x - U.x, H.p1.z - U.z) <= ca + 0.01)) throw new Error("o traço não passou pelo vértice " + (T + 1));
}
var na = H.ops.length;
this.clique(O, { x: w.x, y: w.y, z: w.z }, R(P(w)));
if (H.p1 || H.ops.length === na) throw new Error("o traço não chegou ao destino" + (G.length ? " (" + G[G.length - 1] + ")" : ""));
I = { ok: true, novas: H.ops.slice(s.length) };
} catch (wa) { I = { ok: false, erro: wa && wa.message ? wa.message : String(wa) }; }
finally {
z._ultimoEnsaio = { incremental: !!(J && !J.lento) };
if (z._ensaioConferir && J && !J.lento) { try { var oa = JSON.stringify(x.aplicar(H.ops).instalacoes), pa = JSON.stringify(H.estado.instalacoes); z._ultimoEnsaio.confere = oa === pa; if (!z._ultimoEnsaio.confere && typeof process !== "undefined" && process.env.DBG) { for (var qa = 0; qa < oa.length; qa++) if (oa[qa] !== pa[qa]) { console.log("DIFFINC@" + qa + " " + oa.slice(Math.max(0, qa - 150), qa + 150) + " ||| " + pa.slice(Math.max(0, qa - 150), qa + 150)); break; } console.log(oa.length, pa.length); } } catch (wa) { z._ultimoEnsaio.confere = false; } }
C.forEach(function (wa) { z[wa] = B[wa]; });
if (E) this.pintarProps = F; else delete this.pintarProps;
Object.keys(A).forEach(function (wa) { delete A[wa]; }); var ra = JSON.parse(D); Object.keys(ra).forEach(function (wa) { A[wa] = ra[wa]; });
}
if (!I.ok) return I;
var sa = [], ta = {};
(function wa(xa) { xa.forEach(function (ya) { if (ya && ya.op === "lote") wa(ya.ops || []); else sa.push(ya); }); })(I.novas);
sa.forEach(function (wa) { if (wa.op === "trecho") ta[wa.id] = wa; });
var ua = 0; Object.keys(ta).forEach(function (wa) { ua += y.geometria(ta[wa].p1, ta[wa].p2).comprimento; });
var va = [];
G.forEach(function (wa) {
wa.split("⚠").slice(1).forEach(function (ya) { var za = ya.split(" — ligado em")[0].replace(/\s*\.\s*Clique o início.*$/, "").replace(/\s+$/, "").replace(/^\s+/, ""); if (za && va.indexOf(za) < 0) va.push(za); });
var xa = /\(não deu para renivelar o traço: ([^)]*)\)/.exec(wa); if (xa && va.indexOf("não deu para renivelar o traço: " + xa[1]) < 0) va.push("não deu para renivelar o traço: " + xa[1]);
});
return { ok: true, ops: sa, comprimento: ua, avisos: va };
},
_opcaoLinhaRef: function (r, s, t, u, v, w, x) {
var y = a.HidLinhaRef, z = this.cfg; if (!y || !z || !t || !u) return null;
var A = r.edit, B = A && A.estado; if (!B || !B.instalacoes || !B.instalacoes.referencias || !B.instalacoes.referencias.length) return null;
var C = y.refsDoPavimento(B, x); if (!C.length) return null;
var D = y.escolher(C, { x: v.x, z: v.z }, { x: w.x, z: w.z }, { ultima: this._refUltima }); if (!D) return null;
var E = (A.ops || []).slice(0, (A.ops || []).length - s.nIni);
var F = this._ensaiarTraco(r, E, x, t, D.verts, u);
if (!F.ok) { try { r.hint("Pela linha de referência: não deu (" + F.erro + "). Seguem as outras rotas."); } catch (H) {} return null; }
var G = D.verts.length;
return { nome: "Pela linha de referência (" + G + (G === 1 ? " vértice" : " vértices") + ")", ops: F.ops, comprimento: F.comprimento, avisos: F.avisos, refLinha: D.ref.id, vertices: G };
},
_trecho: function (r) { var s = c(), t = s && s.editarEstado ? s.editarEstado() : null; return t && t.estado && t.estado.instalacoes ? t.estado.instalacoes.trechos.filter(function (u) { return u.id === r; })[0] : null; },
tentarLigacao: function (r, s, t, u) {
if (this._ensaio) return false;
var v = this._opcoesLigacao(r, s, t, u); if (!v) return false;
if (!v.ok) { r.hint(v.erro); this._inicio = null; return false; }
this._ligacao = { opcoes: v.opcoes, i: 0, nIni: s.nIni, idsProv: s.idsProv || [], provs: s.provs || [], ctx: r, foto: this._modeloFoto(r.edit) };
this._previaLigacao();
return true;
},
_opcoesLigacao: function (r, s, t, u, v) {
v = v || {};
var w = a.HidLigar, x = this.cfg, y = b(), z = c(); if (!w || !z || !z.editarPreviaInst || !z.editarLote) return null;
var A = this.pontoLigacao(s.alvo, x), B = this.pontoLigacao(t, x); if (!A || !B) return null;
var C = s.alvo, D = t;
if ((A.tipo === "vertical" || A.tipo === "meio") && (B.tipo === "conector" || B.tipo === "peca" || B.tipo === "ponta")) { var E = A; A = B; B = E; var F = C; C = D; D = F; }
if (l(x) && A.tipo === "peca" && B.tipo === "conector") { var G = A; A = B; B = G; var H = C; C = D; D = H; }
if (l(x)) {
var I = r.edit && r.edit.estado;
if (I && A.tipo === "ponta" && (B.tipo === "peca" || B.tipo === "conector") && this._pontaDeCima(I, A)) { var J = A; A = B; B = J; var K = C; C = D; D = K; }
else if (I && B.tipo === "ponta" && A.tipo === "peca" && this._pontaDeBaixo(I, B)) { var L = A; A = B; B = L; var M = C; C = D; D = M; }
}
var N = r.edit.estado;
if (s.tOrig && s.idsDiv && N && N.instalacoes) {
var O = {}; Object.keys(N).forEach(function (ha) { O[ha] = N[ha]; });
var P = {}; Object.keys(N.instalacoes).forEach(function (ha) { P[ha] = N.instalacoes[ha]; });
P.trechos = (N.instalacoes.trechos || []).filter(function (ha) { return s.idsDiv.indexOf(ha.id) < 0; }).concat([s.tOrig]);
O.instalacoes = P; N = O;
if (A.trecho && s.idsDiv.indexOf(A.trecho) >= 0) A.trecho = s.tOrig.id;
if (B.trecho && s.idsDiv.indexOf(B.trecho) >= 0) B.trecho = s.tOrig.id;
}
var Q = null;
try { Q = this._opcaoLinhaRef(r, s, C, D, A, B, u); } catch (ha) { Q = null; }
var R = null;
if (/^agua_/.test(String(x.sistema)) && a.HidMao) {
var S = x.dn, T = A.tipo === "conector" ? A : (B.tipo === "conector" ? B : null);
var U = T ? a.HidMao.dnDoPonto(N, { tipo: "aparelho", famInst: T.famInst, dn: T.dn }, x.sistema) : null, V = y.MATERIAIS[x.material];
if (U && V && (V.dns || []).indexOf(U) >= 0) S = U;
var W = this, X = JSON.parse(JSON.stringify(x)); X.dn = S;
try {
R = a.HidMao.ligarParede(N, r.famAval, A, B, { sistema: x.sistema, material: x.material, dn: S, prefixo: "lm" + (Date.now() % 100000) + "-",
opTrecho: function (ha, ia) { var ja = W.cfg; W.cfg = X; var ka = W._opTrecho(ha, ia, []); W.cfg = ja; return ka; } });
} catch (ha) { R = { ok: false, erro: ha.message }; }
}
var Y = { ponta: 1, meio: 1, vertical: 1 };
if (v.soPrimeira && !Q && a.HidMao && a.HidMao.ligarTubos && /^agua_/.test(String(x.sistema)) && Y[A.tipo] && Y[B.tipo] && String(A.trecho) !== String(B.trecho)) {
var Z = this, _ = null;
try { _ = a.HidMao.ligarTubos(N, r.famAval, A, B, { sistema: x.sistema, material: x.material, dn: x.dn, prefixo: "lt" + (Date.now() % 100000) + "-", opTrecho: function (ha, ia) { return Z._opTrecho(ha, ia, []); } }); } catch (ha) { _ = { ok: false, erro: ha.message }; }
if (!_.ok) return { ok: false, erro: _.erro };
if (w.medirOpcoes) w.medirOpcoes(N, [_], []);
return { ok: true, opcoes: [_] };
}
if (A.tipo === "vertical" && !(R && R.ok) && !Q) return null;
var $ = { ponta: 1, meio: 1, vertical: 1 };
if (/^agua_/.test(String(x.sistema)) && $[A.tipo] && $[B.tipo] && !Q) return null;
var aa = (r.edit.ops || []).slice(0, (r.edit.ops || []).length - s.nIni);
var ba = null;
if (v.soPrimeira && (Q || (R && R.ok))) ba = { ok: false, erro: "" };
else try { ba = w.ligar(N, r.famAval, A, B, { piso: u, material: x.material , opsModelo: aa.filter(function (ha) { return y.ehOp ? y.ehOp(ha.op) : (ha.op === "trecho" || ha.op === "peca"); }), seq: String(Date.now() % 100000) + "-" }); } catch (ha) { ba = { ok: false, erro: ha.message }; }
if (R && R.ok) {
var ca = { nome: R.nome, ops: R.ops, comprimento: R.comprimento, avisos: R.avisos || [] };
ba = ba && ba.ok ? (function () { ba.opcoes = [ca].concat(ba.opcoes); ba.ladosSaida = null; ba.entradasB = null; return ba; })() : { ok: true, opcoes: [ca] };
}
if (Q) ba = ba && ba.ok ? (function () { ba.opcoes = [Q].concat(ba.opcoes); ba.ladosSaida = null; ba.entradasB = null; return ba; })() : { ok: true, opcoes: [Q] };
if (!ba || !ba.ok) return { ok: false, erro: "Ligar A → B: " + (ba ? ba.erro : "sem rota") + (R && R.erro ? " (pela parede: " + R.erro + ")" : "") + ". Seguindo ponto a ponto." };
var da = ba.opcoes.slice(), ea = this;
function fa(ha, ia) {
var ja = { piso: u, material: x.material, opsModelo: aa.filter(function (ma) { return y.ehOp ? y.ehOp(ma.op) : (ma.op === "trecho" || ma.op === "peca"); }), seq: String(Date.now() % 100000) + "-" };
Object.keys(ha).forEach(function (ma) { ja[ma] = ha[ma]; });
var ka = null; try { ka = w.ligar(N, r.famAval, A, B, ja); } catch (ma) { ka = null; }
if (ka && ka.ok && ka.opcoes[0]) { var la = ka.opcoes[0]; la.nome = ia + " — " + la.nome; da.push(la); }
}
var ga = []; (function ha(ia) { (ia || []).forEach(function (ja) { if (ja && ja.op === "lote") ha(ja.ops); else if (ja && ja.op === "trecho" && ja.id != null) ga.push(ja.id); }); })(s.provs || []);
if (w.medirOpcoes) w.medirOpcoes(N, da, ga);
if (v.soPrimeira) return { ok: true, opcoes: da.slice(0, 1) };
if (ba.ladosSaida && ba.saidaRot != null) {
if (da[0]) da[0].nome = "saída a " + Math.round(ba.saidaRot * 180 / Math.PI) + "° — " + da[0].nome;
ba.ladosSaida.filter(function (ha) { return Math.abs(ha - ba.saidaRot) > 0.01 && Math.abs(Math.abs(ha - ba.saidaRot) - 2 * Math.PI) > 0.01; }).slice(0, 7).forEach(function (ha) { fa({ saidaRot: ha }, "saída a " + Math.round(ha * 180 / Math.PI) + "°"); });
}
if (ba.entradasB && ba.entradasB.length > 1) {
ba.entradasB.slice(1, 7).forEach(function (ha) { fa({ entradaId: ha }, "entrada " + String(ha).replace("entrada", "")); });
}
void ea;
return { ok: true, opcoes: da };
},
_previaLigacao: function () {
var r = this._ligacao, s = c(); if (!r || !s) return;
var t = r.opcoes[r.i];
try { s.editarPreviaInst(t.ops); } catch (v) {}
try { this._setasPrevia(t.ops); } catch (v) {}
var u = "Ligar A → B: opção " + (r.i + 1) + " de " + r.opcoes.length + " — " + t.nome + (this._cantoMsg || "") + ", " + e(t.comprimento, 2) + " m" + this._txtProlong(t) + (t.avisos.length ? " (" + t.avisos.length + " aviso(s): " + t.avisos.join("; ") + ")" : "") +
". Clique, Espaço ou Enter confirma" + (r.opcoes.length > 1 ? "; Tab troca de opção" : "") + "; Esc cancela.";
if (t.refLinha != null) u = t.nome + ", " + e(t.comprimento, 2) + " m" + this._txtProlong(t) + (t.avisos.length ? " (" + t.avisos.length + " aviso(s): " + t.avisos.join("; ") + ")" : "") + " — Tab: outras rotas (" + (r.opcoes.length - 1) + "), Espaço ou Enter: confirma, Esc cancela.";
j(u); try { r.ctx.hint(u); } catch (v) {}
},
_txtProlong: function (r) { var s = r && r.comprimentoProlongamento; return s > 0.005 ? " de tubo novo + " + e(s, 2) + " m prolongando tubo existente" : ""; },
trocarLigacao: function () { var r = this._ligacao; if (!r) return false; r.i = (r.i + 1) % r.opcoes.length; this._previaLigacao(); return true; },
cancelarLigacao: function () { var r = c(); this._ligacao = null; if (this._elSetas) { this._elSetas.innerHTML = ""; this._elSetas.style.display = "none"; } try { if (r && r.editarPreviaInst) r.editarPreviaInst(null); } catch (s) {} return true; },
SUG_ESPERA: 90,
_sug: null, _sugCache: null, _sugTimer: 0,
sugestaoTempos: function () { var r = this._sugT || { mover: [], calc: [] }; return { mover: r.mover.slice(), calc: r.calc.slice() }; },
_sugMedir: function (r, s) { var t = this._sugT || (this._sugT = { mover: [], calc: [] }); t[r].push(s); if (t[r].length > 400) t[r].shift(); },
_sugAgora: function () { return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now(); },
_sugPartida: function (r) {
var s = r && r.edit, t = this.cfg, u = b(); if (!s || !s.p1 || !t || !u) return null;
var v = s.estado || {}, w = v.instalacoes || {};
if (this._inicio && this._inicio.alvo) {
var x = this._inicio.alvo;
if (x.tipo === "peca" && !x.peca) { var y = (w.pecas || []).filter(function (D) { return String(D.id) === String(x.id); })[0]; if (y) { x = JSON.parse(JSON.stringify(x)); x.peca = y.peca; } }
return { ini: this._inicio, A: x };
}
var z = s.p1, A = null, B = 0;
(w.trechos || []).forEach(function (D) { if (D.sistema !== t.sistema) return; ["p1", "p2"].forEach(function (E) { if (Math.abs(D[E].x - z.x) + Math.abs(D[E].z - z.z) + Math.abs(D[E].y - z.y) <= 3 * u.TOL + 1e-6) { B++; A = { t: D, k: E }; } }); });
if (B !== 1) return null;
var C = { tipo: "ponta", trecho: A.t.id, x: A.t[A.k].x, y: A.t[A.k].y, z: A.t[A.k].z, dn: A.t.dn };
return { ini: { alvo: C, nIni: 0, idsProv: [], provs: [] }, A: C };
},
sugestaoMover: function (r) {
var s = this._sugAgora(); try { return this._sugMover(r); } finally { this._sugMedir("mover", this._sugAgora() - s); }
},
_sugMover: function (r) {
this._sugCursor = r && isFinite(r.x) && isFinite(r.z) ? { x: r.x, z: r.z } : null;
var s = a.HidSugestao, t = this.cfg, u = this._ctx ? this._ctx() : null;
var v = t && (t.sistema === "esgoto" || (s && s.SIS_AGUA && s.SIS_AGUA[t.sistema] === 1));
if (!s || !t || t.ferramenta !== "tubo" || !v || this.sugestaoDesligada || this._ligacao || this._ensaio || !this._previaHidro() || !u || !u.edit || !u.edit.p1) { this.sugestaoLimpar(); return null; }
var w = this._sugPartida(u); if (!w) { this.sugestaoLimpar(); return null; }
var x = u.edit, y = this._sugVer(x);
if (!this._sugCache || this._sugCache.ver !== y) this._sugCache = { ver: y, rotas: {} };
var z = {}; ((this._traco && this._traco.ids) || []).forEach(function (J) { z[J] = 1; });
if (w.A.trecho != null) z[w.A.trecho] = 1;
((w.ini && w.ini.idsDiv) || []).forEach(function (J) { z[J] = 1; });
var A = r && isFinite(r.x) && isFinite(r.z) ? { x: r.x, z: r.z } : null;
var B = null;
if (t.sistema !== "esgoto") {
if (!this._sugCache.conectores) { var C = b(), D = []; try { D = C && C.conectoresDoEstado ? C.conectoresDoEstado(x.estado, u.famAval || u.avaliarFam) : []; } catch (J) { D = []; } this._sugCache.conectores = D || []; }
B = this._sugCache.conectores;
}
var E = s.candidatos(x.estado, w.A, { sistema: t.sistema, dn: t.dn, excluir: z, cursor: A, conectores: B, cache: this._sugCache });
var F = s.escolher(E, w.A, A); if (!F) { this.sugestaoLimpar(); return null; }
var G = s.chave(w.A, F.alvo), H = this._sug;
if (H && H.chave === G && H.ver === y) return H;
var I = this._sugCache.rotas[G];
if (I && this._modeloMudou(x, I.foto)) { I = null; this._sugCache = { ver: y, rotas: {} }; }
this._sug = { chave: G, ver: y, ini: w.ini, A: w.A, alvo: F.alvo, rot: F.rot, P: F.P, opcao: I ? I.opcao : null, segs: I ? I.segs : [], erro: I ? I.erro : null, foto: I ? I.foto : null, pendente: !I };
if (!I) this._sugAgendar(); else this._sugAvisar();
this._sugRedesenhar();
return this._sug;
},
_sugAgendar: function () {
var r = this; if (this._sugTimer) { try { clearTimeout(this._sugTimer); } catch (s) {} this._sugTimer = 0; }
if (this.SUG_SINCRONO || typeof setTimeout !== "function") { this.sugestaoCalcular(); return; }
this._sugTimer = setTimeout(function () { r._sugTimer = 0; r.sugestaoCalcular(); }, this.SUG_ESPERA);
},
sugestaoCalcular: function () {
var r = this._sug, s = a.HidSugestao, t = this._ctx ? this._ctx() : null; if (!r || !r.pendente || !s || !t || !t.edit) return r;
var u = this._sugAgora(), v = t.edit, w = this._baseTraco ? this._baseTraco.cota : (v.base || 0), x = null, y = this._modeloFoto(v);
var z = {}; Object.keys(t).forEach(function (B) { z[B] = t[B]; }); z.hint = function () {};
try { x = this._opcoesLigacao(z, r.ini, r.alvo, w, { soPrimeira: true }); } catch (B) { x = { ok: false, erro: B && B.message ? B.message : String(B) }; }
if (this._sug !== r) return this._sug;
var A = x && x.ok && x.opcoes && x.opcoes[0] ? { opcao: x.opcoes[0], segs: s.segmentos(x.opcoes[0].ops), erro: null, foto: y } : { opcao: null, segs: [], erro: x ? String(x.erro || "") : "não é caso de ligação automática", foto: y };
if (this._sugCache && this._sugCache.ver === r.ver) this._sugCache.rotas[r.chave] = A;
r.opcao = A.opcao; r.segs = A.segs; r.erro = A.erro; r.foto = A.foto; r.pendente = false;
this._sugMedir("calc", this._sugAgora() - u);
this._sugAvisar(); this._sugRedesenhar();
return r;
},
_sugAvisar: function () {
var r = this._sug; if (!r || r.pendente || this._sugAvisado === r.chave) return; this._sugAvisado = r.chave;
var s = (r.segs || []).some(function (u) { return u.sistema === "ventilacao"; });
var t = r.opcao ? "Sugestão até " + r.rot + ": " + r.opcao.nome + ", " + e(r.opcao.comprimento, 2) + " m" + this._txtProlong(r.opcao) + " (tracejado)" + (s ? " — com a VENTILAÇÃO da caixa sifonada" + (r.opcao.comprimentoVentilacao > 0 ? " (+ " + e(r.opcao.comprimentoVentilacao, 2) + " m)" : "") + " (subida tracejada em verde)" : "") +
". Espaço ou Enter aceita o caminho inteiro; clique para seguir à mão; leve o cursor a outro destino para trocar."
: "Sem caminho sugerido até " + r.rot + ": " + String(r.erro || "").replace(/^Ligar A → B: /, "").replace(/\. Seguindo ponto a ponto\.$/, "") + ". Siga à mão.";
j(t);
},
sugestaoSegs: function () { var r = this._sug; return r && !r.pendente && r.opcao ? r.segs : []; },
sugestao: function () { return this._sug; },
sugestaoLimpar: function () {
if (this._sugTimer) { try { clearTimeout(this._sugTimer); } catch (r) {} this._sugTimer = 0; }
if (!this._sug) return; this._sug = null; this._sugAvisado = null; this._sugRedesenhar();
},
_sugRedesenhar: function () {
var r = this.sugestaoSegs(), s = c();
try { if (s && s.sugestaoInst) s.sugestaoInst(r.length ? r : null); } catch (t) {}
try { if (a.BimPlantaModelar && a.BimPlantaModelar.redesenharSugestao) a.BimPlantaModelar.redesenharSugestao(); } catch (t) {}
},
_sugVer: function (r) { var s = (r && r.ops) || []; if (r && typeof r.rev === "number") return "r" + r.rev + "|" + s.length; return s.length + "|" + (s.length ? String(s[s.length - 1] && s[s.length - 1].id) : ""); },
sugestaoAceitar: function () {
var r = this._sug, s = a.HidSugestao, t = this._ctx ? this._ctx() : null;
this._sugMotivo = null;
if (!r || r.pendente || !r.opcao || !s || !t || !t.edit || !t.edit.p1) return false;
var u = this._sugPartida(t); if (!u || s.chave(u.A, r.alvo) !== r.chave) return false;
if (this._modeloMudou(t.edit, r.foto)) {
this._sugMotivo = "O modelo mudou depois que a sugestão foi calculada: ela não foi aplicada. Mova o cursor para recalcular a rota.";
this._sugCache = null;
this.sugestaoLimpar(); j(this._sugMotivo); try { t.hint(this._sugMotivo); } catch (w) {}
return false;
}
this._ligacao = { opcoes: [r.opcao], i: 0, nIni: (r.ini && r.ini.nIni) || 0, idsProv: (r.ini && r.ini.idsProv) || [], provs: (r.ini && r.ini.provs) || [], ctx: t, foto: r.foto };
this.sugestaoLimpar();
var v = this.confirmarLigacao();
if (!v) this._sugMotivo = this._ligMotivo || "O editor recusou a ligação.";
return v;
},
_tirarProvisorias: function (r, s) {
var t = s.nIni || 0, u = s.provs || [], v = (r && r.ops) || []; if (!t) return [];
if (u.length !== t || v.length < t) return null;
for (var w = 0; w < t; w++) { if (v[v.length - t + w] !== u[w]) return null; }
return v.splice(v.length - t, t);
},
_modeloFoto: function (r) { var s = (r && r.ops) || []; return { rev: r && typeof r.rev === "number" ? r.rev : null, ops: s.slice() }; },
_modeloMudou: function (r, s) {
if (!s || !s.ops) return true;
var t = (r && r.ops) || [], u = r && typeof r.rev === "number" ? r.rev : null;
if (u !== s.rev || t.length !== s.ops.length) return true;
for (var v = 0; v < t.length; v++) if (t[v] !== s.ops[v]) return true;
return false;
},
_validarLote: function (r, s) {
var t = a.BimEdit; if (!t || !t.sanear || !t.aplicar) return { ok: false, erro: "não foi possível conferir as operações (editor não carregado)" };
function u(F) { var G = []; (function H(I) { (I || []).forEach(function (J) { if (J && J.op === "lote") H(J.ops); else G.push(J); }); })(F); return G; }
var v = t.sanear([s])[0], w = u(s.ops).length, x = v ? u(v.ops).length : 0;
if (!v || x !== w) {
var y = v ? u(v.ops) : [], z = u(s.ops).filter(function (F) { return y.indexOf(F) < 0 && !y.some(function (G) { return G && F && G.id === F.id && G.op === F.op; }); })[0];
return { ok: false, erro: (w - x) + " de " + w + " operações inválidas" + (z ? " (a 1ª: " + z.op + " " + z.id + ")" : "") };
}
var A = (r.ops || []).slice(), B = t.aplicar(A).invalidas || 0;
if ((t.aplicar(A.concat([v])).invalidas || 0) === B) return { ok: true };
var C = A.slice(), D = B, E = null;
u(v.ops).some(function (F) { C.push(F); var G = t.aplicar(C).invalidas || 0; if (G > D) { E = F; return true; } D = G; return false; });
return { ok: false, erro: "uma operação do lote não se aplica ao modelo" + (E ? " (" + E.op + " " + E.id + ")" : "") };
},
_restaurarHistorico: function (r, s, t) {
var u = r.ops || [], v = u.length === s.length && u.every(function (w, x) { return w === s[x]; });
if (v) return;
if (Array.isArray(r.ops)) { r.ops.length = 0; Array.prototype.push.apply(r.ops, s); } else r.ops = s.slice();
if (typeof r.rev === "number") r.rev++;
try { if (t && t.editarReconstruir) t.editarReconstruir(); } catch (w) { try { if (a.console) console.error("Ligar A → B: a cena não foi refeita depois de restaurar o histórico", w); } catch (x) {} }
},
confirmarLigacao: function () {
var r = this._ligacao, s = c(); if (!r || !s) return false;
var t = r.opcoes[r.i], u = r.ctx, v = u.edit;
this.cancelarLigacao(); this._ligMotivo = null;
if (this._modeloMudou(v, r.foto)) {
var w = "Ligar A → B não aplicado: o modelo mudou depois que a prévia foi calculada — nada foi gravado. Refaça a ligação.";
this._ligMotivo = w; j(w); try { u.hint(w); } catch (F) {}
u.fim(); this._inicio = null; this._sobe = false; this._interligar = null; this._planoCota(); this.pintarProps();
return false;
}
var x = (v.ops || []).slice();
var y = this._tirarProvisorias(v, r);
if (!y) {
var z = "Ligar A → B não aplicado: o modelo mudou depois do 1º clique (outra edição entrou por cima) — nada foi apagado. Refaça o traço.";
this._ligMotivo = z; j(z); try { u.hint(z); } catch (F) {}
return false;
}
var A = { op: "lote", id: "hid-ligar-" + Date.now(), origem: "hidligar", ops: JSON.parse(JSON.stringify(t.ops)) };
var B = this._validarLote(v, A), C = false, D = null;
if (!B.ok) D = "Ligar A → B não aplicado: " + B.erro + " — nada foi gravado.";
else {
try { C = !!s.editarLote(A); if (!C) D = "O editor recusou a ligação — nada foi gravado."; }
catch (F) { C = false; D = "Ligar A → B falhou ao gravar (" + (F && F.message ? F.message : String(F)) + "): o modelo voltou a como estava — nada foi gravado."; }
}
if (!C) this._restaurarHistorico(v, x, s);
u.fim(); this._inicio = null; this._sobe = false; this._interligar = null; this._planoCota();
var E = C ? "Ligado: " + t.nome + " (" + e(t.comprimento, 2) + " m" + this._txtProlong(t) + ", " + t.ops.length + " operações — um Ctrl+Z desfaz)" + (t.avisos.length ? ". " + t.avisos.join("; ") : ".") : D;
if (!C) this._ligMotivo = D;
j(E); try { u.hint(E); } catch (F) {}
this.pintarProps();
return C;
},
_teclaLigacao: function (r) {
if (r.key === "Escape" && q._interligar && !(r.target && /^(INPUT|SELECT|TEXTAREA)$/.test(r.target.tagName || ""))) { q._interligar = null; try { j("Interligar cancelado."); } catch (w) {} }
if (r.key === "Escape" && r.target && /^(INPUT|SELECT|TEXTAREA)$/.test(r.target.tagName || "") && q.armada && q.armada()) { try { r.target.blur(); } catch (w) {} return; }
if (!q._ligacao && q._ref && q.cfg && q.cfg.ferramenta === "linha-ref" && !(r.target && /^(INPUT|SELECT|TEXTAREA)$/.test(r.target.tagName || ""))) {
if (r.key === "Enter") { r.preventDefault(); r.stopPropagation(); q.fecharLinhaRef(); return; }
if (r.key === "Escape") { r.preventDefault(); r.stopPropagation(); q.cancelarLinhaRef(); return; }
}
var s = a.HidSugestao;
var t = (r.key === " " || r.code === "Space") && !r.ctrlKey && !r.altKey && !r.metaKey && !r.shiftKey;
var u = q._transp, v = q._sugCursor;
if (t && u && !q._ligacao && !(q._sug && v && Math.abs(v.x - u.fim.x) + Math.abs(v.z - u.fim.z) > 0.30) && s && s.enterLivre && s.enterLivre(r, typeof document !== "undefined" ? document : (a.document || null), true)) {
if (r.repeat || q.girarTransposicao(u)) { r.preventDefault(); if (r.stopImmediatePropagation) r.stopImmediatePropagation(); else r.stopPropagation(); return; }
q._transp = null;
}
if (r.key === "Escape") q._transp = null;
if (t && (q._sug || q._ligacao)) {
if (!s || !s.enterLivre || !s.enterLivre(r, typeof document !== "undefined" ? document : (a.document || null), true)) return;
r.preventDefault(); if (r.stopImmediatePropagation) r.stopImmediatePropagation(); else r.stopPropagation();
if (r.repeat) return;
if (q._ligacao) { q.confirmarLigacao(); return; }
if (q._sug.pendente) { if (q._sugTimer) { try { clearTimeout(q._sugTimer); } catch (w) {} q._sugTimer = 0; } q.sugestaoCalcular(); }
if (!q.sugestaoAceitar() && !q._sugMotivo && q._sug) { q._sugAvisado = null; q._sugAvisar(); }
return;
}
if (!q._ligacao && r.key === "Enter" && q._sug && q._sug.opcao && !r.ctrlKey && !r.altKey && s && s.enterLivre && s.enterLivre(r, typeof document !== "undefined" ? document : (a.document || null))) {
if (q.sugestaoAceitar() || q._sugMotivo) { r.preventDefault(); r.stopPropagation(); return; }
}
if (!q._ligacao) { if (r.key === "Tab" && q.trocarPlanoCorte && q.trocarPlanoCorte()) { r.preventDefault(); r.stopPropagation(); } return; }
if (r.key === "Tab") { r.preventDefault(); r.stopPropagation(); q.trocarLigacao(); }
else if (r.key === "Enter") { r.preventDefault(); r.stopPropagation(); q.confirmarLigacao(); }
else if (r.key === "Escape") q.cancelarLigacao();
},
EMBUTIR: 0.05,
inclinacaoDn: function (r, s) {
var t = b(), u = t.inclinacaoMinima(r, s), v = a.HidNormas;
if (r === "esgoto" && v && v.tabela) {
try {
var w = v.tabela("es.declividade_minima"), x = w && w.linhas ? w.linhas.filter(function (y) { return y.dn_max === "*" || Number(y.dn_max) >= s; })
.sort(function (y, z) { return (y.dn_max === "*" ? Infinity : Number(y.dn_max)) - (z.dn_max === "*" ? Infinity : Number(z.dn_max)); })[0] : null;
if (x && isFinite(Number(x.declividade_pct))) u = Math.max(u, Number(x.declividade_pct));
} catch (y) {}
}
return u;
},
previaPonto: function (r, s, t) { var u = this.cfg; if (!u || !this._previaHidro() || u.ferramenta === "peca" || this.livre(t)) return null; return this.travar(r, s, u.angulo === "orto"); },
_pontaDeCima: function (r, s) {
var t = ((r.instalacoes || {}).trechos || []).filter(function (v) { return v.id === s.trecho; })[0]; if (!t) return false;
var u = Math.abs(t.p1.x - s.x) < 1e-6 && Math.abs(t.p1.z - s.z) < 1e-6 && Math.abs(t.p1.y - s.y) < 1e-6 ? t.p2 : t.p1;
return u.y < s.y - 1e-6;
},
_pontaDeBaixo: function (r, s) {
var t = ((r.instalacoes || {}).trechos || []).filter(function (v) { return v.id === s.trecho; })[0]; if (!t) return false;
var u = Math.abs(t.p1.x - s.x) < 1e-6 && Math.abs(t.p1.z - s.z) < 1e-6 && Math.abs(t.p1.y - s.y) < 1e-6 ? t.p2 : t.p1;
return u.y > s.y + 1e-6;
},
livre: function (r) { var s = this.cfg; return !!((s && s.angulo === "livre") || (r && r.altKey)); },
tolGuia: function (r, s) {
var t = a.BimInstCon, u = t && t._projetor ? t._projetor() : null; if (!u || !r) return 0;
var v = { x: r.x, y: isFinite(s) ? s : 0, z: r.z }, w = u(v); if (!w) return 0;
var x = 0; [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (y) { var z = u({ x: v.x + y[0], y: v.y + y[1], z: v.z + y[2] }); if (z) x = Math.max(x, Math.sqrt(Math.pow(z.x - w.x, 2) + Math.pow(z.y - w.y, 2))); });
return x > 1 ? Math.min(0.6, 10 / x) : 0;
},
_refsGuias: function (r) {
var s = a.HidGuias, t = b(); if (!s || !r || !r.edit) return null;
var u = r.edit.estado || { instalacoes: {}, familias: [] }, v = 0; try { v = c().editarOps().length; } catch (z) {}
var w = this._refs; if (w && w.n === v && w.est === u) return w.r;
var x = []; try { x = t.conectoresDoEstado(u, r.famAval); } catch (z) { x = []; }
var y = s.referencias(u, { conectores: x });
this._refs = { n: v, est: u, r: y }; return y;
},
_guiaViva: function () { var r = this; return function () { var s = r.cfg, t = r._ctx(); return !!(s && s.ferramenta === "tubo" && t && t.edit && t.edit.sub === "inst"); }; },
alinharPonto: function (r, s, t, u) {
var v = a.HidGuias, w = this.cfg; if (!v || !w || w.ferramenta !== "tubo" || !s) return null;
var x = null;
if (!v.suspenso(t) && this._previaHidro()) {
var y = this._ctx(), z = this._refsGuias(y), A = r && isFinite(r.y) ? r.y : (isFinite(s.y) ? s.y : 0), B = null, C = null;
if (r) {
var D = s.x - r.x, E = s.z - r.z, F = Math.sqrt(D * D + E * E), G = Math.atan2(E, D) * 180 / Math.PI;
if (F > 0.02 && Math.abs(G - Math.round(G / 15) * 15) < 0.05) { B = r; C = { x: D / F, z: E / F }; }
}
x = z ? v.encaixar({ x: s.x, z: s.z }, z, { tol: this.tolGuia(s, A), de: B, dir: C }) : null;
if (u && u.desenhar) { if (x) v.desenhar(x.guias, A, this._guiaViva()); else v.limpar(); }
} else if (u && u.desenhar) v.limpar();
return x;
},
alinharCorte: function (r, s, t, u) {
var v = a.HidGuias, w = this.cfg; if (!v || !w || w.ferramenta !== "tubo" || !r || !s || !s.p) return s;
var x = null, y = s;
if (!v.suspenso(t) && !(t && t._trava) && this._previaHidro()) {
var z = this._ctx(), A = this._refsGuias(z), B = this.tolGuia(s.p, s.p.y);
if (A && B > 0 && s.tipo === "vertical") {
var C = v.cota(s.p.y, A, B);
if (C && Math.abs(C.y - r.y) > 0.02) { y = { tipo: s.tipo, p: { x: s.p.x, y: C.y, z: s.p.z } }; x = [{ a: C.anc, b: { x: s.p.x, y: C.y, z: s.p.z }, tipo: "cota", rotulo: C.rotulo }]; }
} else if (A && B > 0 && s.tipo === "horizontal") {
var D = s.p.x - r.x, E = s.p.z - r.z, F = Math.sqrt(D * D + E * E);
var G = F > 0.02 ? v.encaixar(s.p, A, { tol: B, de: r, dir: { x: D / F, z: E / F } }) : null;
if (G) { y = { tipo: s.tipo, p: { x: G.p.x, y: s.p.y, z: G.p.z } }; x = G.guias; }
}
}
if (u && u.desenhar) { if (x) v.desenhar(x, y.p.y, this._guiaViva()); else v.limpar(); }
return y;
},
travar: function (r, s, t) {
var u = s.x - r.x, v = s.z - r.z, w = Math.sqrt(u * u + v * v); if (!(w > 1e-9)) return { x: s.x, z: s.z };
var x = Math.PI / (t ? 2 : 4), y = Math.round(Math.atan2(v, u) / x) * x, z = Math.cos(y), A = Math.sin(y), B = Math.max(0, u * z + v * A);
return { x: h(r.x + z * B), z: h(r.z + A * B) };
},
chegada: function (r) {
var s = this.cfg, t = Math.max(this.EMBUTIR, (s && s.dn ? s.dn : 0) / 2000 + 0.01);
if (r.tipo === "aparelho" && r.parede) { t += Math.max(0, f(r.parede.d, 0)); return { x: h(r.x + r.parede.x * t), z: h(r.z + r.parede.z * t) }; }
return { x: r.x, z: r.z };
},
_fugirSobreposicao: function (r, s, t, u, v) {
var w = b(), x = (w && w.TOL) || 0.02;
var y = (((r || {}).instalacoes || {}).trechos || []).filter(function (B) { return B.sistema === v; }).map(function (B) {
var C = Math.abs(B.p1.x - s.x) + Math.abs(B.p1.z - s.z) <= x && Math.abs(B.p1.y - s.y) <= x, D = Math.abs(B.p2.x - s.x) + Math.abs(B.p2.z - s.z) <= x && Math.abs(B.p2.y - s.y) <= x;
if (!C && !D) return null;
var E = C ? B.p2 : B.p1, F = E.x - s.x, G = E.z - s.z, H = Math.sqrt(F * F + G * G);
return H > 1e-6 && Math.abs(E.y - s.y) < H ? { x: F / H, z: G / H } : null;
}).filter(Boolean);
function z(B) { var C = B.x - s.x, D = B.z - s.z, E = Math.sqrt(C * C + D * D); if (!(E > 0.005)) return true; return y.some(function (F) { return (C * F.x + D * F.z) / E > 0.999; }); }
if (!y.length || !z(t)) return null;
var A = [{ x: h(s.x), z: h(u.z) }, { x: h(u.x), z: h(s.z) }].filter(function (B) { return !z(B); });
if (!A.length) return false;
A.sort(function (B, C) { return (Math.abs(C.x - s.x) + Math.abs(C.z - s.z)) - (Math.abs(B.x - s.x) + Math.abs(B.z - s.z)); });
return A[0];
},
caminhoPlanta: function (r, s, t, u) {
u = u || {};
if (!t) return [u.livre ? { x: h(s.x), z: h(s.z) } : this.travar(r, s, u.so90)];
var v = this.chegada(t);
if (u.livre) return [v];
if (t.tipo === "meio" && u.gravidade && u.estado) { var w = this.juncao45(u.estado, t, r); if (w) v = w; }
var x = { x: 1, z: 0 }, y = { x: 0, z: 1 };
if (t.tipo === "aparelho" && t.parede) { y = { x: t.parede.x, z: t.parede.z }; x = { x: -y.z, z: y.x }; }
var z = v.x - r.x, A = v.z - r.z, B = z * x.x + A * x.z, C = z * y.x + A * y.z, D = 0.005, E = Math.abs(B), F = Math.abs(C);
if (E < D || F < D || Math.abs(E - F) < D) return [v];
var G = B > 0 ? 1 : -1, H = C > 0 ? 1 : -1, I;
if (u.gravidade && !u.so90) {
if (E > F) { I = E - F; return [{ x: h(r.x + x.x * G * I), z: h(r.z + x.z * G * I) }, v]; }
I = F - E; return [{ x: h(r.x + y.x * H * I), z: h(r.z + y.z * H * I) }, v];
}
if (t.tipo === "aparelho" && t.parede) return [{ x: h(r.x + y.x * C), z: h(r.z + y.z * C) }, v];
if (E >= F) return [{ x: h(r.x + x.x * B), z: h(r.z + x.z * B) }, v];
return [{ x: h(r.x + y.x * C), z: h(r.z + y.z * C) }, v];
},
juncao45: function (r, s, t) {
var u = ((r.instalacoes || {}).trechos || []).filter(function (F) { return F.id === s.trecho; })[0]; if (!u) return null;
var v = u.p1.y >= u.p2.y ? u.p1 : u.p2, w = v === u.p1 ? u.p2 : u.p1, x = w.x - v.x, y = w.z - v.z, z = Math.sqrt(x * x + y * y); if (!(z > 1e-6)) return null;
var A = x / z, B = y / z, C = (t.x - v.x) * A + (t.z - v.z) * B, D = Math.abs(-(t.x - v.x) * B + (t.z - v.z) * A), E = C + D;
if (!(D > 0.005) || E < 0.05 || E > z - 0.05) return null;
return { x: h(v.x + A * E), z: h(v.z + B * E) };
},
pernaAparelho: function (r, s, t) {
var u = b(), v = this.cfg, w = u.SISTEMAS[v.sistema], x = [], y = this.chegada(r);
if (r.parede) {
var z = Math.sqrt((y.x - r.x) * (y.x - r.x) + (y.z - r.z) * (y.z - r.z));
var A = w.gravidade ? Math.floor((r.y - f(v.inclinacao, 0) / 100 * z) * 1e6 - 1e-6) / 1e6 : r.y;
if (Math.abs(A - s) <= u.TOL) {
if (t) x.push({ x: y.x, y: i(r.y), z: y.z });
else x.push({ x: h(r.x), y: i(s), z: h(r.z) });
return x;
}
if (t) { x.push({ x: y.x, y: A, z: y.z }); x.push({ x: y.x, y: i(s), z: y.z }); }
else { x.push({ x: y.x, y: A, z: y.z }); x.push({ x: h(r.x), y: h(r.y), z: h(r.z) }); }
return x;
}
if (t) return Math.abs(r.y - s) > u.TOL ? [{ x: h(r.x), y: i(s), z: h(r.z) }] : [];
return Math.abs(r.y - s) > u.TOL ? [{ x: h(r.x), y: h(r.y), z: h(r.z) }] : [];
},
_rotAlvo: function (r) {
if (r.tipo === "vertical") return "tubo vertical " + r.trecho + " (na cota de trabalho)";
if (r.tipo === "aparelho") return "\"" + r.nome + "\"";
if (r.tipo === "peca") return ((b().PECAS[r.peca] || {}).nome || "peça").toLowerCase() + (r.boca ? " (boca " + r.boca + (r.dn ? " DN " + r.dn : "") + ")" : "");
if (r.tipo === "meio") return "meio do trecho " + r.trecho + " (tê)";
if (r.tipo === "tomada") return r.modo === "topo" ? "topo do tubo de queda " + r.trecho + " (ventilação primária)" : "esgoto " + r.trecho + " (tomada da ventilação: a junção nasce nele)";
return "ponta do trecho " + r.trecho;
},
_opTrecho: function (r, s, t) {
var u = this.cfg, v = { op: "trecho", id: this._proxId("t", t), sistema: u.sistema, material: u.material, p1: { x: h(r.x), y: i(r.y), z: h(r.z) }, p2: { x: h(s.x), y: i(s.y), z: h(s.z) } };
if (u.material === "duto_chapa") { v.larg = u.larg; v.alt = u.alt; v.bitola = u.bitola; v.iso = u.iso; }
else if (b().MATERIAIS[u.material] && b().MATERIAIS[u.material].secao === "retangular") { v.larg = u.larg; v.alt = u.alt; }
else v.dn = u.dn;
if (u.material === "ppr") v.pn = u.pn;
if (u.material === "cobre") { v.classe = u.classe; v.iso = u.iso; }
if (u.aplicacao) v.aplicacao = u.aplicacao;
var w = this._tomadaVent;
var x = w && w.idMarcado != null && (t || []).some(function (y) { return y && y.id === w.idMarcado; });
if (w && !x && u.sistema === "ventilacao" && Math.sqrt((r.x - w.x) * (r.x - w.x) + (r.y - w.y) * (r.y - w.y) + (r.z - w.z) * (r.z - w.z)) <= b().TOL + 1e-6) {
v.continua = "p1"; if (w.trecho != null) v.tomada = String(w.trecho); w.idMarcado = v.id;
}
return v;
},
_cfgTubo: function (r, s) { return [r.sistema, r.material, r.dn, r.classe, r.pn, r.iso, s && s.gravidade ? r.inclinacao : ""].join("|"); },
vertical: function (r) {
var s = this._ctx(), t = this.cfg, u = b(); if (!s || !t || !u) return false;
var v = s.edit; r = f(r, 0);
if (!v.p1) { s.hint("Clique primeiro o ponto de onde o trecho vertical sai."); return false; }
if (!(Math.abs(r) > 0.01)) { s.hint("Informe quanto subir (+) ou descer (−), em metros."); return false; }
var w = { x: v.p1.x, y: v.p1.y, z: v.p1.z }, x = { x: w.x, y: h(w.y + r), z: w.z };
var y = this._opTrecho(w, x, v.ops), z = this._contDe, A = z && v.estado ? ((v.estado.instalacoes || {}).trechos || []).filter(function (F) { return String(F.id) === String(z.id); })[0] : null, B = null;
if (A && A.sistema === y.sistema && z.cfg === this._cfgTubo(t, u.SISTEMAS[t.sistema]) && a.HidCanto && a.HidEditar) {
var C = z.naP1 ? A.p1 : A.p2, D = z.naP1 ? A.p2 : A.p1, E = Math.abs(C.x - w.x) + Math.abs(C.y - w.y) + Math.abs(C.z - w.z) <= 3 * u.TOL + 1e-6 ? a.HidCanto.noEixo(D, C, x) : null;
if (E && !E.encurta) B = a.HidEditar._int.opCompleta(A, z.naP1 ? E.P : A.p1, z.naP1 ? A.p2 : E.P);
}
if (B) y = B;
s.op(y);
this._contDe = B ? z : { id: y.id, longe: w, perto: x, naP1: false, i: null, cfg: this._cfgTubo(t, u.SISTEMAS[t.sistema]) };
if (this._traco) this._traco.ids.push(y.id);
s.inicio(x);
s.hint("Trecho vertical de " + e(Math.abs(r), 2) + " m (" + (r > 0 ? "subindo" : "descendo") + "). Continua do topo — clique o próximo ponto, ou Esc.");
s.marcar(); this.pintarProps();
return true;
},
esquemaFerramenta: function () {
var r = this.cfg, s = b(); if (!r || !s) return null;
if (r.ferramenta === "acessorio") return this.esquemaAcessorio();
if (r.ferramenta === "conexao-manual") return this.esquemaConexaoManual();
if (r.ferramenta === "linha-ref") return this.esquemaLinhaRef();
var t = this, u = s.SISTEMAS[r.sistema], v = s.MATERIAIS[r.material];
var w = r.ferramenta === "eletroduto" ? ["eletrica", "ar", "bandeja"] : (r.ferramenta === "eletrocalha" ? ["bandeja"] : (r.ferramenta === "peca" ? null : ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"]));
var x = function (M, N, O, P) { return { id: M, rotulo: N, leitura: true, valor: O, motivo: P }; };
var y = [];
if (r.ferramenta === "peca") {
var z = s.PECAS[r.peca];
var A = Object.keys(s.PECAS).filter(function (M) { return (s.PECAS[M].sistemas[0] === "eletrica") === (r.sistema === "eletrica"); });
var B = [
{ id: "i:peca", rotulo: "Peça", tipo: "lista", valor: r.peca, opcoes: A.map(function (M) { return { id: M, rotulo: s.PECAS[M].nome }; }) },
{ id: "i:sistema", rotulo: "Sistema", tipo: "lista", valor: z.sistemas.indexOf(r.sistema) >= 0 ? r.sistema : z.sistemas[0], opcoes: z.sistemas.map(function (M) { return { id: M, rotulo: s.SISTEMAS[M].nome }; }) }
];
if (z.dns.length > 1) B.push({ id: "i:pecaDn", rotulo: "Tamanho (mm)", tipo: "lista", valor: r.pecaDn || z.dn, opcoes: z.dns.map(function (M) { return { id: M, rotulo: M.replace(/x/g, " × ") }; }) });
if (z.materiais) B.push({ id: "i:pecaMat", rotulo: "Material", tipo: "lista", valor: r.pecaMat, opcoes: z.materiais.map(function (M) { return { id: M, rotulo: M === "pvc" ? "PVC" : "Metálica" }; }) });
if (z.sistemas[0] === "eletrica" && r.peca !== "caixa_octogonal") B.push({ id: "i:alturaPiso", rotulo: "Altura do piso", unidade: "m", tipo: "numero", passo: "0.05", valor: r.alturaPiso },
x("i:faixa", "Faixa SINAPI", { baixa: "baixa (0,30 m)", media: "média (1,30 m)", alta: "alta (2,00 m)" }[s.alturaCaixa(r.alturaPiso)], "A SINAPI separa a caixa de parede em baixa, média e alta; vale a mais próxima da altura."));
if (r.peca === "caixa_octogonal") B.push({ id: "i:cota", rotulo: "Cota (laje)", unidade: "m", tipo: "numero", passo: "0.05", valor: r.cota });
y.push({ nome: "Peça", params: B });
if (r.sistema !== "eletrica") y.push({ nome: "Louças e caixa d'água (biblioteca RA, com ponto de ligação)", params: [
{ id: "i:fam-bacia", rotulo: "Bacia sanitária", tipo: "botao", rotuloBotao: "Colocar", fn: function () { t.colocarFamilia("hid-bacia-caixa-acoplada", "t-celite-56355-56570-793"); } },
{ id: "i:fam-lav", rotulo: "Lavatório", tipo: "botao", rotuloBotao: "Colocar", fn: function () { t.colocarFamilia("hid-lavatorio-suspenso", "t-celite-20001-20202-812"); } },
{ id: "i:fam-ch", rotulo: "Chuveiro", tipo: "botao", rotuloBotao: "Colocar", fn: function () { t.colocarFamilia("hid-chuveiro", "t-docol-00118406-1543"); } },
{ id: "i:fam-cx", rotulo: "Caixa d'água", tipo: "botao", rotuloBotao: "Colocar", fn: function () { t.colocarFamilia("hid-caixa-dagua", "t-fortlev-0-201-000-7-1714"); } }] });
if (r.sistema === "eletrica") y.push({ nome: "Traçar", params: [{ id: "i:ir-elet", rotulo: "Eletroduto", tipo: "botao", rotuloBotao: "Traçar eletroduto", fn: function () { t.armar("eletroduto"); } }] });
} else {
var C = r.ferramenta === "tubo" ? this.escolhasTubo() : null;
var D = [
{ id: "i:sistema", rotulo: "Sistema", tipo: "lista", valor: C ? C.sistema.valor : r.sistema, opcoes: C ? C.sistema.opcoes : w.map(function (M) { return { id: M, rotulo: s.SISTEMAS[M].nome }; }) },
{ id: "i:material", rotulo: "Material", tipo: "lista", valor: r.material, opcoes: u.materiais.map(function (M) { return { id: M, rotulo: s.MATERIAIS[M].nome }; }) }
];
if (v.secao === "retangular" && v.larguras) {
D.push({ id: "i:larg", rotulo: "Largura", unidade: "m", tipo: "lista", valor: String(r.larg), opcoes: v.larguras.map(function (M) { return { id: String(M / 1000), rotulo: M + " mm" }; }) },
{ id: "i:alt", rotulo: "Altura", unidade: "m", tipo: "lista", valor: String(r.alt), opcoes: v.alturas.map(function (M) { return { id: String(M / 1000), rotulo: M + " mm" }; }) });
} else if (v.secao === "retangular") {
D.push({ id: "i:larg", rotulo: "Largura", unidade: "m", tipo: "numero", passo: "0.05", valor: r.larg }, { id: "i:alt", rotulo: "Altura", unidade: "m", tipo: "numero", passo: "0.05", valor: r.alt },
{ id: "i:bitola", rotulo: "Chapa (bitola)", tipo: "lista", valor: r.bitola, opcoes: v.bitolas.map(function (M) { return { id: M, rotulo: "#" + M }; }) },
{ id: "i:iso", rotulo: "Isolamento", tipo: "lista", valor: r.iso, opcoes: [{ id: "sem", rotulo: "Sem" }, { id: "colada", rotulo: "Manta colada" }] });
} else D.push({ id: "i:dn", rotulo: "Diâmetro (DN)", unidade: "mm", tipo: "lista", valor: C ? C.dn.valor : String(r.dn), opcoes: C ? C.dn.opcoes : v.dns.map(function (M) { return { id: String(M), rotulo: "DN " + M }; }) });
if (v.pns) D.push({ id: "i:pn", rotulo: "Classe de pressão", tipo: "lista", valor: r.pn, opcoes: v.pns.map(function (M) { return { id: M, rotulo: "PN " + M }; }) });
if (v.classes) D.push({ id: "i:classe", rotulo: "Classe", tipo: "lista", valor: r.classe, opcoes: v.classes.map(function (M) { return { id: M, rotulo: "Classe " + M }; }) },
{ id: "i:iso", rotulo: "Isolamento", tipo: "lista", valor: r.iso, opcoes: [{ id: "sem", rotulo: "Sem" }, { id: "com", rotulo: "Com" }] });
var E = s.APLICACOES[u.grupo] || {};
D.push({ id: "i:aplicacao", rotulo: "Aplicação", tipo: "lista", valor: r.aplicacao, opcoes: [{ id: "", rotulo: "Automática (vertical/horizontal)" }].concat(Object.keys(E).map(function (M) { return { id: M, rotulo: E[M] }; })) });
D.push(x("i:norma", "Norma do produto", v.norma));
if (r.ferramenta === "eletroduto" && r.sistema === "eletrica" && a.EleManual && this._previaHidro()) D.unshift({ id: "i:caminho", rotulo: "Caminho (entre caixas)", tipo: "lista", valor: this.caminhoElet(), opcoes: [{ id: "teto", rotulo: this._nomeCaminho("teto") }, { id: "parede", rotulo: this._nomeCaminho("parede") }],
dica: "Entre duas caixas: por cima sobe na parede até o teto; pela parede corta a parede de vedação de uma à outra. Durante o traço a tecla C troca." });
y.push({ nome: "Traçado", params: D });
var F = [{ id: "i:cota", rotulo: "Altura de trabalho (do nível)" + (r.cotaAuto && u.gravidade ? " — automática" : ""), unidade: "m", tipo: "numero", passo: "0.05", valor: r.ferramenta === "tubo" ? this.cotaMostrada() : (r.cotaAuto && u.gravidade ? this.alturaTrabalho(false) : r.cota) },
{ id: "i:angulo", rotulo: "Ângulo do traço", tipo: "lista", valor: r.angulo || "orto45", opcoes: [{ id: "orto45", rotulo: "90° e 45° (padrão)" }, { id: "orto", rotulo: "Só 90°" }, { id: "livre", rotulo: "Livre (qualquer direção)" }] }];
if (!this._previaHidro()) F = [{ id: "i:cota", rotulo: "Cota inicial (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: r.cota }];
if (u.gravidade) {
var G = s.inclinacaoMinima(r.sistema, r.dn);
F.push({ id: "i:sentido", rotulo: "Sentido do traço", tipo: "lista", valor: r.sentido || "auto", opcoes: [{ id: "auto", rotulo: "Automático" }, { id: "desce", rotulo: "Descendo (a favor do fluxo)" }, { id: "sobe", rotulo: "Subindo (de trás para frente)" }], dica: "Descendo: o traço sai do aparelho e cai até o destino. Subindo: começa no destino (caixa, tubo de queda) e sobe até o aparelho; o fluxo gravado continua descendo." },
{ id: "i:inclinacao", rotulo: "Inclinação", unidade: "%", tipo: "numero", passo: "0.1", valor: r.inclinacao },
x("i:imin", "Mínima da norma", e(G, 2) + "%", r.sistema === "esgoto" ? "ABNT NBR 8160: 2% até DN 75; 1% a partir de DN 100." : "ABNT NBR 10844: condutor horizontal com no mínimo 0,5%."));
}
var H = c(), I = this._ctx(), J = I && I.edit;
if (J && J.p1) F.push(x("i:atual", "Cota do ponto atual", e(J.p1.y - this._baseEmCurso(J), 3) + " m"));
if (this._ultimaSaida != null && u.gravidade) F.push(x("i:saida", "Última cota de saída", e(this._ultimaSaida, 3) + " m"));
y.push({ nome: "Cota e inclinação", params: F });
y.push({ nome: "Trecho vertical (prumada, descida)", params: [
{ id: "i:dh", rotulo: "Subir (+) / descer (−)", unidade: "m", tipo: "numero", passo: "0.1", valor: r.dh },
{ id: "i:vert", rotulo: "A partir do ponto atual", tipo: "botao", rotuloBotao: "Criar trecho vertical", fn: function () { t.vertical(t.cfg.dh); } }] });
if (r.ferramenta === "eletroduto") y.push({ nome: "Caixas", params: [{ id: "i:ir-caixa", rotulo: "Caixa 4×2, 4×4, octogonal", tipo: "botao", rotuloBotao: "Colocar caixa", fn: function () { t.armar("peca", { sistema: "eletrica", peca: "caixa_4x2" }); } }] });
}
if (a.BimInstPartir && r.ferramenta !== "peca") {
var K = this._ctx(), L = K && K.edit && K.edit.estado;
y.push({ nome: "Conexões", params: [
{ id: "i:partir", rotulo: "Partir o tubo nas conexões", tipo: "lista", valor: BimInstPartir.opcaoLigada(L) ? "sim" : "nao", opcoes: [{ id: "sim", rotulo: "Sim (padrão)" }, { id: "nao", rotulo: "Não" }] },
{ id: "i:partirAgora", rotulo: "Modelo já desenhado (tubo inteiro atravessando a peça)", tipo: "botao", rotuloBotao: "Partir tubos nas conexões", fn: function () { t.partirTubos(); } }] });
}
y.push({ nome: "Cores por sistema (convenção RA)", params: Object.keys(s.SISTEMAS).map(function (M) { return x("i:cor-" + M, s.SISTEMAS[M].nome, s.SISTEMAS[M].cor); }).concat([x("i:cor-cx", "Caixa elétrica", s.COR_CAIXA_ELETRICA)]) });
return {
icone: "link", semEditarTipo: true,
titulo: r.ferramenta === "peca" ? "Aparelho / peça" : (r.ferramenta === "eletroduto" ? "Eletroduto e duto" : (r.ferramenta === "eletrocalha" ? "Eletrocalha" : "Tubo")),
secoes: y,
onMudar: function (M, N) { t.mudarCfg(M, N); return t.esquemaFerramenta(); }
};
},
pintarProps: function () { try { if (a.BimShell && BimShell.pintarProps && this.cfg) { this._esqProps = this.esquemaFerramenta(); BimShell.pintarProps(this._esqProps); } } catch (r) {} try { if (this.cfg && a.BimBarraOpcoes && BimBarraOpcoes.pintarInst) BimBarraOpcoes.pintarInst(); } catch (r) {} },
opcaoPartir: function (r) {
var s = this._ctx(), t = a.BimInstPartir; if (!s || !t) return false;
s.op(t.opOpcao(r));
s.hint(r ? "Partir o tubo nas conexões: LIGADO — o tubo se parte onde entra uma conexão ou um ramal." : "Partir o tubo nas conexões: DESLIGADO — o tubo segue inteiro; use o botão para partir à mão.");
return true;
},
partirTubos: function () {
var r = this._ctx(), s = a.BimInstPartir; if (!r || !s || !r.edit || !r.edit.estado) return false;
var t = s.ops(r.edit.estado, r.famAval, { forcar: true });
if (!t.ok || !t.ops.length) { r.hint(t.erro || "Nenhum tubo passa por dentro de uma conexão ou ramal: nada a partir."); return false; }
r.op({ op: "lote", id: "partir-" + Date.now(), ops: s.marcar && r.edit.ops ? s.marcar(r.edit.ops, t.ops) : t.ops });
r.hint(t.n + (t.n === 1 ? " tubo partido" : " tubos partidos") + " em " + t.pedacos + " trechos, nas conexões. Ctrl+Z desfaz tudo de uma vez.");
r.marcar(); this.pintarProps();
return true;
},
mudarCfg: function (r, s) {
var t = this.cfg, u = b(); if (!t) return;
var v = String(r).replace(/^i:/, "");
if (v === "caminho") { this._caminhoElet = s === "parede" ? "parede" : "teto"; j("Caminho do eletroduto entre caixas: " + this._nomeCaminho().toLowerCase() + "."); this._eleRefazerPrevia(); try { if (a.BimBarraOpcoes && BimBarraOpcoes.pintarInst) BimBarraOpcoes.pintarInst(); } catch (B) {} return; }
if (v === "sistema" || v === "material" || v === "dn") this._dnTomada = null;
if (v === "partir") { this.opcaoPartir(s !== "nao"); return; }
var w = this._ctx(), x = t.ferramenta === "tubo" && !(w && w.edit && w.edit.p1);
if (v === "sistema" && s === "auto") { t.sisEsc = false; this.dica(); return; }
if (v === "dn" && s === "auto") { t.dnEsc = 0; this.dica(); return; }
if (v === "sistema" && x && u.SISTEMAS[s]) t.sisEsc = true;
if (v === "dn" && x) {
t.dnEsc = f(s, 0);
if (k(u.MATERIAIS[t.material] && u.MATERIAIS[t.material].dns).indexOf(t.dnEsc) < 0 && this.automatico()) { j("DN " + t.dnEsc + " escolhido: vale quando você clicar num tubo que tem esse DN."); return; }
}
if (v === "sistema") {
var y = u.SISTEMAS[s]; if (!y) return;
t.sistema = s;
if (t.ferramenta !== "peca") {
if (y.materiais.indexOf(t.material) < 0) { t.material = y.material; t.dn = u.MATERIAIS[t.material].dn; }
if (t.dnEsc && k(u.MATERIAIS[t.material].dns).indexOf(t.dnEsc) >= 0) t.dn = t.dnEsc; else t.dnEsc = 0;
t.cota = n[s]; t.aplicacao = ""; t.cotaAuto = !!y.gravidade && this._previaHidro();
t.inclinacao = this.inclinacaoDn(s, t.dn);
} else if (u.PECAS[t.peca].sistemas.indexOf(s) < 0) t.peca = Object.keys(u.PECAS).filter(function (B) { return u.PECAS[B].sistemas.indexOf(s) >= 0; })[0];
} else if (v === "material") {
var z = u.MATERIAIS[s]; if (!z) return;
t.material = s; if (z.dns.length && z.dns.indexOf(t.dn) < 0) t.dn = z.dn;
if (z.larg) { t.larg = z.larg; t.alt = z.alt; }
t.pn = z.pn || ""; t.classe = z.classe || ""; t.iso = z.iso || ""; t.bitola = z.bitola || "";
} else if (v === "famId" || v === "tipoId") { t[v] = String(s); if (v === "famId") t.tipoId = "";
} else if (v === "dn") { t.dn = f(s, t.dn); if (u.SISTEMAS[t.sistema].gravidade) t.inclinacao = Math.max(t.inclinacao, this.inclinacaoDn(t.sistema, t.dn)); }
else if (v === "peca") { t.peca = s; t.pecaDn = ""; }
else if (v === "sentido") { t.sentido = /^(desce|sobe)$/.test(s) ? s : "auto"; this._aplicarSentido(t, u.SISTEMAS[t.sistema]); }
else if (["cota", "inclinacao", "larg", "alt", "alturaPiso", "dh"].indexOf(v) >= 0) { var A = f(s, NaN); if (isFinite(A)) { t[v] = A; if (v === "cota") { t.cotaAuto = false; if (this.mudarAltura(A)) return; } } }
else if (["pn", "classe", "iso", "bitola", "aplicacao", "pecaDn", "pecaMat"].indexOf(v) >= 0) t[v] = String(s);
else if (v === "angulo") t.angulo = s === "livre" || s === "orto" ? s : "orto45";
this._planoCota();
this.dica();
},
NOMES_FAM: { "ra-tomada": "a tomada", "ra-luminaria": "a luminária", "ra-quadro-distribuicao": "o quadro de distribuição", "ele-quadro": "o quadro de distribuição",
"ra-bacia": "a bacia", "ra-lavatorio": "o lavatório", "ra-chuveiro": "o chuveiro", "ra-caixa-dagua": "a caixa d'água",
"hid-bacia-caixa-acoplada": "a bacia", "hid-lavatorio-suspenso": "o lavatório", "hid-chuveiro": "o chuveiro", "hid-caixa-dagua": "a caixa d'água" },
colocarFamilia: function (r, s) {
var t = c(), u = this._G; if (!t || !t.editarArmar) return false;
try { if (u && u._famSync) u._famSync(); } catch (y) {}
var v = this.NOMES_FAM[r] || r, w = "";
try {
var x = a.FamiliaUI && FamiliaUI.obter ? FamiliaUI.obter(r) : null;
if (x && s && x.tipos && x.tipos.length && !x.tipos.some(function (y) { return y.id === s; })) w = "Este modelo (" + s + ") não existe na família " + v + " deste projeto: nada foi colocado. Escolha outro na lista.";
} catch (y) { w = "Não consegui conferir o modelo escolhido (" + s + "): nada foi colocado. Tente de novo."; }
if (w) { j(w); try { if (a.UI && UI.toast) UI.toast(w, "aviso"); } catch (y) {} return false; }
t.editarArmar("familia", { famId: r, tipoId: s, inst: {} });
this._famInst = true;
j("Clique onde colocar " + (this.NOMES_FAM[r] || "a peça") + " (barra de espaço gira 90°). O ponto de ligação aparece como uma bolinha na cor do sistema.");
return true;
},
_previaHidro: function () {
var r = a.BimPrevia; if (!r || typeof r.hidro !== "function") return true;
try { return !!r.hidro(); } catch (s) { return true; }
},
_malhasReferencia: function (r, s) {
var t = [], u = this;
k(r && r.instalacoes && r.instalacoes.referencias).forEach(function (v) {
var w = k(v.pts); if (w.length < 2) return;
var x = [], y = [], z = 0.006, A = 0.20, B = 0.12;
function C(N, O) {
var P = O.x - N.x, Q = O.y - N.y, R = O.z - N.z, S = Math.sqrt(P * P + Q * Q + R * R); if (!(S > 1e-6)) return;
P /= S; Q /= S; R /= S;
var T = R, U = 0, V = -P, W = Math.sqrt(T * T + V * V); if (W < 1e-6) { T = 1; V = 0; W = 1; }
T /= W; V /= W;
var X = Q * V - R * U, Y = R * T - P * V, Z = P * U - Q * T;
var _ = x.length / 3, $ = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
[N, O].forEach(function (ca) { $.forEach(function (da) { x.push(ca.x + (T * da[0] + X * da[1]) * z, ca.y + (U * da[0] + Y * da[1]) * z, ca.z + (V * da[0] + Z * da[1]) * z); }); });
y.push(_, _ + 1, _ + 2, _, _ + 2, _ + 3, _ + 4, _ + 6, _ + 5, _ + 4, _ + 7, _ + 6);
for (var aa = 0; aa < 4; aa++) { var ba = (aa + 1) % 4; y.push(_ + aa, _ + ba, _ + 4 + ba, _ + aa, _ + 4 + ba, _ + 4 + aa); }
}
for (var D = 0; D + 1 < w.length; D++) {
var E = w[D], F = w[D + 1], G = Math.sqrt(Math.pow(F.x - E.x, 2) + Math.pow(F.y - E.y, 2) + Math.pow(F.z - E.z, 2)), H = 0;
while (H < G - 1e-6) { var I = Math.min(G, H + A), J = H / G, K = I / G; C({ x: E.x + (F.x - E.x) * J, y: E.y + (F.y - E.y) * J, z: E.z + (F.z - E.z) * J }, { x: E.x + (F.x - E.x) * K, y: E.y + (F.y - E.y) * K, z: E.z + (F.z - E.z) * K }); H = I + B; }
}
if (!x.length) return;
var L = new s.BufferGeometry(); L.setAttribute("position", new s.Float32BufferAttribute(x, 3)); L.setIndex(y);
if (!u._matRef) u._matRef = new s.MeshBasicMaterial({ color: new s.Color(b().COR_REFERENCIA), side: s.DoubleSide });
var M = new s.Mesh(L, u._matRef); M.userData.marcador = true; M.userData.refLinha = true; M.raycast = function () {};
t.push({ id: v.id, malhas: [M], marcador: true, refLinha: true });
});
return t;
},
_malhasMaster: function (r, s, t) {
var u = b(), v = this, w = []; if (!u || !t || !r || !r.instalacoes) return w;
this._nivelFeito = null; this._segsDe = {};
var x = u.rede(r, s), y = new t.Vector3(0, 1, 0);
var z = function (F) { var G = u.SISTEMAS[F].grupo; return G === "eletrica" || G === "bandeja" ? "eletrica" : (G === "ar" ? "climatizacao" : "hidraulica"); };
var A = function (F) { var G = u.SISTEMAS[F].grupo; return G === "eletrica" || G === "bandeja" ? "IFCCABLECARRIERSEGMENT" : (G === "ar" ? "IFCDUCTSEGMENT" : "IFCPIPESEGMENT"); };
var B = function (F) { var G = u.SISTEMAS[F].grupo; return G === "eletrica" || G === "bandeja" ? "IFCCABLECARRIERFITTING" : (G === "ar" ? "IFCDUCTFITTING" : "IFCPIPEFITTING"); };
x.trechos.forEach(function (F) {
var G = new t.Vector3(F.p1.x, F.p1.y, F.p1.z), H = new t.Vector3(F.p2.x, F.p2.y, F.p2.z), I = H.clone().sub(G), J = I.length(); if (!(J > 0)) return;
I.normalize();
var K = u.MATERIAIS[F.material], L;
if (K.secao === "retangular") {
L = new t.Mesh(new t.BoxGeometry(F.larg, F.alt, J), v._mat(t, u.SISTEMAS[F.sistema].cor));
var M = Math.abs(I.y) > 0.99 ? new t.Vector3(1, 0, 0) : new t.Vector3().crossVectors(y, I).normalize(), N = new t.Vector3().crossVectors(I, M);
L.quaternion.setFromRotationMatrix(new t.Matrix4().makeBasis(M, N, I));
} else {
var O = Math.max(F.dn / 2000, 0.008);
L = new t.Mesh(new t.CylinderGeometry(O, O, J, 14, 1, false), v._mat(t, u.SISTEMAS[F.sistema].cor));
L.quaternion.setFromUnitVectors(y, I);
}
L.position.copy(G).add(H).multiplyScalar(0.5);
var P = u.sinapiDe({ peca: "tubo", sistema: F.sistema, material: F.material, aplicacao: F.aplicacao, dn: F.material === "duto_chapa" ? "-" : F.dn, pn: F.pn, classe: F.classe, iso: F.iso, bitola: F.bitola, larg: F.larg, alt: F.alt });
w.push({ id: F.id, ifc: A(F.sistema), malhas: [L], disciplina: z(F.sistema), codigo: P.codigo || null,
nome: u.SISTEMAS[F.sistema].nome + " · " + (K.secao === "retangular" ? Math.round(F.larg * 100) + "×" + Math.round(F.alt * 100) + " cm" : "DN " + F.dn) + " · " + K.nome + " (" + F.id + ")",
qto: { comprimento: F.comprimento, contagem: 1 } });
});
x.conexoes.forEach(function (F) {
var G = Math.max((F.dn || 40) / 2000, 0.008) * 1.45;
var H = new t.Mesh(new t.SphereGeometry(G, 12, 8), v._mat(t, u.SISTEMAS[F.sistema].cor));
H.position.set(F.x, F.y, F.z);
w.push({ id: F.id, ifc: B(F.sistema), malhas: [H], disciplina: z(F.sistema), nome: F.nome + " DN " + F.dn + (F.dn2 ? " × " + F.dn2 : "") + " (conexão automática)", qto: { contagem: 1 }, derivada: true });
});
x.pecas.forEach(function (F) {
var G = u.PECAS[F.peca], H = G.sistemas[0] === "eletrica" ? u.COR_CAIXA_ELETRICA : u.SISTEMAS[F.sistema].cor, I;
if (G.forma === "caixa") { I = new t.Mesh(new t.BoxGeometry(G.w, G.hh, G.d), v._mat(t, H)); I.position.set(F.x, F.y, F.z); I.rotation.y = F.rotY || 0; }
else { I = new t.Mesh(new t.CylinderGeometry(G.r, G.r, G.h, 18), v._mat(t, H)); I.position.set(F.x, F.peca === "caixa_octogonal" ? F.y + G.h / 2 : F.y - G.h / 2, F.z); }
w.push({ id: F.id, ifc: G.ifc, malhas: [I], disciplina: G.sistemas[0] === "eletrica" ? "eletrica" : "hidraulica", nome: (F.peca === "caixa_inspecao" && u.itemPeca ? (u.itemPeca(F).nome || G.nome) : G.nome + (F.dn && F.dn !== "-" ? " " + F.dn.replace(/x/g, "×") : "")) + " (" + F.id + ")", qto: { contagem: 1 } });
});
x.conectores.forEach(function (F) {
var G = new t.Mesh(new t.SphereGeometry(0.025, 10, 6), v._mat(t, u.SISTEMAS[F.sistema].cor));
G.position.set(F.x, F.y, F.z); G.userData.marcador = true;
w.push({ id: F.famInst, malhas: [G], marcador: true });
});
try { this._malhasP12Master(x, s, t).forEach(function (F) { w.push(F); }); } catch (F) {}
var C = { IFCVALVE: "acessorio" };
var D = {}; ["trechos", "conexoes", "pecas", "acessorios"].forEach(function (F) { (x && x[F] || []).forEach(function (G) { if (G && G.id != null && G.sistema) D[String(G.id)] = G.sistema; }); });
var E = {}; ((x && x.pecas) || []).forEach(function (F) { if (F && F.id != null) E[String(F.id)] = String(F.peca || ""); });
w.forEach(function (F) { if (F.marcador) return; var G = C[F.ifc] || (/SEGMENT$/.test(F.ifc || "") ? "tubo" : (/FITTING$/.test(F.ifc || "") ? "conexao" : "peca")), H = D[String(F.id)] || null; F.malhas.forEach(function (I) { I.userData.instPapel = G; I.userData.instTr = String(F.id); if (H) I.userData.instSis = H; if (E[String(F.id)]) I.userData.instPeca = E[String(F.id)]; }); });
try { this._malhasReferencia(r, t).forEach(function (F) { w.push(F); }); } catch (F) {}
this._ultimaRede = x;
return w;
},
_cliqueMaster: function (r, s) {
var t = this.cfg, u = b(); if (!t || !r || !u) return;
if (!s) { r.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
var v = r.edit, w = v.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] }, x = v.base || 0;
if (t.ferramenta === "acessorio") { this.cliqueAcessorio(r, s); return; }
if (t.ferramenta === "peca") {
var y = u.PECAS[t.peca], z = y.sistemas[0] === "eletrica" ? x + f(t.alturaPiso, 0.30) : x;
if (t.peca === "caixa_octogonal") z = x + f(t.cota, 2.75);
var A = { op: "peca", id: this._proxId("k", v.ops), peca: t.peca, sistema: y.sistemas.indexOf(t.sistema) >= 0 ? t.sistema : y.sistemas[0],
x: h(s.x), y: h(z), z: h(s.z), rotY: 0 };
if (t.pecaDn) A.dn = t.pecaDn;
if (y.materiais) A.material = t.pecaMat;
if (y.sistemas[0] === "eletrica") A.alturaPiso = h(z - x);
r.op(A);
r.hint(y.nome + " colocada" + (y.sistemas[0] === "eletrica" && t.peca !== "caixa_octogonal" ? " a " + e(z - x, 2) + " m do piso" : "") + ". Clique para outra, ou Esc.");
r.marcar(); return;
}
var B = this.agarrar(w, r.famAval, s, t.sistema, null, null, v.p1 || null);
var C = u.SISTEMAS[t.sistema];
if (!v.p1) {
if (B && B.tipo === "aparelho" && B.dn > 0 && B.famInst != null && B.dn !== t.dn) {
var D = (w.familias || []).filter(function (U) { return String(U.id) === String(B.famInst); })[0], E = D && r.famAval ? r.famAval(D.famId, D.tipoId, D.inst) : null, F = u.MATERIAIS[t.material];
if (E && E.importada) {
if (F && (F.dns || []).indexOf(B.dn) >= 0) { t.dn = B.dn; this.pintarProps(); }
else r.hint("O conector pede DN " + B.dn + ", que " + (F ? F.nome : t.material) + " não tem na lista comercial: o tubo segue DN " + t.dn + " e a redução entra no nó.");
}
}
var G = B ? { x: B.x, y: B.y, z: B.z } : { x: h(s.x), y: h(x + f(t.cota, 0)), z: h(s.z) };
r.inicio(G);
r.hint((B ? "Ligado em " + this._rotAlvo(B) + ". " : "") + "Início a " + e(G.y - x, 2) + " m do nível. Clique o próximo ponto (Shift trava na horizontal/vertical; dá para digitar a distância).");
this.pintarProps();
return;
}
var H = { x: v.p1.x, y: v.p1.y, z: v.p1.z };
var I = B ? { x: h(B.x), z: h(B.z) } : { x: h(s.x), z: h(s.z) };
var J = Math.sqrt((I.x - H.x) * (I.x - H.x) + (I.z - H.z) * (I.z - H.z));
var K = C.gravidade ? H.y - f(t.inclinacao, 0) / 100 * J : H.y;
var L = [];
if (J > 0.005) L.push({ x: h(I.x), y: i(K), z: h(I.z) });
if (B && Math.abs(B.y - K) > u.TOL) L.push({ x: h(B.x), y: h(B.y), z: h(B.z) });
if (!L.length) { r.hint("Pontos muito próximos — clique um ponto distinto."); return; }
var M = H, N = [];
for (var O = 0; O < L.length; O++) {
var P = this._opTrecho(M, L[O], v.ops);
if (!u.normTrecho(P)) { r.hint("Trecho inválido (comprimento zero?)."); return; }
N.push(P); M = L[O];
}
var Q = this;
N.forEach(function (U, V) { if (V < N.length - 1) v.ops.push(U); });
r.op(N[N.length - 1]);
var R = L[L.length - 1];
var S = N.reduce(function (U, V) { var W = u.geometria(V.p1, V.p2); return U + W.comprimento; }, 0);
var T = N.length + (N.length > 1 ? " trechos" : " trecho") + " (" + e(S, 2) + " m)";
if (C.gravidade) T += ", cota de saída " + e(R.y - x, 3) + " m (desnível " + e(H.y - R.y, 3) + " m)";
if (B) { r.fim(); this._planoCota(); r.hint(T + " — ligado em " + Q._rotAlvo(B) + ". Clique o início do próximo, ou Esc."); }
else { r.inicio(R); r.hint(T + ". Continuando do fim — clique o próximo ponto, ou Esc."); }
this._ultimaSaida = R.y - x;
r.marcar();
this.pintarProps();
},
_malhasP12Master: function (r, s, t) {
var u = b(), v = [], w = this, x = "#E0262B";
(r.acessorios || []).forEach(function (z) {
var A = typeof s === "function" ? s(z.famId, z.variante, { DN: z.dn }) : null, B = u.SISTEMAS[z.sistema].cor, C = [];
var D = new t.Vector3(z.dir.x, z.dir.y, z.dir.z).normalize(), E = Math.abs(D.y) > 0.95 ? new t.Vector3(1, 0, 0) : new t.Vector3(0, 1, 0);
var F = E.clone().sub(D.clone().multiplyScalar(D.dot(E))).normalize(), G = new t.Vector3().crossVectors(D, F);
var H = new t.Matrix4().makeBasis(D, F, G).setPosition(z.centro.x, z.centro.y, z.centro.z);
((A && A.solidos) || []).forEach(function (K) {
var L;
if (K.forma === "caixa") { L = new t.Mesh(new t.BoxGeometry(K.dx, K.dy, K.dz), w._mat(t, B)); L.position.set(K.x, K.y + K.dy / 2, K.z); }
else if (K.forma === "cilindro") {
L = new t.Mesh(new t.CylinderGeometry(K.raio, K.raio, K.altura, 18), w._mat(t, B));
if (K.eixo === "x") { L.rotation.z = -Math.PI / 2; L.position.set(K.x + K.altura / 2, K.y, K.z); }
else if (K.eixo === "z") { L.rotation.x = Math.PI / 2; L.position.set(K.x, K.y, K.z + K.altura / 2); }
else L.position.set(K.x, K.y + K.altura / 2, K.z);
} else return;
L.updateMatrix(); L.applyMatrix4(H); C.push(L);
});
if (!C.length) {
var I = new t.Mesh(new t.CylinderGeometry(Math.max(z.dn / 1000, 0.015), Math.max(z.dn / 1000, 0.015), z.comprimento, 16), w._mat(t, B));
I.quaternion.setFromUnitVectors(new t.Vector3(0, 1, 0), D); I.position.set(z.centro.x, z.centro.y, z.centro.z); C.push(I);
}
var J = u.sinapiDe(u.itemAcessorio(z));
v.push({ id: z.id, ifc: "IFCVALVE", malhas: C, disciplina: "hidraulica", codigo: J.codigo || null, nome: z.nome + " · DN " + z.dn + " (" + z.id + ")", qto: { contagem: 1 } });
});
if (this._desc) {
var y = function (z, A) { var B = new t.Mesh(new t.SphereGeometry(0.06, 12, 8), w._mat(t, x)); B.position.set(z.x, z.y, z.z); B.userData.desconexao = true; v.push({ id: A, malhas: [B], marcador: true, desconexao: true }); };
r.pontasLivres.forEach(function (z) { y(z, z.trecho); });
r.conectoresLivres.forEach(function (z) { y(z, z.famInst); });
}
(this._marcasPressao || []).forEach(function (z) {
var A = w._geoCache && w._geoCache.THREE === t ? w._geoCache : null, B = A ? A.m.get("esfera-pressao") : null;
if (!B) { var C = new t.SphereGeometry(0.08, 16, 10); C.userData.instGeoCache = true; B = { g: C, ger: A ? A.ger : 0 }; if (A) A.m.set("esfera-pressao", B); }
else B.ger = A.ger;
var D = new t.Mesh(B.g, w._mat(t, z.cor));
D.position.set(z.x, z.y + 0.15, z.z); D.userData.semIfc = true; D.userData.marcador = true; D.userData.pressao = z.cor;
v.push({ id: "pressao-" + z.id, malhas: [D], marcador: true, nome: "Pressão: " + z.id + " — " + (z.texto || "") });
});
return v;
},
_mats: {},
_caixaFam: function (r, s, t) {
var u = typeof window !== "undefined" ? window : null;
var v = u && u.BimFamMalhas, w = { caixa_4x2: "ele-caixa-4x2", caixa_4x4: "ele-caixa-4x4", caixa_octogonal: "ele-caixa-octogonal" }[r.peca], x = w && b().PECAS[r.peca];
if (!v || !u.EleFamilias || typeof s !== "function" || !x) return null;
try {
var y = s(w, r.material === "metalica" ? "metal" : "pvc", { Altura_montagem: 0 }), z = r.rotY || 0, A = x.forma === "caixa" ? x.d / 2 : 0;
if (!(y && y.solidos && y.solidos.length)) return null;
var B = v(y, { x: r.x + Math.sin(z) * A, y: r.y, z: r.z + Math.cos(z) * A, rotY: z, inst: {} }, null);
return B;
} catch (C) { return null; }
},
_bocaCaixa: function (r, s, t, u, v, w) {
if (!s || !(s.x1 > s.x0) || !(s.y1 > s.y0)) return [];
var x = r.material === "metalica", y = this._mat(w, x ? "#aeb4ba" : "#e0a800"), z = this._mat(w, x ? "#5d646b" : "#8a6a0c");
var A = Math.cos(v), B = Math.sin(v), C = 0.006, D = s.x1 - s.x0, E = s.y1 - s.y0, F = (s.x0 + s.x1) / 2, G = (s.y0 + s.y1) / 2;
function H(I, J, K, L, M, N, O) {
var P = new w.Mesh(new w.BoxGeometry(L, M, N), O); P.position.set(t + I * A + K * B, r.y + J, u - I * B + K * A); P.rotation.y = v;
P.userData.semIfc = true; P.userData.bocaCaixa = true; return P;
}
return [H(F, G, 0.0006, D - C, E - C, 0.0004, z),
H(F, s.y1 - C / 2, 0.0015, D, C, 0.003, y), H(F, s.y0 + C / 2, 0.0015, D, C, 0.003, y),
H(s.x0 + C / 2, G, 0.0015, C, E - 2 * C, 0.003, y), H(s.x1 - C / 2, G, 0.0015, C, E - 2 * C, 0.003, y),
H(F, s.y1 - C - 0.004, 0.0012, 0.014, 0.008, 0.0016, y), H(F, s.y0 + C + 0.004, 0.0012, 0.014, 0.008, 0.0016, y)];
},
_mat: function (r, s) {
if (this._mats[s]) return this._mats[s];
var t = new r.Color(s);
this._mats[s] = new r.MeshStandardMaterial({ color: t, emissive: t.clone().multiplyScalar(0.2), metalness: 0.1, roughness: 0.6, side: r.DoubleSide });
return this._mats[s];
},
modoCor: "material",
_matAp: function (r, s, t) {
var u = "ap|" + s.chave + "|" + (t || "");
if (this._mats[u]) return this._mats[u];
var v = new r.Color(t || s.cor), w = { color: v, roughness: s.rug, metalness: s.met, side: r.DoubleSide };
if (s.emissivo) w.emissive = v.clone().multiplyScalar(s.emissivo);
var x = r.MeshPhysicalMaterial && s.verniz ? new r.MeshPhysicalMaterial(w) : new r.MeshStandardMaterial(w);
if (s.verniz && x.isMeshPhysicalMaterial) { x.clearcoat = s.verniz; x.clearcoatRoughness = 0.42; }
if (s.env != null) x.envMapIntensity = s.env;
if (s.acabamento && !t && a.HidAcabamento) a.HidAcabamento.aplicar(x, s.acabamento);
x.name = "inst:" + s.chave + (t ? ":" + t : "");
this._mats[u] = x;
return x;
},
_matPeca: function (r, s, t, u, v, w) {
var x = a.HidGeo, y = b(); if (!x) return this._mat(r, v || y.SISTEMAS[t].cor);
var z = x.aparencia(s, t, u), A = !u || u === "corpo" || u === "azul" || u === "corpoCreme";
var B = A ? (v || (this.modoCor === "sistema" && !w && y.SISTEMAS[t] ? y.SISTEMAS[t].cor : null)) : null;
return this._matAp(r, z, B);
},
_matProduto: function (r, s, t) {
var u = "prod|" + String(s || "").toLowerCase(); if (this._mats[u]) return this._mats[u];
var v = s && a.HidAcabamento ? a.HidAcabamento.material(r, s) : null;
return v ? (this._mats[u] = v) : this._mat(r, t);
},
_matRegistro: function (r, s, t, u) { return this._matPeca(r, s, t, u, null, true); },
alternarModoCor: function (r) {
this.modoCor = r === "sistema" ? "sistema" : "material";
var s = c(), t = null;
try { t = s && s.instNivelRefazer && this._previaHidro() ? s.instNivelRefazer() : null; } catch (u) { t = null; }
if (t && t.ok) this._corNasPlantas(); else try { if (s && s.editarReconstruir) s.editarReconstruir(); } catch (u) {}
j(this.modoCor === "sistema" ? "Cores por sistema do padrão de apresentação (água fria azul, esgoto verde…): modo de vista." : "Cores do material (como a peça é na obra).");
return this.modoCor;
},
_corNasPlantas: function () {
var r = a.Bim2D, s = r && r._cache; if (!s) return;
Object.keys(s).forEach(function (t) {
var u = s[t], v = u && u.dados; if (!v || !(v.instImagens && v.instImagens.length)) return;
try { if (u.el && r.visivel && r.visivel(t)) r.atualizar(t); else if (r.sujar) r.sujar(t); else u.sujo = true; } catch (w) {}
});
},
_matLinha: function (r, s) {
var t = "linha|" + s; if (this._mats[t]) return this._mats[t];
var u = new r.Color(s);
var v = new r.MeshStandardMaterial({ color: u, emissive: u.clone().multiplyScalar(0.55), roughness: 1, metalness: 0, side: r.DoubleSide });
v.name = "inst-linha:" + s;
this._mats[t] = v; return v;
},
_linhaMalhas: function (r, s, t) {
var u = a.BimInstNivel, v = (this._segsDe || {})[s] || [], w = this, x = {}, y = [], z = [];
if (!u || !v.length) return z;
v.forEach(function (A) { if (!x[A.k]) { x[A.k] = []; y.push(A.k); } x[A.k].push(A); });
y.forEach(function (A) {
var B = u.estiloSeg(x[A][0]), C = u.malhaLinhas(x[A], u.raioPena(B.mm, u.ESCALA_PADRAO));
if (!C.idx.length) return;
var D = w._malhaG(r, C, w._matLinha(r, (x[A][0].papel === "tubo" && t) || B.cor));
D.userData.instUnif = true; z.push(D);
});
return z;
},
_geoGeracao: function (r) {
var s = this._geoCache;
if (!s || s.THREE !== r) { if (s) s.m.forEach(function (u) { try { u.g.dispose(); } catch (v) {} }); s = this._geoCache = { THREE: r, m: new Map(), ger: 0, reusos: 0, novas: 0 }; }
s.ger++;
var t = s.ger - 2;
s.m.forEach(function (u, v) { if (u.ger < t) { try { u.g.dispose(); } catch (w) {} s.m.delete(v); } });
return s;
},
_chaveMalha: function (r, s) {
var t = -2128831035, u = -1640531527, v, w, x, y = r.pos, z = y.length, A = s ? s[0] : 0, B = s ? s[1] : 0, C = s ? s[2] : 0;
for (v = 0; v < z; v += 3) {
x = (y[v] - A) * 100000; w = (x >= 0 ? x + 0.5 : x - 0.5) | 0; t = Math.imul(t ^ w, 16777619); u = Math.imul(u + w, -2048144789) ^ (u >>> 13);
x = (y[v + 1] - B) * 100000; w = (x >= 0 ? x + 0.5 : x - 0.5) | 0; t = Math.imul(t ^ w, 16777619); u = Math.imul(u + w, -2048144789) ^ (u >>> 13);
x = (y[v + 2] - C) * 100000; w = (x >= 0 ? x + 0.5 : x - 0.5) | 0; t = Math.imul(t ^ w, 16777619); u = Math.imul(u + w, -2048144789) ^ (u >>> 13);
}
y = r.nrm; z = y.length;
for (v = 0; v < z; v++) { x = y[v] * 1000; w = (x >= 0 ? x + 0.5 : x - 0.5) | 0; t = Math.imul(t ^ w, 16777619); u = Math.imul(u + w, -2048144789) ^ (u >>> 13); }
y = r.idx; z = y.length;
for (v = 0; v < z; v++) { w = y[v] | 0; t = Math.imul(t ^ w, 16777619); u = Math.imul(u + w, -2048144789) ^ (u >>> 13); }
return r.pos.length + (r.esc ? "e" : ":") + r.idx.length + ":" + (t >>> 0).toString(36) + ":" + (u >>> 0).toString(36);
},
_malhaDecal: function (r, s) { var t = a.HidGeoRealAgua; return t && t.malhaDecal ? t.malhaDecal(r, s) : null; },
_malhaG: function (r, s, t) {
var u = this._geoCache && this._geoCache.THREE === r ? this._geoCache : null, v = null;
var w = s.pos.length / 3, x = [Infinity, Infinity, Infinity], y = [-Infinity, -Infinity, -Infinity], z, A;
for (z = 0; z < w; z++) for (A = 0; A < 3; A++) { var B = s.pos[z * 3 + A]; if (B < x[A]) x[A] = B; if (B > y[A]) y[A] = B; }
var C = [(x[0] + y[0]) / 2, (x[1] + y[1]) / 2, (x[2] + y[2]) / 2];
if (u && s.pos && s.nrm && s.idx) {
v = this._chaveMalha(s, C);
var D = u.m.get(v);
if (D) {
D.ger = u.ger; u.reusos++;
var E = new r.Mesh(D.g, t); E.position.set(C[0], C[1], C[2]);
if (t && (t.metalness > 0.5 || t.map || t.userData.hidAcabamento)) E.userData.instPorMat = true;
return E;
}
}
var F = new Float32Array(w * 3);
for (z = 0; z < w; z++) for (A = 0; A < 3; A++) F[z * 3 + A] = s.pos[z * 3 + A] - C[A];
var G = new r.BufferGeometry();
G.setAttribute("position", new r.BufferAttribute(F, 3));
G.setAttribute("normal", new r.BufferAttribute(new Float32Array(s.nrm), 3));
if (s.uv && s.uv.length === w * 2) G.setAttribute("uv", new r.BufferAttribute(new Float32Array(s.uv), 2));
if (s.esc && s.esc.length === w) G.setAttribute("hidEsc", new r.BufferAttribute(new Float32Array(s.esc), 1));
G.setIndex(s.idx);
G.computeBoundingBox(); G.computeBoundingSphere();
if (v) { G.userData.instGeoCache = true; u.m.set(v, { g: G, c: C, ger: u.ger }); u.novas++; }
var H = new r.Mesh(G, t); H.position.set(C[0], C[1], C[2]);
if (t && (t.metalness > 0.5 || t.map || t.userData.hidAcabamento)) H.userData.instPorMat = true;
return H;
},
_matMarca: function (r, s) {
var t = a.HidGeoReal, u = "marca|" + s.texto + "|" + s.cor + "|" + Math.round((s.aspecto || 4) * 10) + (s.impressa ? "|i" : "");
if (this._mats[u]) return this._mats[u];
var v = t && t.canvasMarca ? t.canvasMarca(s.texto, s.cor, s.aspecto || 4, s.impressa) : null; if (!v) return null;
var w = new r.CanvasTexture(v); w.anisotropy = 4; if (r.sRGBEncoding) w.encoding = r.sRGBEncoding;
var x = new r.MeshStandardMaterial({ map: w, transparent: true, alphaTest: 0.04, depthWrite: false, roughness: 0.42, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
x.envMapIntensity = 0.5; x.name = "inst:marca";
this._mats[u] = x; return x;
},
malhas: function (r, s, t) {
try { if (a.HidKitUI && a.HidKitUI.aoReconstruir) a.HidKitUI.aoReconstruir(r, s); } catch (Y) {}
try { if (a.HidPontasUI) a.HidPontasUI.aoReconstruir(); } catch (Y) {}
try { if (a.HidPiscinaUI && a.HidPiscinaUI.aoReconstruir) a.HidPiscinaUI.aoReconstruir(r, s); } catch (Y) {}
if (!this._previaHidro()) return this._malhasMaster(r, s, t);
var u = b(), v = this, w = []; if (!u || !t || !r || !r.instalacoes) return w;
try { this._geoGeracao(t); } catch (Y) { this._geoCache = null; }
var x = a.BIM, y = (u.redeDesenho && x && x.familiaVersao) ? u.redeDesenho(r, s, x.familiaVersao()) : u.rede(r, s), z = new t.Vector3(0, 1, 0), A = a.HidGeo;
var B = function (Y) { var Z = u.SISTEMAS[Y].grupo; return Z === "eletrica" || Z === "bandeja" ? "eletrica" : (Z === "ar" ? "climatizacao" : "hidraulica"); };
var C = function (Y) { var Z = u.SISTEMAS[Y].grupo; return Z === "eletrica" || Z === "bandeja" ? "IFCCABLECARRIERSEGMENT" : (Z === "ar" ? "IFCDUCTSEGMENT" : "IFCPIPESEGMENT"); };
var D = function (Y) { var Z = u.SISTEMAS[Y].grupo; return Z === "eletrica" || Z === "bandeja" ? "IFCCABLECARRIERFITTING" : (Z === "ar" ? "IFCDUCTFITTING" : "IFCPIPEFITTING"); };
var E = a.BimInstNivel, F = E && this.nivelCena ? E.norm(this.nivelCena(), "alto") : "alto";
var G = E && F !== "alto" ? E.unifilar(y, F, { escala: E.ESCALA_PADRAO }) : null, H = {};
if (G) G.segs.forEach(function (Y) { (H[Y.id] = H[Y.id] || []).push(Y); });
this._nivelFeito = F; this._segsDe = H;
this._lod = F === "medio" ? "longe" : "perto";
var I = F !== "alto" ? "longe" : "perto";
var J = this._lod, K = {}, L = {}, M = {}, N = {}, O = {};
this.semPecaCx = [];
var P = F === "baixo";
var Q = function (Y, Z) { (Y || []).forEach(function (_) { _.userData.instPapel = Z; _.userData.instNivel = F; }); return Y; };
y.trechos.forEach(function (Y) { K[Y.id] = Y; });
if (A && !P) {
var R = {}, S = [];
y.conexoes.forEach(function (Y) { var Z = Y.x + "," + Y.y + "," + Y.z + "|" + Y.sistema; if (!R[Z]) { R[Z] = []; S.push(Z); } R[Z].push(Y); });
S.forEach(function (Y) {
var Z = R[Y], _ = u.MATERIAIS[Z[0].material] || {}, $ = null;
if (_.secao) return;
try { $ = A.no(Z, K, { lod: J, tol: u.TOL, marcacao: J === "perto" }); } catch (aa) { $ = null; }
if (!$) return;
$.pecas.forEach(function (aa) { M[aa.id] = aa; });
Object.keys($.recuos).forEach(function (aa) { L[aa] = Math.max(L[aa] || 0, $.recuos[aa]); });
Object.keys($.bolsas || {}).forEach(function (aa) { N[aa] = $.bolsas[aa]; });
Object.keys($.deslocs || {}).forEach(function (aa) { O[aa] = $.deslocs[aa]; });
});
}
var T = {};
if (A && !P) y.pecas.forEach(function (Y) {
var Z = u.PECAS[Y.peca]; if (!Z || Z.sistemas[0] === "eletrica" || !/^(ralo_|caixa_sifonada|caixa_inspecao|terminal_ventilacao)/.test(Y.peca)) return;
var _ = y.ligacoes.filter(function (aa) { return aa.tipo === "peca" && aa.alvo === Y.id; }).map(function (aa) {
var ba = K[aa.trecho]; if (!ba) return null;
var ca = Math.hypot(ba.p1.x - aa.x, ba.p1.y - aa.y, ba.p1.z - aa.z), da = Math.hypot(ba.p2.x - aa.x, ba.p2.y - aa.y, ba.p2.z - aa.z), ea = ca <= da ? 0 : 1;
var fa = ea ? ba.p2 : ba.p1, ga = ea ? ba.p1 : ba.p2;
return { trecho: ba.id, lado: ea, dn: ba.dn, ponto: fa, dir: [ga.x - fa.x, ga.y - fa.y, ga.z - fa.z], saida: ga.y < fa.y - 1e-4 && Math.abs(ga.y - fa.y) < Math.hypot(ga.x - fa.x, ga.z - fa.z) };
}).filter(Boolean);
var $ = null; try { $ = Y.peca === "caixa_inspecao" ? (a.HidCI ? a.HidCI.geo(Y, _, { lod: J }) : null) : Y.peca === "terminal_ventilacao" ? (a.HidVentGeo ? a.HidVentGeo.terminal(Y, { lod: J }) : null) : A.peca(Y, _, { lod: J }); } catch (aa) { $ = null; }
if (!$) return;
T[Y.id] = $;
$.portas.forEach(function (aa) {
var ba = K[aa.trecho]; if (!ba) return;
var ca = aa.lado ? ba.p2 : ba.p1, da = aa.lado ? ba.p1 : ba.p2, ea = [da.x - ca.x, da.y - ca.y, da.z - ca.z], fa = Math.hypot(ea[0], ea[1], ea[2]); if (!(fa > 0)) return;
ea = [ea[0] / fa, ea[1] / fa, ea[2] / fa];
var ga = null;
if (aa.raio != null) {
var ha = ca.x - aa.centro[0], ia = ca.z - aa.centro[2], ja = ea[0] * ea[0] + ea[2] * ea[2], ka = ha * ea[0] + ia * ea[2], la = ha * ha + ia * ia - aa.raio * aa.raio;
if (ja > 1e-9 && ka * ka - ja * la >= 0) ga = (-ka + Math.sqrt(ka * ka - ja * la)) / ja;
} else if (aa.recuoAbs && Math.abs(ea[1]) > 1e-6) ga = (aa.recuoAbs[1] - ca.y) / ea[1];
if (ga != null && ga > 0 && ga < fa - 0.01) { var ma = aa.trecho + ":" + aa.lado; L[ma] = Math.max(L[ma] || 0, ga); }
});
});
var U = [];
if (A && !P) y.ligacoes.forEach(function (Y) {
var Z = Y.pontoAgua; if (Y.tipo !== "aparelho" || !Z || Z.material !== "pvc_soldavel") return;
var _ = K[Y.trecho]; if (!_ || _.material !== "pvc_soldavel" || !/^agua_/.test(_.sistema)) return;
var $ = Math.hypot(_.p1.x - Y.x, _.p1.y - Y.y, _.p1.z - Y.z), aa = Math.hypot(_.p2.x - Y.x, _.p2.y - Y.y, _.p2.z - Y.z), ba = $ <= aa ? 0 : 1;
var ca = ba ? _.p2 : _.p1, da = ba ? _.p1 : _.p2, ea = [da.x - ca.x, da.y - ca.y, da.z - ca.z], fa = Math.hypot(ea[0], ea[1], ea[2]); if (!(fa > 0.05)) return;
ea = [ea[0] / fa, ea[1] / fa, ea[2] / fa];
var ga = A.cotasConexao("pvc_soldavel", "luva", _.dn), ha = (((a.HidGeoDados || {}).conexoes || {}).pvc_soldavel || {})[Z.tipo] || {}, ia = Z.chave && ha[Z.chave] ? Z.chave : null;
var ja = _.id + ":" + ba;
var ka = a.HidGeoRealAgua && a.HidGeoRealAgua.pontoAgua ? a.HidGeoRealAgua.pontoAgua(Z.tipo, _.dn) : null;
if (Z.tipo === "adaptador" || Z.tipo === "luva_bucha") {
var la = ka && ka.L ? ka.L : ia ? ha[ia].L : (Z.tipo === "luva_bucha" ? ga.pb * 2 + 6 : A.PROP.z90(ga.de, ga.pb) * 2), ma = [ca.x + ea[0] * la / 1000, ca.y + ea[1] * la / 1000, ca.z + ea[2] * la / 1000], na = null;
try { na = A.pecaSimples(Z.tipo, "pvc_soldavel", _.dn, ma, [-ea[0], -ea[1], -ea[2]], { lod: J, marcacao: J === "perto" }); } catch (ua) { na = null; }
if (!na) return;
L[ja] = Math.max(L[ja] || 0, (la - (ka && ka.pb ? ka.pb : ga.pb)) / 1000);
U.push({ id: "pa:" + Y.alvo, g: na, sistema: _.sistema, rot: (Z.tipo === "luva_bucha" ? "Luva soldável com bucha de latão " : "Adaptador soldável curto ") + (ia ? ia.replace("x", " × ") + "\"" : "DN " + _.dn + " (cota a conferir)") });
return;
}
var oa = Z.saida ? [Z.saida[0], Z.saida[1], Z.saida[2]] : null; if (!oa) return;
var pa = oa[0] * ea[0] + oa[1] * ea[1] + oa[2] * ea[2]; oa = [oa[0] - ea[0] * pa, oa[1] - ea[1] * pa, oa[2] - ea[2] * pa];
var qa = Math.hypot(oa[0], oa[1], oa[2]); if (!(qa > 1e-3)) return; oa = [oa[0] / qa, oa[1] / qa, oa[2] / qa];
var ra = ka && ka.z ? ka.z : ia ? ha[ia].z : A.PROP.z90(ga.de, ga.pb), sa = [ca.x + ea[0] * ra / 1000, ca.y + ea[1] * ra / 1000, ca.z + ea[2] * ra / 1000];
var ta = null; try { ta = A.pecaSimples("joelho_bucha", "pvc_soldavel", _.dn, sa, [-ea[0], -ea[1], -ea[2]], { saida: oa, lod: J, marcacao: J === "perto" }); } catch (ua) { ta = null; }
if (!ta) return;
L[ja] = Math.max(L[ja] || 0, (ra - (ka && ka.pb ? ka.pb : ga.pb)) / 1000);
U.push({ id: "pa:" + Y.alvo, g: ta, sistema: _.sistema, rot: ia ? "Joelho 90° soldável com bucha de latão " + ia.replace("x", " × ") + "\"" : "Joelho 90° soldável com bucha de latão DN " + _.dn + " (cota a conferir)" });
});
if (A && !P) (y.juntas || []).forEach(function (Y) {
if (!Y || Y.junta !== "direta") return; var Z = K[Y.trecho]; if (!Z) return;
var _ = Math.hypot(Z.p2.x - Z.p1.x, Z.p2.y - Z.p1.y, Z.p2.z - Z.p1.z), $ = Y.trecho + ":" + Y.lado, aa = Y.trecho + ":" + (Y.lado ? 0 : 1);
L[$] = Math.max(L[$] || 0, _ - (L[aa] || 0));
});
var V = {};
y.pontasLivres.forEach(function (Y) { var Z = K[Y.trecho]; if (!Z) return; V[Y.trecho + ":" + (Math.hypot(Z.p1.x - Y.x, Z.p1.y - Y.y, Z.p1.z - Y.z) < 0.03 ? 0 : 1)] = true; });
var W = null; if (v.modoCor === "sistema" && a.HidCores) { try { W = a.HidCores.mapa(y, r); } catch (Y) { W = null; } }
y.trechos.forEach(function (Y) {
var Z = new t.Vector3(Y.p1.x, Y.p1.y, Y.p1.z), _ = new t.Vector3(Y.p2.x, Y.p2.y, Y.p2.z), $ = _.clone().sub(Z), aa = $.length(); if (!(aa > 0)) return;
$.normalize();
var ba = u.MATERIAIS[Y.material], ca, da = (v._corVerif && v._corVerif[Y.id]) || (W && W[Y.id]) || null, ea = [];
var fa = G ? E.representacao({ classe: ba.secao === "retangular" ? "duto" : "tubo" }, F) : null;
if (fa && fa.modo === "linha") {
var ga = v._linhaMalhas(t, Y.id, da);
ca = ga[0] || null; ea = ga.slice(1);
} else if (ba.secao === "retangular") {
ca = new t.Mesh(new t.BoxGeometry(Y.larg, Y.alt, aa), A ? v._matPeca(t, Y.material, Y.sistema, "corpo", da) : v._mat(t, u.SISTEMAS[Y.sistema].cor));
var ha = Math.abs($.y) > 0.99 ? new t.Vector3(1, 0, 0) : new t.Vector3().crossVectors(z, $).normalize(), ia = new t.Vector3().crossVectors($, ha);
ca.quaternion.setFromRotationMatrix(new t.Matrix4().makeBasis(ha, ia, $));
ca.position.copy(Z).add(_).multiplyScalar(0.5);
} else if (A) {
var ja = A.tubo(Y, { recuo1: L[Y.id + ":0"] || 0, recuo2: L[Y.id + ":1"] || 0, livre1: !!V[Y.id + ":0"], livre2: !!V[Y.id + ":1"], bolsaAtras1: N[Y.id + ":0"], bolsaAtras2: N[Y.id + ":1"], desloc1: O[Y.id + ":0"], desloc2: O[Y.id + ":1"], lod: /^elet_/.test(String(Y.material || "")) ? I : J, marcacao: J === "perto" });
ca = v._malhaG(t, ja.partes[0].malha, v._matPeca(t, Y.material, Y.sistema, "corpo", da));
ja.partes.slice(1).forEach(function (ma) {
if (ma.decal) { var na = v.modoCor === "sistema" || da ? null : v._malhaDecal(t, ma); if (na) ea.push(na); return; }
if (ma.papel === "marca") { var oa = v.modoCor === "sistema" || da ? null : v._matMarca(t, ma); if (oa) { var pa = v._malhaG(t, ma.malha, oa); pa.userData.semIfc = true; ea.push(pa); } return; }
ea.push(v._malhaG(t, ma.malha, v._matPeca(t, Y.material, Y.sistema, ma.papel, null)));
});
} else {
var ka = Math.max(Y.dn / 2000, 0.008);
ca = new t.Mesh(new t.CylinderGeometry(ka, ka, aa, 14, 1, false), v._mat(t, da || u.SISTEMAS[Y.sistema].cor));
ca.quaternion.setFromUnitVectors(z, $);
ca.position.copy(Z).add(_).multiplyScalar(0.5);
}
var la = u.sinapiDe({ peca: "tubo", sistema: Y.sistema, material: Y.material, aplicacao: Y.aplicacao, dn: Y.material === "duto_chapa" ? "-" : Y.dn, pn: Y.pn, classe: Y.classe, iso: Y.iso, bitola: Y.bitola, larg: Y.larg, alt: Y.alt });
w.push({ id: Y.id, ifc: C(Y.sistema), malhas: Q((ca ? [ca] : []).concat(ea), "tubo"), disciplina: B(Y.sistema), codigo: la.codigo || null,
nome: u.SISTEMAS[Y.sistema].nome + " · " + (ba.secao === "retangular" ? Math.round(Y.larg * 100) + "×" + Math.round(Y.alt * 100) + " cm" : "DN " + Y.dn) + " · " + ba.nome + " (" + Y.id + ")",
qto: { comprimento: Y.comprimento, contagem: 1 } });
});
y.conexoes.forEach(function (Y) {
var Z = M[Y.id], _;
if (P) _ = v._linhaMalhas(t, Y.id, null);
else if (Z) _ = Z.partes.map(function (ea) {
if (ea.decal) return v.modoCor === "sistema" ? null : v._malhaDecal(t, ea);
if (ea.papel === "marca") { var fa = v.modoCor === "sistema" ? null : v._matMarca(t, ea); if (!fa) return null; var ga = v._malhaG(t, ea.malha, fa); ga.userData.semIfc = true; return ga; }
return v._malhaG(t, ea.malha, v._matPeca(t, Y.material, Y.sistema, ea.papel, null, /^agua/.test(String(Y.sistema))));
}).filter(Boolean);
else if (A && A.JUNTA && A.JUNTA[Y.material] && !(u.MATERIAIS[Y.material] || {}).secao) {
var $ = Math.max((Y.dn || 40) / 2000, 0.012) * 1.25, aa = new t.Mesh(new t.CylinderGeometry($, $, $ * 3, 16, 1, true), v._mat(t, 0xe03131));
aa.position.set(Y.x, Y.y, Y.z); _ = [aa]; (v.semPecaCx = v.semPecaCx || []).push({ id: Y.id, nome: Y.nome, dn: Y.dn });
}
else {
var ba = (Y.ramos || []).map(function (ea) { return K[ea]; }).filter(Boolean)[0], ca = ba && ba.larg ? Math.max(ba.larg, ba.alt) * 1.08 : Math.max((Y.dn || 40) / 1000, 0.016) * 1.3;
var da = new t.Mesh(new t.BoxGeometry(ca, ba && ba.alt ? ba.alt * 1.08 : ca, ca), A ? v._matPeca(t, Y.material, Y.sistema, "corpo", null, /^agua/.test(String(Y.sistema))) : v._mat(t, u.SISTEMAS[Y.sistema].cor));
da.position.set(Y.x, Y.y, Y.z); _ = [da];
}
w.push({ id: Y.id, ifc: D(Y.sistema), malhas: Q(_, "conexao"), disciplina: B(Y.sistema), nome: Y.nome + " DN " + Y.dn + (Y.dn2 ? " × " + Y.dn2 : "") + (Y.forcada ? " (conexão escolhida" : " (conexão automática") + (!Z && !P && A && A.JUNTA && A.JUNTA[Y.material] && !(u.MATERIAIS[Y.material] || {}).secao ? "; CONEXÃO SEM PEÇA DE CATÁLOGO NESTE NÓ — reveja o traçado" : "") + (Z && Z.aConferir ? "; forma com cota a conferir" : "") + ")", qto: { contagem: 1 }, derivada: true });
});
y.pecas.forEach(function (Y) {
var Z = u.PECAS[Y.peca], _ = Z.sistemas[0] === "eletrica" ? u.COR_CAIXA_ELETRICA : u.SISTEMAS[Y.sistema].cor, $, aa = T[Y.id];
if (P) $ = v._linhaMalhas(t, Y.id, null);
else if (aa) {
var ba = aa.tipoCaixa === "alvenaria" ? "alvenaria" : (aa.tipoCaixa === "premoldado" ? "concreto" : "pvc_esgoto");
if (aa.tipoCaixa === "tigre" || aa.tipoCaixa === "pvc300" && aa.partes[0] && aa.partes[0].cor != null) $ = aa.partes.map(function (ea) { var fa = v._malhaG(t, ea.malha, v._matProduto(t, ea.mat, ea.cor != null ? ea.cor : ea.papel === "grelha" ? 0x2b2d30 : 0x5a687a)); fa.userData.corProduto = true; return fa; });
else $ = aa.partes.map(function (ea) { var fa = v._malhaG(t, ea.malha, v._matPeca(t, ba, Y.sistema, ea.papel === "puxador" ? "ferro" : (ea.papel === "grelha" || ea.papel === "ferro" || ea.papel === "tampaConcreto" || ea.papel === "tijolo" ? ea.papel : "corpo"), null, true)); if (/^(tijolo|tampaConcreto|ferro|puxador)$/.test(ea.papel)) fa.userData.corProduto = true; if (ea.semArestas) fa.userData.semArestas = 1; return fa; });
}
else if (Z.sistemas[0] === "eletrica" && ($ = v._caixaFam(Y, s, t))) { }
else {
var ca;
if (Z.forma === "caixa") { ca = new t.Mesh(new t.BoxGeometry(Z.w, Z.hh, Z.d), v._mat(t, _)); ca.position.set(Y.x, Y.y, Y.z); ca.rotation.y = Y.rotY || 0; }
else { var da = Z.profVariavel && Y.prof ? Y.prof : Z.h; ca = new t.Mesh(new t.CylinderGeometry(Z.r, Z.r, da, 18), v._mat(t, _)); ca.position.set(Y.x, Y.peca === "caixa_octogonal" ? Y.y + da / 2 : Y.y - da / 2, Y.z); }
$ = [ca];
}
w.push({ id: Y.id, ifc: Z.ifc, malhas: Q($, "peca"), disciplina: Z.sistemas[0] === "eletrica" ? "eletrica" : "hidraulica", nome: Z.nome + (Y.dn && Y.dn !== "-" ? " " + Y.dn.replace(/x/g, "×") : "") + " (" + Y.id + ")", qto: { contagem: 1 } });
if (aa && aa.extras && !P) aa.extras.forEach(function (ea) { w.push({ id: Y.id + "-" + ea.suf, ifc: "IFCPIPEFITTING", malhas: Q([v._malhaG(t, ea.malha, ea.cor != null ? v._matProduto(t, ea.mat, ea.cor) : v._matPeca(t, "pvc_esgoto", Y.sistema, "corpo", null, true))], "peca"), disciplina: "hidraulica", nome: ea.nome, qto: { contagem: 1, comprimento: ea.comprimento_mm / 1000 }, derivada: true }); });
});
U.forEach(function (Y) {
w.push({ id: Y.id, ifc: "IFCPIPEFITTING", malhas: Q(Y.g.partes.map(function (Z) { return Z.decal ? v._malhaDecal(t, Z) : v._malhaG(t, Z.malha, v._matPeca(t, "pvc_soldavel", Y.sistema, Z.papel, null)); }).filter(Boolean), "pontoAgua"), disciplina: "hidraulica",
nome: Y.rot + " — ponto de água (acabamento da ligação; ainda fora do quantitativo)", qto: { contagem: 1 }, derivada: true });
});
if (this.cfg) y.conectores.forEach(function (Y) {
var Z;
if (A) Z = v._malhaG(t, A.marcador([Y.x, Y.y, Y.z], [0, 1, 0], Math.max(0.006, (Y.dn || 20) / 2600), { lod: J }).partes[0].malha, v._matAp(t, A.aparencia(null, null, "ligacao"), u.SISTEMAS[Y.sistema].cor));
else { Z = new t.Mesh(new t.SphereGeometry(0.025, 10, 6), v._mat(t, u.SISTEMAS[Y.sistema].cor)); Z.position.set(Y.x, Y.y, Y.z); }
Z.userData.marcador = true;
w.push({ id: Y.famInst, malhas: [Z], marcador: true });
});
try { this.malhasP12(y, s, t).forEach(function (Y) { w.push(Y); }); } catch (Y) {}
try { this._malhasReferencia(r, t).forEach(function (Y) { w.push(Y); }); } catch (Y) {}
try {
var X = {}; ["trechos", "conexoes", "pecas", "acessorios"].forEach(function (Y) { (y && y[Y] || []).forEach(function (Z) { if (Z && Z.id != null && Z.sistema) X[String(Z.id)] = Z.sistema; }); });
w.forEach(function (Y) { if (!Y || Y.marcador) return; var Z = String(Y.id), _ = X[Z]; if (!_ && Z.lastIndexOf("-") > 0) _ = X[Z.slice(0, Z.lastIndexOf("-"))];
if (_) (Y.malhas || []).forEach(function ($) { if ($ && $.userData) { if (!$.userData.instSis) $.userData.instSis = _; $.userData.instTr = X[Z] ? Z : Z.slice(0, Z.lastIndexOf("-")); } }); });
} catch (Y) {}
this._ultimaRede = y;
if (F === "alto") { try { this._avisoPeso(w); } catch (Y) {} }
return w;
},
AVISO_TRI: 4e6,
AVISO_TRI_FRACO: 3e5,
_aparelho: function () {
var r = { memoria: 0, toque: false, telaMax: 0 };
try { r.memoria = +a.navigator.deviceMemory || 0; } catch (s) {}
try { r.toque = !!(a.matchMedia && a.matchMedia("(pointer: coarse)").matches); } catch (s) {}
try { r.telaMax = Math.max(a.screen.width || 0, a.screen.height || 0); } catch (s) {}
return r;
},
avisoPesoDecidir: function (r, s) {
var t = a.BimTextura, u = false;
try { u = t && t.aparelhoFraco ? !!t.aparelhoFraco(s) : false; } catch (v) { u = false; }
if (u && r > this.AVISO_TRI_FRACO) return "fraco";
if (r > this.AVISO_TRI) return "teto";
return null;
},
_avisoPeso: function (r) {
if (this._avisoPesoFeito) return;
var s = 0;
r.forEach(function (w) { (w.malhas || []).forEach(function (x) { var y = x && x.geometry; if (!y || !x.isMesh) return; s += (y.index ? y.index.count : (y.attributes.position ? y.attributes.position.count : 0)) / 3; }); });
var t = this.avisoPesoDecidir(s, this._aparelho());
if (!t) return;
this._avisoPesoFeito = { porque: t, tri: Math.round(s) };
var u = this, v = a.document; if (!v || !a.setTimeout) return;
a.setTimeout(function () { try { u._avisoPesoMostrar(t, s); } catch (w) {} }, 0);
},
_avisoPesoMostrar: function (r, s) {
var t = a.document, u = t.getElementById("toasts"); if (!u) return;
var v = t.createElement("div"); v.className = "toast aviso"; v.setAttribute("data-hid-aviso-peso", r);
var w = Math.round(s / 1000).toLocaleString("pt-BR") + " mil triângulos";
var x = t.createElement("div");
x.textContent = (r === "fraco" ? "Este aparelho tem pouca memória para as instalações no nível Alto (" + w + ")." : "As instalações deste modelo estão pesadas no nível Alto (" + w + ").") +
" Se a tela ficar lenta ou o navegador fechar a página, use o nível Médio nesta vista — o orçamento e o IFC não mudam.";
v.appendChild(x);
var y = this, z = function () { try { v.remove(); } catch (D) {} };
var A = t.createElement("button"); A.type = "button"; A.className = "btn btn-sm"; A.textContent = "Usar nível Médio"; A.setAttribute("data-hid-aviso-peso-acao", "medio");
A.onclick = function () { z(); try { y.definirNivel3d(y._vistaAtiva().id, "medio"); } catch (D) {} };
var B = t.createElement("button"); B.type = "button"; B.className = "btn btn-sm btn-ghost"; B.textContent = "Manter Alto"; B.onclick = z;
var C = t.createElement("div"); C.style.cssText = "display:flex;gap:8px;margin-top:8px"; C.appendChild(A); C.appendChild(B); v.appendChild(C);
u.appendChild(v);
a.setTimeout(z, 30000);
},
ehInst: function (r) {
var s = String(r || "");
if (/^edit:([tk]|ac)\d+$/.test(s) || /^edit:cx\d/.test(s)) return true;
return s.indexOf("edit:") === 0 && !!this._idsInst()[s.slice(5)];
},
_idsInst: function () {
var r = c(), s = null; try { s = r && r.editarEstado ? r.editarEstado() : null; } catch (y) { s = null; }
var t = s && s.estado, u = this._ultimaRede || null; if (!t) return {};
var v = this._idsCache; if (v && v.st === t && v.R === u) return v.m;
var w = {}, x = t.instalacoes || {};
(x.trechos || []).forEach(function (y) { w[y.id] = 1; }); (x.pecas || []).forEach(function (y) { w[y.id] = 1; }); (x.acessorios || []).forEach(function (y) { w[y.id] = 1; });
if (u && u.conexoes) u.conexoes.forEach(function (y) { w[y.id] = 1; });
this._idsCache = { st: t, R: u, m: w };
return w;
},
props: function (r) {
var s = b(), t = c(); if (!s || !t || !t.editarEstado) return null;
var u = String(r).replace(/^edit:/, ""), v = t.editarEstado(); if (!v) return null;
var w = v.estado, x = w.instalacoes || { trechos: [], pecas: [] }, y = this;
var z = function (fa, ga, ha, ia) { return { id: fa, rotulo: ga, leitura: true, valor: ha == null || ha === "" ? "—" : ha, motivo: ia }; };
var A = x.trechos.filter(function (fa) { return fa.id === u; })[0], B = x.pecas.filter(function (fa) { return fa.id === u; })[0];
var C = (x.acessorios || []).filter(function (fa) { return fa.id === u; })[0];
if (C) return this.propsAcessorio(r, C);
var D = [], E = "", F = null;
if (A) {
var G = s.SISTEMAS[A.sistema], H = s.MATERIAIS[A.material], I = s.APLICACOES[G.grupo] || {};
F = s.sinapiDe({ peca: "tubo", sistema: A.sistema, material: A.material, aplicacao: A.aplicacao, dn: A.material === "duto_chapa" ? "-" : A.dn, pn: A.pn, classe: A.classe, iso: A.iso, bitola: A.bitola, larg: A.larg, alt: A.alt });
E = G.nome + " — " + H.nome;
var J = [z("it:sis", "Sistema", G.nome),
{ id: "it:material", rotulo: "Material", tipo: "lista", valor: A.material, opcoes: G.materiais.map(function (fa) { return { id: fa, rotulo: s.MATERIAIS[fa].nome }; }) }];
if (H.secao !== "retangular") J.push({ id: "it:dn", rotulo: "Diâmetro (DN)", unidade: "mm", tipo: "lista", valor: String(A.dn), opcoes: H.dns.map(function (fa) { return { id: String(fa), rotulo: "DN " + fa }; }) });
else J.push(z("it:sec", "Seção", Math.round(A.larg * 100) + " × " + Math.round(A.alt * 100) + " cm"));
J.push({ id: "it:aplicacao", rotulo: "Aplicação", tipo: "lista", valor: A.aplicacaoAuto ? "" : A.aplicacao, opcoes: [{ id: "", rotulo: "Automática (" + (I[A.aplicacao] || A.aplicacao) + ")" }].concat(Object.keys(I).map(function (fa) { return { id: fa, rotulo: I[fa] }; })) });
if (A.sistema === "eletrica") J.push({ id: "it:cabo", rotulo: "Cabo", tipo: "lista", valor: A.cabo ? "1kv" : "", opcoes: [{ id: "", rotulo: "Condutor isolado 450/750 V" }, { id: "1kv", rotulo: s.CABO_1KV }] });
var K = function (fa, ga) { return A.vertical ? (fa.y > ga.y ? "de cima" : "de baixo") : (fa === A.p1 ? "inicial" : "final"); };
J.push({ id: "it:continua", rotulo: "Continua fora do modelo", tipo: "lista", valor: A.continua || "", opcoes: [{ id: "", rotulo: "Não (ponta livre = desconexão)" }, { id: "p1", rotulo: "Na ponta " + K(A.p1, A.p2) }, { id: "p2", rotulo: "Na ponta " + K(A.p2, A.p1) }, { id: "ambos", rotulo: "Nas duas pontas" }] });
var L = A.sistema === "eletrica" ? this.infoCaminho(u) : null;
var M = null;
if (L && L.ok) J.unshift({ id: "it:caminho", rotulo: "Caminho", tipo: "lista", valor: L.onde === "parede" ? "parede" : "teto", opcoes: [{ id: "teto", rotulo: this._nomeCaminho("teto") }, { id: "parede", rotulo: this._nomeCaminho("parede") }],
dica: "Refaz o eletroduto entre as duas caixas (" + L.trechos.length + (L.trechos.length > 1 ? " trechos" : " trecho") + "), mantendo o diâmetro e os circuitos. Ctrl+Z volta." });
if (A.sistema === "eletrica") {
M = J.filter(function (fa) { return fa.id === "it:caminho" || fa.id === "it:material" || fa.id === "it:dn"; });
J = J.filter(function (fa) { return M.indexOf(fa) < 0; });
D.push({ nome: "Eletroduto", topo: true, params: M });
}
D.push({ nome: "Identidade", params: J });
D.push({ nome: "Geometria", params: [z("it:L", "Comprimento (eixo)", e(A.comprimento, 3) + " m"), z("it:Lh", "Em planta", e(A.comprimentoH, 3) + " m"),
z("it:dy", "Desnível", e(A.desnivel, 3) + " m"), z("it:i", "Inclinação", A.inclinacao == null ? "vertical" : e(A.inclinacao, 2) + "%"),
z("it:y1", "Cota do início", e(A.p1.y, 3) + " m"), z("it:y2", "Cota do fim (saída)", e(A.p2.y, 3) + " m")] });
} else if (B) {
var N = s.PECAS[B.peca];
E = N.nome;
F = s.sinapiDe({ peca: B.peca, sistema: B.sistema, material: B.material, aplicacao: B.aplicacao, dn: B.dn });
var O = [z("ik:sis", "Sistema", s.SISTEMAS[B.sistema].nome)];
if (N.tipos) {
var P = s.itemPeca(B);
E = P.nome || N.nome;
O.push({ id: "ik:tipoCaixa", rotulo: "Tipo da caixa", tipo: "lista", valor: B.tipoCaixa, opcoes: Object.keys(N.tipos).map(function (fa) { return { id: fa, rotulo: N.tipos[fa] }; }) });
if (B.tipoCaixa !== "pvc300" && B.tipoCaixa !== "tigre") O.push({ id: "ik:tampa", rotulo: "Tampa", tipo: "lista", valor: B.tampa, opcoes: Object.keys(N.tampas).map(function (fa) { return { id: fa, rotulo: N.tampas[fa] }; }) });
O.push(z("ik:prof", "Profundidade (tampa → fundo)", e(B.prof, 2) + " m"));
if (P.composicoes) F = P.composicoes.length > 1 ? { status: "ok", codigo: P.composicoes.map(function (fa) { return fa.codigo + (fa.qtd != null && fa.unidadeQto === "m" ? " (" + e(fa.qtd, 2) + " m)" : ""); }).join(" + "), unidade: "UN", descricao: P.composicoes.map(function (fa) { return fa.descricao; }).join(" + "), alternativas: 0 } : P.composicoes[0];
else { var Q = s.refMercado(P); F = { status: "pendente", motivo: P.semTabela + (Q ? " — " + Q.texto + ": R$ " + e(Q.valor, 2) : "") }; }
}
else if (N.dns.length > 1) O.push({ id: "ik:dn", rotulo: "Tamanho (mm)", tipo: "lista", valor: B.dn, opcoes: N.dns.map(function (fa) { return { id: fa, rotulo: fa.replace(/x/g, " × ") }; }) });
if (N.materiais) O.push({ id: "ik:material", rotulo: "Material", tipo: "lista", valor: B.material, opcoes: N.materiais.map(function (fa) { return { id: fa, rotulo: fa === "pvc" ? "PVC" : "Metálica" }; }) });
if (B.alturaPiso != null) O.push(z("ik:h", "Altura do piso", e(B.alturaPiso, 2) + " m"), z("ik:faixa", "Faixa SINAPI", B.aplicacao));
var R = (this._ultimaRede && this._ultimaRede.ligacoesPeca[B.id]) || 0;
O.push(z("ik:lig", "Tubos ligados", String(R)));
D.push({ nome: "Identidade", params: O });
} else {
var S = this._ultimaRede ? this._ultimaRede.conexoes.filter(function (fa) { return fa.id === u; })[0] : null;
if (!S) return null;
E = S.nome + (S.forcada ? " (escolhida)" : " (automática)");
F = S.material && /^duto_/.test(S.material) ? { status: "pendente", motivo: "conexão de duto é orçada em m² de chapa" } : s.sinapiConexao(S);
D.push({ nome: "Identidade", params: [z("ic:tipo", "Conexão", S.nome), z("ic:dn", "DN", S.dn + (S.dn2 ? " × " + S.dn2 : "")), z("ic:mat", "Material", (s.MATERIAIS[S.material] || {}).nome),
z("ic:ramos", "Trechos", S.ramos.join(", "), "A conexão é deduzida da geometria: mude os trechos, ela muda junto. Não se apaga à parte.")] });
var T = a.HidSelecao, U = null, V = [];
try { U = T ? T.propsConexao(v.estado, t.familiaAvaliar, S) : null; V = T ? T.compativeis(v.estado, function (fa, ga, ha) { return t.familiaAvaliar(fa, ga, ha); }, S) : []; } catch (fa) { U = null; V = []; }
if (U) {
var W = [z("ic:fam", "Família / tipo", U.familia + " / " + U.nome), z("ic:ang", "Ângulo", U.angulo == null ? "—" : U.angulo + "°", "Medido entre os tubos ligados no nó.")];
U.bocas.forEach(function (fa) { W.push(z("ic:b:" + fa.id, "Boca " + fa.id + " (" + fa.papel + ")", "DN " + (fa.dn == null ? "?" : fa.dn) + (fa.junta && fa.junta !== "indefinida" ? " · " + fa.junta.replace("_", " ") : ""))); });
W.push(z("ic:fab", "Fabricante / código", U.codigo ? U.fabricante + " " + U.codigo : "—", U.codigo ? U.descricao + " (" + U.fonte + ")" : U.fonte));
D.push({ nome: "Conexão (catálogo)", params: W });
var X = V.filter(function (fa) { return !fa.atual; });
if (X.length) D.push({ nome: "Trocar a conexão", params: (a.HidSubstituirUI && a.HidSubstituirUI.serve("edit:" + S.id) ? [{ id: "ic:fotos", rotulo: "Peças que servem", tipo: "botao", rotuloBotao: "Ver por foto", fn: function () { a.HidSubstituirUI.abrir("edit:" + S.id); } }] : []).concat(X.map(function (fa) {
return fa.ok ? { id: "ic:tr:" + fa.tipo, rotulo: "Trocar por", tipo: "botao", rotuloBotao: fa.nome, fn: function () { if (a.HidSelecaoUI) a.HidSelecaoUI.trocar(S.id, fa.tipo); } }
: z("ic:tr:" + fa.tipo, fa.nome, "não cabe aqui", fa.motivo);
})) });
}
var Y = a.HidComponentes && S.sistema ? a.HidComponentes.escolhaDoNo(w, S) : null;
D.push({ nome: "Escolha da conexão", params: [z("ic:escolha", "Conexão", S.forcada ? S.nome + " (escolhida)" : (Y ? S.nome + " (automática — a escolha \"" + Y + "\" não serve a este nó; veja os avisos)" : S.nome + " (automática)"),
"Escolha outra conexão no painel Componentes (grupo Conexões) e clique neste nó. O motor só honra a peça que serve ao nó."),
{ id: "ic:auto", rotulo: "Escolha", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { y.voltarAoAutomatico(S.id); } },
{ id: "ic:outra", rotulo: "Outra conexão", tipo: "botao", rotuloBotao: "Escolher no painel Componentes", fn: function () { if (a.HidComponentesUI) HidComponentesUI.abrir(y._G, { grupo: "Conexões" }); } }] });
}
if ((!A && !B && a.HidKitUI && a.HidKitUI.saidaDoNo) || (A && !B && a.HidKitUI && a.HidKitUI.saidaDoTubo)) {
var Z = null; try { Z = A ? a.HidKitUI.saidaDoTubo(u) : a.HidKitUI.saidaDoNo(u); } catch (fa) { Z = null; }
if (Z) D.push({ nome: "Saída do esgoto", params: [z("is:atual", A ? "No pé desta descida" : "Neste nó", (Z.opcoes.filter(function (fa) { return fa.id === Z.atual; })[0] || {}).rotulo, Z.aparelho ? "Escolha gravada no aparelho " + Z.aparelho + "; o Traçar automaticamente a mantém." : "Nó sem aparelho dono (pluvial ou tubo à mão): a peça fica forçada neste nó.")]
.concat(Z.opcoes.filter(function (fa) { return fa.id !== Z.atual; }).map(function (fa) { return { id: "is:" + fa.id, rotulo: "Trocar para", tipo: "botao", rotuloBotao: fa.rotulo, fn: function () { a.HidKitUI.escolherSaidaNo(Z.cx.id, fa.id); } }; })) });
}
if (A && a.HidKitUI && a.HidKitUI.transpDoTubo) {
var _ = null; try { _ = a.HidKitUI.transpDoTubo(u); } catch (fa) { _ = null; }
if (_) {
var $ = [];
_.candidatos.forEach(function (fa) {
$.push(z("tp:" + fa.outro, "Cruza o tubo " + fa.outro, fa.ok ? "cabe a curva de transposição" : "não cabe: " + fa.motivo, "Água " + (fa.sistema === "agua_quente" ? "quente" : "fria") + " DN " + fa.dn + " em (" + e(fa.x, 2) + "; " + e(fa.z, 2) + ")."));
$.push({ id: "tp:i:" + fa.outro, rotulo: "Curva de transposição", tipo: "botao", rotuloBotao: "Inserir sobre o tubo " + fa.outro, fn: function () { a.HidKitUI.inserirTransposicao(_.trecho, fa.outro); } });
});
D.push({ nome: "Curva de transposição", params: $ });
}
}
var aa = this.juntaDoUid(u);
if (aa) D.push(this.secaoJunta(aa));
if (A && /^(pvc_esgoto|pvc_serie_r|pvc_soldavel)$/.test(String(A.material))) D.push({ nome: "Emenda da barra", params: [{ id: "ie:emenda", rotulo: "Emenda: bolsa do tubo | luva", tipo: "lista", valor: A.emenda === "luva" ? "luva" : "bolsa", opcoes: [{ id: "bolsa", rotulo: "Bolsa do tubo (catálogo)" }, { id: "luva", rotulo: "Luva de emenda" }] }] });
D.push({ nome: "Orçamento (SINAPI pelo mapa)", params: F && F.status === "ok"
? [z("io:cod", "Composição", F.codigo + " (" + F.unidade + ")"), z("io:desc", "Descrição", F.descricao, F.descricao), z("io:alt", "Alternativas na base", String(F.alternativas || 0), "O desempate é declarado em js/biminst.js (PN/classe, luva antes da bucha, menor código).")]
: [z("io:pend", "Situação", "pendente", F ? F.motivo : "")] });
var ba = A ? A.avisos : [];
if (A) D = D.concat(this.secoesTrechoP12(A));
var ca = A || B;
if (A) { var da = this.secaoTipoTrecho(A, x); if (da) D.unshift(da); }
if (A || B) { var ea = this.secaoHidraulica(u); if (ea) D.push(ea); }
if (ca) D.push(this.secaoObra(ca, w));
return {
daPeca: true, uid: r, semEditarTipo: true, icone: "link", titulo: E, secoes: D,
motivoLeitura: ba.length ? ba.join(" ") : "",
onMudar: function (fa, ga) {
var ha = { op: "instAlterar", id: u };
if (fa === "it:material") { ha.material = ga; var ia = s.MATERIAIS[ga]; if (ia.dns.length && A && ia.dns.indexOf(A.dn) < 0) ha.dn = ia.dn; }
else if (fa === "it:dn") ha.dn = f(ga, A ? A.dn : 0);
else if (fa === "it:aplicacao") ha.aplicacao = String(ga);
else if (fa === "it:continua") ha.continua = String(ga);
else if (fa === "it:cabo") ha.cabo = String(ga) === "1kv" ? s.CABO_1KV : "";
else if (fa === "it:caminho") { y.trocarCaminho(r, String(ga)); return y.props(r); }
else if (fa === "ik:dn") ha.dn = String(ga);
else if (fa === "ik:material") ha.material = String(ga);
else if (fa === "ik:tipoCaixa") ha.tipoCaixa = String(ga);
else if (fa === "ik:tampa") ha.tampa = String(ga);
else if (fa === "iob:fase") ha.faseCriada = String(ga);
else if (fa === "iob:demolida") ha.faseDemolida = String(ga) === "Nenhum" ? "" : String(ga);
else if (fa === "iob:coment") ha.comentarios = String(ga == null ? "" : ga).slice(0, 300);
else if (fa === "iob:nome") {
var ja = a.HidCaixas, ka = String(ga == null ? "" : ga).trim();
if (ja && ka) { var la = ja.renomear(w, u, ka); if (!la.ok) return y.props(r); }
ha.nome = ka.slice(0, 40);
}
else if (fa === "itp:material" && A) { y.mudarTipo(A, String(ga)); return y.props(r); }
else if (String(fa).indexOf("p12:") === 0) { y.mudarP12(r, fa, ga); return y.props(r); }
else if (fa === "ie:emenda" && A) { var ma = c(); if (ma && ma.instOp) ma.instOp({ op: "instAlterar", id: A.id, emenda: String(ga) === "luva" ? "luva" : "bolsa" }); return y.props(r); }
else if (fa === "ij:junta" || fa === "ij:motivo") { if (aa) y.mudarJunta(aa, fa === "ij:junta" ? String(ga) : null, fa === "ij:motivo" ? String(ga) : null); return y.props(r); }
else return y.props(r);
if (t.instOp) t.instOp(ha);
return y.props(r);
}
};
},
_instanciasDoTipo: function (r, s) {
return ((s && s.trechos) || []).filter(function (t) { return t.sistema === r.sistema && t.material === r.material && String(t.pn || "") === String(r.pn || ""); });
},
secaoTipoTrecho: function (r, s) {
var t = b(), u = a.BimInstTipos, v = t.SISTEMAS[r.sistema], w = null;
if (!v) return null;
try { w = u && u.tipoDoTrecho ? u.tipoDoTrecho(r) : null; } catch (z) { w = null; }
var x = this._instanciasDoTipo(r, s).length, y = function (z, A, B, C) { return { id: z, rotulo: A, leitura: true, valor: B == null || B === "" ? "—" : B, motivo: C }; };
return { nome: "Tipo (afeta as " + x + " instância" + (x === 1 ? "" : "s") + " deste tipo)", params: [
y("itp:fam", "Família", "Tubulação — " + v.nome),
y("itp:nome", "Tipo", w ? w.nome : (t.MATERIAIS[r.material] || {}).nome),
y("itp:fab", "Fabricante e código", w && (w.fabricante || w.codigo) ? [w.fabricante, w.codigo].filter(Boolean).join(" · ") : "genérico (o tipo não tem fabricante)", "O tipo do OrçaPRO não leva nome de produto de terceiro; o fabricante entra pelo catálogo."),
{ id: "itp:material", rotulo: "Material do tipo", tipo: "lista", valor: r.material, opcoes: v.materiais.map(function (z) { return { id: z, rotulo: t.MATERIAIS[z].nome }; }),
title: "Troca o material de TODAS as " + x + " instâncias deste tipo (um Ctrl+Z desfaz)" },
y("itp:aviso", "Atenção", "mudar o tipo afeta as " + x + " instância" + (x === 1 ? "" : "s"), "Para mudar só esta peça, use Material na seção Identidade.")
] };
},
mudarTipo: function (r, s) {
var t = c(), u = b(); if (!t || !u || !u.MATERIAIS[s]) return false;
var v = t.editarEstado(), w = v && v.estado ? v.estado.instalacoes : null; if (!w) return false;
var x = u.MATERIAIS[s], y = this._instanciasDoTipo(r, w).map(function (z) {
var A = { op: "instAlterar", id: z.id, material: s };
if (x.dns && x.dns.length && x.dns.indexOf(z.dn) < 0) A.dn = x.dns.filter(function (B) { return B >= z.dn; })[0] || x.dn;
return A;
});
if (!y.length) return false;
if (y.length === 1) t.instOp(y[0]);
else if (t.editarLote) t.editarLote({ op: "lote", id: "tipo-" + Date.now().toString(36), origem: "propriedades", pedido: "Tipo do tubo: " + x.nome + " em " + y.length + " instâncias", ops: y });
else y.forEach(function (z) { t.instOp(z); });
j("Tipo trocado em " + y.length + " instância(s) (um Ctrl+Z desfaz).");
return true;
},
secaoHidraulica: function (r) {
var s = a.HidCalcUI, t = s && s.estado, u = t && t.resultado;
var v = function (C, D, E, F) { return { id: C, rotulo: D, leitura: true, valor: E == null || E === "" ? "—" : E, motivo: F }; };
if (!s) return null;
if (!u || !u.sistemas) return { nome: "Hidráulica (do Dimensionar)", params: [v("ih:sem", "Situação", "sem cálculo", "Painel Instalações › Dimensionar: vazão, velocidade, perda e UHC aparecem aqui.")] };
var w = function (C, D) { var E = u.sistemas[C], F = E && E.trechos ? E.trechos.filter(function (G) { return String(G.id) === String(r); }) : [];
return F.length ? F.reduce(function (G, H) { return (+H[D] || 0) > (+G[D] || 0) ? H : G; }) : null; };
var x = w("agua_fria", "vazao_ls") || w("agua_quente", "vazao_ls"), y = w("esgoto", "uhc"), z = [];
var A = function (C, D) { return C == null || !isFinite(C) ? null : e(C, D); };
var B = function (C) { return C.dn != null ? "DN " + C.dn + (C.dnModelo != null && C.dnModelo !== C.dn ? " (modelo: DN " + C.dnModelo + ")" : "") : null; };
if (x) {
z.push(v("ih:q", "Vazão", A(x.vazao_ls, 3) != null ? A(x.vazao_ls, 3) + " L/s" : null), v("ih:v", "Velocidade", A(x.velocidade_ms, 2) != null ? A(x.velocidade_ms, 2) + " m/s" : null),
v("ih:hf", "Perda de carga", A(x.perda_m, 3) != null ? A(x.perda_m, 3) + " m" : null), v("ih:pj", "Pressão a jusante", A(x.pressaoJusante_kpa, 1) != null ? A(x.pressaoJusante_kpa, 1) + " kPa" : null),
v("ih:dn", "DN calculado", B(x)), v("ih:st", "Situação", x.status));
} else if (y) {
z.push(v("ih:uhc", "UHC", y.uhc != null ? String(y.uhc) : null), v("ih:i", "Declividade", y.declividade_pct == null ? "vertical" : A(y.declividade_pct, 2) + "%" + (y.declividadeMin_pct != null ? " (mín. " + A(y.declividadeMin_pct, 1) + "%)" : "")),
v("ih:dn", "DN calculado", B(y)), v("ih:st", "Situação", y.status));
} else z.push(v("ih:fora", "Situação", "fora do cálculo", "Este trecho não entrou no último Dimensionar (sistema sem cálculo ou desligado da rede)."));
return { nome: "Hidráulica (do Dimensionar)", params: z };
},
secoesFamilia: function (r) {
var s = a.HidPecas, t = c(); if (!s || !s.familia || !t || !t.editarEstado) return [];
var u = t.editarEstado(), v = u && u.estado ? (u.estado.familias || []).filter(function (F) { return F.id === r; })[0] : null; if (!v) return [];
var w = null; try { w = s.familia(v.famId); } catch (F) { w = null; }
if (!w || !w.hidraulica) return [];
var x = function (F, G, H, I) { return { id: F, rotulo: G, leitura: true, valor: H == null || H === "" ? "—" : H, motivo: I }; };
var y = []; try { y = s.coeficientes(w) || []; } catch (F) { y = []; }
var z = [];
y.forEach(function (F, G) { if (/^(UHC|DN mín|vazão|peso|pressão mín)/.test(F.rotulo)) z.push(x("ifh:" + G, F.rotulo.charAt(0).toUpperCase() + F.rotulo.slice(1), F.texto, F.fonte ? "Fonte: " + F.fonte : "")); });
if (!z.some(function (F) { return F.rotulo === "UHC"; })) {
var A = w.hidraulica, B = A.uhc;
z.unshift(x("ifh:uhc", "UHC", B && B.naoSeAplica ? "não se aplica" : (B && B.verPeca ? "pela peça que recebe (ralo/caixa)" : "pendente"), B && B.motivo ? B.motivo : "A ficha da peça não traz o UHC com fonte."));
}
var C = a.HidCalcUI && HidCalcUI.estado ? HidCalcUI.estado.resultado : null, D = C && C.sistemas && C.sistemas.esgoto ? (C.sistemas.esgoto.pontos || []) : [];
var E = D.filter(function (F) { return F.famInst === r; })[0];
if (E) z.push(x("ifh:calc", "UHC no cálculo", E.uhc != null ? String(E.uhc) + (E.aparelho ? " (" + String(E.aparelho).replace(/_/g, " ") + ")" : "") : "pendente", "O que o último Dimensionar usou neste ponto de esgoto."));
return z.length ? [{ nome: "Hidráulica do aparelho (ficha da peça)", params: z }] : [];
},
secaoObra: function (r, s) {
var t = a.BimFases, u = null, v = null;
try { u = t && t.opcoesProps ? t.opcoesProps(s, "PHASE_CREATED") : null; v = t && t.opcoesProps ? t.opcoesProps(s, "PHASE_DEMOLISHED") : null; } catch (w) { u = null; }
if (!u || !u.length) u = [{ id: "Existente", rotulo: "Existente" }, { id: "Construção nova", rotulo: "Construção nova" }];
if (!v || !v.length) v = [{ id: "Nenhum", rotulo: "Nenhum" }].concat(u);
return { nome: "Obra", params: [
{ id: "iob:fase", rotulo: "Fase criada", tipo: "lista", valor: r.faseCriada || "Construção nova", opcoes: u },
{ id: "iob:demolida", rotulo: "Fase demolida", tipo: "lista", valor: r.faseDemolida || "Nenhum", opcoes: v },
{ id: "iob:coment", rotulo: "Comentários", tipo: "texto", valor: r.comentarios || "" }
].concat(r.peca ? [{ id: "iob:nome", rotulo: "Nome (renomeie)", tipo: "texto", valor: r.nome || "" }] : []) };
},
juntaDoUid: function (r) {
var s = this._ultimaRede, t = b(); if (!s || !s.juntas || !t) return null;
var u = s.conexoes.filter(function (y) { return y.id === r && y.juntaDe != null; })[0], v = u ? u.juntaDe : r;
var w = s.juntas.filter(function (y) { return String(y.trecho) === String(v); })[0]; if (!w) return null;
var x = s.trechos.filter(function (y) { return y.id === w.trecho; })[0];
return { trecho: w.trecho, lado: w.lado, junta: w.junta, motivo: (x && x.juntaMotivo) || "", principal: w.principal };
},
secaoJunta: function (r) {
var s = b(), t = [{ id: "ij:junta", rotulo: "Tipo de junta", tipo: "lista", valor: r.junta, opcoes: Object.keys(s.JUNTAS).map(function (u) { return { id: u, rotulo: s.JUNTAS[u] }; }) }];
if (r.junta === "invertida") t.push({ id: "ij:motivo", rotulo: "Motivo (contra o fluxo)", tipo: "texto", valor: r.motivo || "" });
return { nome: "Tipo de junta (saída da conexão para o trecho " + r.trecho + ")", params: t };
},
excentricaDoUid: function (r) {
var s = this._ultimaRede; if (!s) return null; r = String(r || "").replace(/^edit:/, "");
var t = (s.conexoes || []).filter(function (v) { return v.id === r && v.tipo === "reducao" && v.material === "pvc_esgoto"; })[0];
var u = null;
if (t) (t.ramos || []).forEach(function (v) { var w = (s.trechos || []).filter(function (x) { return x.id === v; })[0]; if (w && Math.abs((+w.dn || 0) - (+t.dn || 0)) < 0.5) u = w; });
else (s.conexoes || []).forEach(function (v) { if (v.tipo === "reducao" && v.material === "pvc_esgoto" && (v.ramos || []).indexOf(r) >= 0) { var w = (s.trechos || []).filter(function (x) { return x.id === r; })[0]; if (w && Math.abs((+w.dn || 0) - (+v.dn || 0)) < 0.5) u = w; } });
return u;
},
girarExcentrica: function (r) {
var s = c(), t = this.excentricaDoUid(r); if (!s || !s.instOp || !t) return false;
var u = t.excentrica === "inferior" ? "superior" : "inferior";
s.instOp({ op: "instAlterar", id: t.id, excentrica: u });
j("Redução excêntrica: geratriz " + u + " reta" + (u === "superior" ? " (padrão do esgoto por gravidade)." : ". Espaço volta para a superior."));
return true;
},
_teclaEspaco: function (r) {
if (r.key !== " " || r.ctrlKey || r.altKey || r.metaKey || !q._previaHidro()) return;
var s = typeof document !== "undefined" ? document.activeElement : null; if (s && /^(INPUT|TEXTAREA|SELECT)$/.test(s.tagName)) return;
var t = c(), u = []; try { u = (t && t.selecao ? t.selecao().uids : []) || []; } catch (x) { u = []; }
if (u.length === 1 && q.girarExcentrica(u[0])) { r.preventDefault(); r.stopPropagation(); return; }
var v = u.length === 1 && q._ultimaRede ? g(q._ultimaRede.conexoes).filter(function (x) { return "edit:" + x.id === String(u[0]) && x.tipo === "curva_transposicao"; })[0] : null;
if (v && !(q.armada && q.armada())) {
var w = { P: { x: v.x, y: v.y, z: v.z } }; r.preventDefault(); r.stopPropagation(); if (r.repeat) return;
if (q.girarTransposicao(w) && a.HidSelecaoUI && a.HidSelecaoUI.reselecionar) a.HidSelecaoUI.reselecionar(u[0], w.P);
}
},
mudarJunta: function (r, s, t) {
var u = c(); if (!u || !u.instOp) return false;
var v = { op: "instAlterar", id: r.trecho };
if (s) v[r.lado === 1 ? "juntaFim" : "juntaIni"] = s;
if (t != null) v.juntaMotivo = t;
u.instOp(v);
j(s === "invertida" ? "Luva invertida (contra o fluxo): registre o motivo em Propriedades." : (s === "bolsa" ? "Junta pela bolsa do próprio tubo (a luva saiu do quantitativo)." : "Junta com luva."));
return true;
},
itensMenu: function (r) {
var s = b(), t = this, u = r && r.uid ? String(r.uid).replace(/^edit:/, "") : ""; if (!s || !u) return [];
var v = this.infoCaminho(u);
if (v && v.ok) return ["teto", "parede"].map(function (x) { return { id: "ele-caminho-" + x, rotulo: ((v.onde === "parede" ? "parede" : "teto") === x ? "✓ " : "") + "Caminho: " + t._nomeCaminho(x), fn: function () { t.trocarCaminho(u, x); } }; });
var w = this.juntaDoUid(u); if (!w) return [];
return Object.keys(s.JUNTAS).map(function (x) { return { id: "inst-junta-" + x, rotulo: (x === w.junta ? "✓ " : "") + "Junta: " + s.JUNTAS[x], fn: function () { t.mudarJunta(w, x, null); } }; });
},
abrirPainel: function () {
var r = this._G; if (r && r._bimAbrirPainel) r._bimAbrirPainel("inst");
this.renderPainel();
},
renderPainel: function () {
var r = document.getElementById("bim-inst-corpo"); if (!r) return;
var s = b(), t = c(), u = t && t.editarEstado ? t.editarEstado() : null;
if (!s || !u) { r.innerHTML = '<p class="muted">Abra o BIM para ver as instalações.</p>'; return; }
var v = s.qto(u.estado, t.familiaAvaliar), w = "";
function x(C) {
if (C.sinapi.status === "ok" && C.sinapi.insumo) return '<span title="' + d(C.sinapi.descricao + " — " + (C.sinapi.observacao || "")) + '">' + d(C.sinapi.codigo) + " (insumo" + (C.moFalta ? "; instalação pendente" : " + MO análoga") + ")</span>";
if (C.sinapi.status !== "ok" && C.mercado && C.mercado.valor > 0) return '<span title="' + d((C.mercado.textoLongo || C.mercado.texto || "") + (C.moDe ? "; instalação: mão de obra da composição " + C.moDe.codigo + " (" + C.moDe.observacao + ")" : (C.moFalta ? "; PENDÊNCIA: " + C.moFalta : ""))) + '">ref. de mercado' + (C.mercado.nFontes === 1 ? " (1 fonte — conferir)" : "") + (C.moFalta ? " (instalação pendente)" : "") + "</span>";
return C.sinapi.status === "ok" ? '<span title="' + d(C.sinapi.descricao) + '">' + d(C.sinapi.codigo) + "</span>" : '<span class="muted" title="' + d(C.sinapi.motivo) + '">pendente</span>'; }
function y(C) { return '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' + s.SISTEMAS[C].cor + ';margin-right:5px"></span>'; }
w += '<div data-inst="resumo" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
v.porSistema.forEach(function (C) { w += '<div style="border:1px solid rgba(127,127,127,.35);border-radius:9px;padding:6px 9px;font-size:12px">' + y(C.sistema) + "<b>" + d(C.nome) + "</b><br>" + e(C.metros, 2) + " m · " + C.conexoes + " conexões" + (C.pecas ? " · " + C.pecas + " peças" : "") + "</div>"; });
if (!v.porSistema.length) w += '<p class="muted" style="font-size:12.5px">Nada modelado ainda. Use Tubo, Aparelho ou Eletroduto na aba Instalações.</p>';
w += "</div>";
if (v.tubos.length) {
w += '<b>Tubos por sistema, material e DN</b><table class="tbl" data-inst="tubos" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Sistema</th><th>Material</th><th>DN</th><th>Aplicação</th><th>Metros</th><th>SINAPI</th></tr></thead><tbody>';
v.tubos.forEach(function (C) {
var D = s.MATERIAIS[C.material], E = (s.APLICACOES[s.SISTEMAS[C.sistema].grupo] || {})[C.aplicacao] || C.aplicacao;
w += "<tr><td>" + y(C.sistema) + d(s.SISTEMAS[C.sistema].abrev) + "</td><td>" + d(D.nome) + (C.pn ? " PN" + d(C.pn) : "") + "</td><td>" + (D.secao === "retangular" ? Math.round(C.larg * 100) + "×" + Math.round(C.alt * 100) : C.dn) +
"</td><td>" + d(E) + "</td><td>" + e(C.metros, 2) + (C.unidade === "m2" ? " (" + e(C.quantidade, 2) + " m²)" : "") + "</td><td>" + x(C) + "</td></tr>";
});
w += "</tbody></table>";
}
if (v.conexoes.length) {
w += '<b>Conexões (automáticas)</b><table class="tbl" data-inst="conexoes" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Conexão</th><th>Material</th><th>DN</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
v.conexoes.forEach(function (C) { w += "<tr><td>" + y(C.sistema) + d(C.nome) + "</td><td>" + d((s.MATERIAIS[C.material] || {}).nome || C.material) + "</td><td>" + C.dn + (C.dn2 ? " × " + C.dn2 : "") + "</td><td>" + C.n + "</td><td>" + x(C) + "</td></tr>"; });
w += "</tbody></table>";
}
if (v.pecas.length) {
w += '<b>Peças</b><table class="tbl" data-inst="pecas" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Peça</th><th>Sistema</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
v.pecas.forEach(function (C) { w += "<tr><td>" + d(C.nome) + (C.dn && C.dn !== "-" ? " " + d(C.dn.replace(/x/g, "×")) : "") + "</td><td>" + y(C.sistema) + d(s.SISTEMAS[C.sistema].abrev) + "</td><td>" + C.n + "</td><td>" + x(C) + "</td></tr>"; });
w += "</tbody></table>";
}
w += '<p style="font-size:12px;margin:4px 0">' + v.ligacoes + " ligação(ões) em aparelho ou peça · " + v.pontasLivres + " ponta(s) livre(s)" + (v.conectoresLivres ? " · " + v.conectoresLivres + " ponto(s) de aparelho sem tubo" : "") + "</p>";
if (v.avisos.length) w += '<div data-inst="avisos" style="font-size:12px;color:var(--amarelo,#b45309)"><b>Avisos (' + v.avisos.length + ")</b><ul style=\"margin:4px 0;padding-left:18px\">" + v.avisos.slice(0, 30).map(function (C) { return "<li>" + d(C) + "</li>"; }).join("") + "</ul></div>";
w += '<p class="muted" style="font-size:11.5px">Sem composição SINAPI, a peça fica pendente e entra em "Fora do orçamento" no Orçamento do modelo. Cores: água fria azul, água quente vermelha, esgoto verde, ventilação cinza, pluvial lilás, eletroduto amarelo, caixa elétrica laranja, duto cinza-azulado.</p>' +
'<div style="display:flex;gap:6px;justify-content:flex-end"><button class="btn sm" data-inst="atualizar">Atualizar</button><button class="btn sm primary" data-inst="orc">Orçamento do modelo</button></div>';
w += this.htmlP12(u, v);
r.innerHTML = w;
var z = !!(a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro());
if (z && !a.HidCalcUI && a.Carregar && Carregar.temGrupo && Carregar.temGrupo("hidro")) {
var A = this;
Carregar.grupo("hidro").then(function () { if (a.HidCalcUI) A.renderPainel(); }, function () {});
}
try { if (z && a.HidCalcUI && HidCalcUI.montar) HidCalcUI.montar(r); } catch (C) {}
try { if (z && a.ClimCalcUI && ClimCalcUI.montar) ClimCalcUI.montar(r); } catch (C) {}
var B = this;
r.onclick = function (C) {
var D = C.target.closest ? C.target.closest("[data-inst]") : null; if (!D) return;
var E = D.getAttribute("data-inst");
if (B.cliquePainelP12(E, D)) return;
if (E === "atualizar") B.renderPainel();
else if (E === "orc") { var F = B._G; if (F && F._bimAbrirPainel) { F._bimAbrirPainel("orcmod"); if (a.OrcModeloUI) OrcModeloUI.renderPainel(); } }
};
this._ultimoQto = v;
},
aoMudarModelo: function () {
var r = document.getElementById("bim-inst"), s = this;
clearTimeout(this._t);
this._t = setTimeout(function () {
if (r && r.style.display !== "none") s.renderPainel();
try {
var t = a.BimShell && BimShell._estado ? BimShell._estado.props : null;
if (t && t.uid && !t.bp1 && s.ehInst(t.uid)) { var u = s.props(t.uid); BimShell.pintarProps(u); }
} catch (v) {}
}, 150);
}
};
o(q);
p(q);
q.registrarFita();
try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", q._teclaLigacao, true); } catch (r) {}
try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", q._teclaEspaco, true); } catch (r) {}
if (typeof window !== "undefined" && window.addEventListener && typeof document !== "undefined") window.addEventListener("keydown", q._teclaCaminho, true);
if (typeof window !== "undefined" && window.addEventListener && typeof document !== "undefined") window.addEventListener("keydown", q._teclaCorte, true);
a.BimInstUI = q;
q.aliviarCache = function () {
var r = this._geoCache, s = 0; if (!r || !r.m) return 0;
r.m.forEach(function (t, u) { if (t.ger < r.ger) { try { t.g.dispose(); } catch (v) {} r.m.delete(u); s++; } });
return s;
};
try { if (a.addEventListener) a.addEventListener("orcapro:memoria-alta", function () { try { q.aliviarCache(); } catch (r) {} }); } catch (r) {}
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
