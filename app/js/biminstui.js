/*RA:96fa40423a772bb7cb16bdf9f4bbf44c:c60d00f0d3be4287da8f6970bef42ce0*/
(function (a) {
"use strict";
function b() { return a.BimInst; }
function c() { return a.BIM; }
function d(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (u) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[u]; }); }
function e(t, u) { var v = a.Util; return v && v.fmtNum ? v.fmtNum(t, u == null ? 2 : u) : String(Math.round(Number(t || 0) * 100) / 100).replace(".", ","); }
function f(t, u) { var v = parseFloat(String(t).replace(",", ".")); return isFinite(v) ? v : u; }
function g(t) { return Array.isArray(t) ? t : []; }
function h(t) { return Math.round(t * 10000) / 10000; }
function i(t) { return Math.round(t * 1e6) / 1e6; }
function j(t) { try { if (a.BimShell && BimShell.status) BimShell.status(t); } catch (u) {} }
var k = {};
function l(t) { var u = {}, v; for (v in t) if (Object.prototype.hasOwnProperty.call(t, v)) u[v] = t[v]; return u; }
function m(t) { return Array.isArray(t) ? t : []; }
function n(t) { var u = b(); return !!(t && u && u.SISTEMAS[t.sistema] && u.SISTEMAS[t.sistema].gravidade); }
function o(t, u) { try { if (a.UI && UI.toast) UI.toast(t, u || "info"); } catch (v) {} }
var p = { agua_fria: 0.60, agua_quente: 0.60, esgoto: -0.30, ventilacao: 2.50, pluvial: -0.40, eletrica: 2.75, ar: 2.60, bandeja: 2.70 };
function q(t) {
var u = ["ra-registro-gaveta", "ra-registro-esfera", "ra-registro-pressao", "ra-valvula-retencao"];
t.FAMS_ACESSORIO = u;
t._p12 = { acFam: "ra-registro-gaveta", acTipo: "", n: 1, esp: 0.15, lado: 1 };
function v(E) { try { return a.FamiliasRA ? a.FamiliasRA.obter(E, true) : null; } catch (F) { return null; } }
function w(E, F) {
var G = v(E), H = G ? G.tipos.filter(function (L) { return !L.legado || L.id === F; }).map(function (L) { return { id: L.id, rotulo: L.nome }; }) : [];
var I = a.BimPrevia, J = b(), K = J && J.ACESSORIOS && J.ACESSORIO_DA_FAM ? J.ACESSORIOS[J.ACESSORIO_DA_FAM[E]] : null;
if (K && I && I.hidro && I.hidro()) Object.keys(K.variantes).forEach(function (L) { if (!H.some(function (M) { return M.id === L; })) H.push({ id: L, rotulo: K.variantes[L].rot.charAt(0).toUpperCase() + K.variantes[L].rot.slice(1) + (K.variantes[L].semSinapi ? " — sem SINAPI (referência de mercado)" : "") }); });
return H;
}
function x() { var E = c(); return E && E.familiaAvaliar ? function (F, G, H) { return E.familiaAvaliar(F, G, H); } : null; }
function y(E, F, G, H) { return { id: E, rotulo: F, leitura: true, valor: G == null || G === "" ? "—" : G, motivo: H }; }
function z() { var E = c(); try { if (E && E.editarReconstruir) E.editarReconstruir(); } catch (F) {} }
t.legendaLigada = function () { return !!t._legenda; };
t.registrarP12 = function (E, F) {
t._G = F || t._G;
var G = a.BimRibbon; if (!t.ativo() || !G || !E) return false;
G.acrescentar("instalacoes", "Instalações", "Acessórios e dispositivos", [
{ id: "hid-perfil", rotulo: "Perfil\nlongitudinal", icone: "regua", grande: true, dica: "Risque o caminho na planta, clicando os pontos (Enter termina): sai a folha com a planta do caminho, o perfil em escala com caixas, caimento, profundidade e cotas, e os quadros. Passando por cima do tubo, lê o projeto; em lugar sem tubo, sai como proposta." },
{ id: "ele-perfil", rotulo: "Perfil\nelétrico", icone: "regua", grande: true, dica: "Linha elétrica enterrada: risque o caminho na planta (Enter termina). Abre o perfil com as caixas de passagem, o eletroduto, os circuitos, a profundidade e os cruzamentos, conferidos pela NBR 5410. A folha sai nas pranchas elétricas." },
{ id: "linha-ref", rotulo: "Linha de\nreferência", icone: "eixo", grande: true, tipo: "alterna", dica: "Linha tracejada de referência (RP): puxe a linha primeiro; depois, com o Tubo, clique no aparelho e no destino — o tubo segue a linha (1ª opção da prévia). Vale para esgoto e água; não entra em orçamento." },
{ id: "acessorio-tubo", rotulo: "Acessório\nde tubo", icone: "alvo", grande: true, tipo: "alterna", dica: "Registro de gaveta, de esfera, de pressão ou válvula de retenção: clique NO TUBO — ele é dividido e o registro entra no quantitativo com o código SINAPI do mapa (ou pendente)." },
{ id: "dispositivo-eletrico", rotulo: "Tomada e\ninterruptor", icone: "ima", grande: true, dica: "Tomada 2P+T e interruptor (famílias RA com o ponto de ligação do eletroduto). Altura de montagem em Propriedades; a faixa SINAPI (baixa, média, alta) sai dela." },
{ id: "luminaria-mep", rotulo: "Luminária", icone: "estrela", grande: true, dica: "Luminária de teto (plafon LED, spot PAR20, painel 60×60) nos tipos que a SINAPI orça; o eletroduto chega por cima." },
{ id: "quadro-eletrico", rotulo: "Quadro de\ndistribuição", icone: "grade", grande: true, dica: "Quadro de distribuição (PVC de embutir, QDL de PVC ou aço com barramento), com o ponto de entrada do eletroduto." },
{ id: "eletrocalha", rotulo: "Eletrocalha", icone: "regua", grande: true, tipo: "alterna", dica: "Bandeja de cabos (eletrocalha lisa ou perfurada): largura 50 a 800 mm, altura 50 mm, orçada em metro (a emenda já está na composição); curva e tê horizontais 90° e redução saem sozinhos." }
]);
G.acrescentar("instalacoes", "Instalações", "Sistemas", [
{ id: "verificar-sistemas", rotulo: "Verificar\nsistemas", icone: "checklist", grande: true, dica: "Pontas soltas, pontos de aparelho sem tubo, sistemas diferentes se tocando e inclinação abaixo da mínima (NBR 8160/10844) — numa lista, com o lugar de cada um." },
{ id: "desconexoes", rotulo: "Mostrar\ndesconexões", icone: "olho", grande: true, tipo: "alterna", dica: "Marca no 3D, em vermelho, cada ponta de tubo e cada ponto de ligação que ficou sem ligação." },
{ id: "legenda-mep", rotulo: "Legenda de\ntubulação", icone: "lista", grande: true, tipo: "alterna", dica: "Legenda por sistema e DN na planta baixa (cor do sistema, abreviatura e os diâmetros usados)." },
{ id: "tabela-mep", rotulo: "Tabela de\npeças", icone: "tabela", grande: true, dica: "Tabela de peças das instalações (tubos, conexões, acessórios, dispositivos): sistema, tamanho, comprimento e código SINAPI — e o .xlsx." }
]);
["acessorio-tubo", "eletrocalha", "desconexoes", "legenda-mep", "linha-ref"].forEach(function (H) { if (G._EXCLUSIVOS && G._EXCLUSIVOS.indexOf(H) < 0 && (H === "acessorio-tubo" || H === "eletrocalha" || H === "linha-ref")) G._EXCLUSIVOS.push(H); });
E["linha-ref"] = function (H) { if (H && H.ligado === false) { var I = c(); if (I && I.editarArmar) I.editarArmar(null); t.cfg = null; return true; } return t.armar("linha-ref"); };
E["hid-perfil"] = function () { return t.armar("linha-ref", { perfil: true }); };
E["ele-perfil"] = function () {
var H = function () { t.armar("linha-ref", { perfil: true, eletrico: true }); }, I = a.Carregar;
if (a.HidPerfil) { H(); return true; }
if (!I || !I.grupo) { o("O motor do perfil não carregou.", "erro"); return false; }
I.grupo("hidro").then(H, function () { o("Não consegui carregar o motor do perfil (sem internet?). Tente de novo.", "erro"); }); return true;
};
E["componentes"] = function (H) { if (!a.HidComponentesUI) return false; return HidComponentesUI.alternar(H, t._G); };
E["acessorio-tubo"] = function (H) { if (H && H.ligado === false) { var I = c(); if (I && I.editarArmar) I.editarArmar(null); t.cfg = null; return true; } return t.armar("acessorio", { famId: t._p12.acFam, tipoId: t._p12.acTipo }); };
E["eletrocalha"] = function (H) { if (H && H.ligado === false) { var I = c(); if (I && I.editarArmar) I.editarArmar(null); t.cfg = null; return true; } return t.armar("eletrocalha"); };
E["dispositivo-eletrico"] = function () { return t.colocarFamilia("ra-tomada", "t10"); };
E["luminaria-mep"] = function () { return t.colocarFamilia("ra-luminaria", "pq18e"); };
E["quadro-eletrico"] = function () { return t.colocarFamilia(a.FamiliasRA && FamiliasRA.obter("ele-quadro", true) ? "ele-quadro" : "ra-quadro-distribuicao", a.FamiliasRA && FamiliasRA.obter("ele-quadro", true) ? "pvc-12" : "pvc6"); };
E["verificar-sistemas"] = function () { t.verificarSistemas(); return true; };
E["desconexoes"] = function (H) { t.alternarDesconexoes(!(H && H.ligado === false)); return true; };
E["legenda-mep"] = function (H) { t.legendaPlanta(!(H && H.ligado === false)); return true; };
E["tabela-mep"] = function () { t._tabela = true; t.abrirPainel(); return true; };
return true;
};
t.comprimentoAcessorio = function (E, F, G, H) {
var I = b(), J = typeof E === "function" ? E(F, G, { DN: H }) : null;
if (!J || !J.conectores || J.conectores.length < 2) return I.ACESSORIO_PADRAO;
var K = J.conectores[0], L = J.conectores[1], M = Math.sqrt((K.x - L.x) * (K.x - L.x) + (K.y - L.y) * (K.y - L.y) + (K.z - L.z) * (K.z - L.z));
return h(Math.min(I.ACESSORIO_MAX, Math.max(I.ACESSORIO_MIN, M)));
};
t.opAcessorio = function (E, F, G, H, I, J, K) {
var L = b(), M = L.ACESSORIOS[L.ACESSORIO_DA_FAM[I]];
if (!M) return { ok: false, motivo: "Família de acessório desconhecida: " + I + "." };
var N = ((E && E.instalacoes && E.instalacoes.trechos) || []).filter(function (_) { return _.id === G; })[0];
if (!N) return { ok: false, motivo: "Escolha um tubo (clique em cima dele)." };
var O = L.MATERIAIS[N.material] || {};
if (M.sistemas.indexOf(N.sistema) < 0 || O.secao || O.flexivel) return { ok: false, motivo: M.nome + " é de tubo de água (fria ou quente): este trecho é de " + L.SISTEMAS[N.sistema].nome.toLowerCase() + "." };
var P = t.comprimentoAcessorio(F, I, J, N.dn), Q = N.comprimento;
var R = P / 2 + L.TOL + 0.005;
if (Q < 2 * R) return { ok: false, motivo: "O trecho " + N.id + " (" + e(Q, 3) + " m) é curto demais para o " + M.nome.toLowerCase() + " (" + e(P, 3) + " m de face a face)." };
var S = 0.5;
if (!N.vertical && H) {
var T = N.p2.x - N.p1.x, U = N.p2.z - N.p1.z, V = T * T + U * U;
if (V > 0) S = ((H.x - N.p1.x) * T + (H.z - N.p1.z) * U) / V;
}
S = Math.max(R / Q, Math.min(1 - R / Q, S));
var W = { x: i(N.p1.x + (N.p2.x - N.p1.x) * S), y: i(N.p1.y + (N.p2.y - N.p1.y) * S), z: i(N.p1.z + (N.p2.z - N.p1.z) * S) };
var X = w(I, J), Y = J && X.some(function (_) { return _.id === J; }) ? J : (L.varianteAuto && a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro() ? L.varianteAuto(L.ACESSORIO_DA_FAM[I], N) : (X[0] ? X[0].id : Object.keys(M.variantes)[0]));
var Z = { op: "acessorio", id: t._proxId("ac", K), famId: I, tipoId: Y, trecho: N.id, novoId: t._proxId("t", K), x: W.x, y: W.y, z: W.z, comprimento: P };
return { ok: true, op: Z, trecho: N, comprimento: P };
};
t._tuboPerto = function (E, F) {
var G = b(), H = null, I = 0.25;
((E && E.instalacoes && E.instalacoes.trechos) || []).forEach(function (J) {
if (G.SISTEMAS[J.sistema].grupo !== "agua") return;
var K = J.p2.x - J.p1.x, L = J.p2.z - J.p1.z, M = K * K + L * L, N;
if (M < 1e-9) N = Math.sqrt((F.x - J.p1.x) * (F.x - J.p1.x) + (F.z - J.p1.z) * (F.z - J.p1.z));
else { var O = Math.max(0, Math.min(1, ((F.x - J.p1.x) * K + (F.z - J.p1.z) * L) / M)), P = J.p1.x + K * O, Q = J.p1.z + L * O; N = Math.sqrt((F.x - P) * (F.x - P) + (F.z - Q) * (F.z - Q)); }
if (N < I) { I = N; H = J; }
});
return H;
};
t.cliqueAcessorio = function (E, F) {
var G = t.cfg, H = E.edit, I = H.estado;
if (!F) { E.hint("Não achei o ponto — clique em cima do tubo."); return; }
var J = t._tuboPerto(I, F);
if (!J) { E.hint("Clique EM CIMA de um tubo de água fria ou quente (a até 25 cm dele, em planta)."); return; }
var K = t.opAcessorio(I, E.famAval, J.id, F, G.famId, G.tipoId, H.ops);
if (!K.ok) { E.hint(K.motivo); return; }
E.op(K.op);
E.hint(b().ACESSORIOS[b().ACESSORIO_DA_FAM[G.famId]].nome + " no trecho " + J.id + " (DN " + J.dn + ", " + e(K.comprimento, 3) + " m de face a face): o tubo foi dividido em " + J.id + " e " + K.op.novoId + ". Clique em outro tubo, ou Esc.");
E.marcar();
};
t.colocarAcessorioNoMeio = function (E, F, G) {
var H = c(), I = H && H.editarEstado ? H.editarEstado() : null; if (!I) return { ok: false, motivo: "O 3D ainda não abriu." };
var J = t.opAcessorio(I.estado, x(), E, null, F, G, H.editarOps ? H.editarOps() : []);
if (!J.ok) { j(J.motivo); o(J.motivo, "aviso"); return J; }
H.instOp(J.op); j("Registro colocado: o trecho " + E + " virou " + E + " e " + J.op.novoId + ".");
return J;
};
t.dicaAcessorio = function () {
var E = t.cfg, F = b(), G = F.ACESSORIOS[F.ACESSORIO_DA_FAM[E.famId]];
return (G ? G.nome : "Acessório") + ": clique EM CIMA de um tubo de água — ele é dividido e o acessório entra com o código SINAPI do mapa (ou pendente). Esc encerra.";
};
t.esquemaAcessorio = function () {
var E = t.cfg, F = b(), G = t;
var H = u.map(function (J) { var K = v(J); return { id: J, rotulo: K ? K.nome : J }; });
var I = w(E.famId, E.tipoId);
return { icone: "link", semEditarTipo: true, titulo: "Acessório de tubo",
secoes: [{ nome: "Acessório", params: [
{ id: "i:famId", rotulo: "Família", tipo: "lista", valor: E.famId, opcoes: H },
{ id: "i:tipoId", rotulo: "Tipo", tipo: "lista", valor: E.tipoId || (I[0] && I[0].id), opcoes: I },
{ id: "i:cota", rotulo: "Cota do plano de clique (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: E.cota },
y("i:ac-regra", "Como entra", "divide o tubo", "O tubo some debaixo do corpo do acessório e as duas metades ficam ligadas nas faces dele. Desfazer devolve o tubo inteiro; apagar o registro emenda.") ] },
{ nome: "Orçamento", params: [y("i:ac-sinapi", "SINAPI", "pelo mapa", "Latão e bronze são roscáveis: o DN do tubo vira a bitola de rosca pela ABNT NBR 5648 (PVC soldável). Outro material, ou sem composição: pendente com o motivo. Os adaptadores soldável × rosca não são deduzidos.")] }],
onMudar: function (J, K) { G.mudarCfg(J, K); if (J === "i:famId" || J === "i:tipoId") { t._p12.acFam = G.cfg.famId; t._p12.acTipo = G.cfg.tipoId; } return G.esquemaFerramenta(); } };
};
t.armarConexaoManual = function (E, F) {
var G = b(), H = c(), I = a.HidComponentes;
if (!G || !H || !H.editarArmar || !I) { o("O visualizador 3D ainda não abriu.", "aviso"); return false; }
if (!G.PECAS_LINHA || !a.HidPortas || !a.HidPortas.info(E)) { o("Conexão desconhecida: " + E + ".", "aviso"); return false; }
return t.armar("conexao-manual", { tipo: E, material: F || "" });
};
t.dicaConexaoManual = function () {
var E = t.cfg, F = b();
return "Conexão manual — " + F.nomeConexao(E.tipoConexao, E.matConexao) + ": clique NUM NÓ da rede (onde dois ou mais tubos se encontram). A escolha fica gravada no nó; se não servir (bocas, ângulo ou DN fora do catálogo) o OrçaPRO mantém a automática e avisa o porquê. Esc encerra.";
};
t.esquemaConexaoManual = function () {
var E = t.cfg, F = b();
return { icone: "link", semEditarTipo: true, titulo: "Conexão manual",
secoes: [{ nome: "Conexão", params: [y("i:cm-tipo", "Peça", F.nomeConexao(E.tipoConexao, E.matConexao)),
y("i:cm-mat", "Material do catálogo", (F.MATERIAIS[E.matConexao] || {}).nome || "—", "O DN é o dos tubos do nó; a peça precisa existir nesse DN no catálogo do material."),
y("i:cm-como", "Como entra", "grava no nó", "Clique num nó: a peça fica FORÇADA ali. Na Propriedade do nó, \"Voltar ao automático\" desfaz. Ctrl+Z também.")] }] };
};
t.cliqueConexaoManual = function (E, F) {
var G = t.cfg, H = b(), I = a.HidComponentes, J = E.edit, K = J.estado;
if (!I || !G) return;
if (!F) { E.hint("Não achei o ponto — clique em cima de um nó da rede."); return; }
var L = null; try { L = H.rede(K, E.famAval); } catch (S) { L = null; }
var M = I.noEm(L, F);
if (!M) { E.hint("Clique EM CIMA de um nó (onde dois ou mais tubos se encontram, a até 25 cm em planta)."); return; }
var N = I.opsForcar(K, M, G.tipoConexao);
if (!N.ok) { E.hint(N.motivo); return; }
E.op(N.op);
var O = H.nomeConexao(G.tipoConexao, M.material) + " gravada no nó " + M.id + ".";
try {
var P = H.rede(E.edit.estado, E.famAval), Q = I.noEm(P, M, 0.05), R = (P.avisos || []).filter(function (S) { return S.x != null && Math.abs(S.x - M.x) < 0.05 && Math.abs(S.z - M.z) < 0.05 && Math.abs(S.y - M.y) < 0.05; });
if (Q && Q.tipo === G.tipoConexao) O = H.nomeConexao(G.tipoConexao, M.material) + " aplicada no nó " + M.id + ".";
else if (R.length) O = R[R.length - 1].texto;
} catch (S) {}
E.hint(O + " Clique em outro nó, ou Esc.");
E.marcar();
};
t.voltarAoAutomatico = function (E) {
var F = c(), G = b(), H = a.HidComponentes, I = F && F.editarEstado ? F.editarEstado() : null;
if (!I || !H) return { ok: false, motivo: "O 3D ainda não abriu." };
var J = t._ultimaRede, K = J && J.conexoes ? J.conexoes.filter(function (M) { return M.id === E; })[0] : null;
if (!K) return { ok: false, motivo: "Não achei o nó." };
var L = H.opsAutomatico(I.estado, K);
if (!L.ok) { j(L.motivo); return L; }
F.instOp(L.op); j("Nó " + E + ": voltou à conexão automática.");
return L;
};
t.propsAcessorio = function (E, F) {
var G = b(), H = c(), I = H.editarEstado(), J = t;
var K = G.sinapiDe(G.itemAcessorio(F)), L = G.sistemas(I.estado, H.familiaAvaliar, G.redeTela ? G.redeTela(I.estado, H.familiaAvaliar) : null), M = L.de(F.trecho) || L.de(F.novoId);
var N = [{ nome: "Identidade", params: [y("p12:fam", "Família", F.nome), { id: "p12:tipo", rotulo: "Tipo", tipo: "lista", valor: F.variante, opcoes: w(F.famId, F.variante) },
y("p12:sis", "Sistema", G.SISTEMAS[F.sistema].nome), y("p12:nsis", "Nome do sistema", M ? M.codigo + " — " + M.nome : "—"),
y("p12:dn", "DN do tubo", String(F.dn)), y("p12:ff", "Face a face", e(F.comprimento, 3) + " m"), y("p12:tr", "Trechos", [F.trecho, F.novoId].filter(Boolean).join(" | "), "O tubo foi dividido aqui; apagar o acessório emenda.")] },
{ nome: "Orçamento (SINAPI pelo mapa)", params: K.status === "ok"
? [y("io:cod", "Composição", K.codigo + " (" + K.unidade + ")"), y("io:desc", "Descrição", K.descricao, K.descricao)]
: [y("io:pend", "Situação", "pendente", K.motivo)] },
{ nome: "Ações", params: [{ id: "p12:apagar", rotulo: "Acessório", tipo: "botao", rotuloBotao: "Apagar (emenda o tubo)", fn: function () { H.instOp({ op: "apagar", id: F.id }); } }] }];
return { daPeca: true, uid: E, semEditarTipo: true, icone: "link", titulo: F.nome + " (" + F.id + ")", secoes: N, motivoLeitura: F.avisos.join(" "),
onMudar: function (O, P) { J.mudarP12(E, O, P); return J.props(E); } };
};
t.secoesTrechoP12 = function (E) {
var F = b(), G = c(), H = G.editarEstado(), I = F.sistemas(H.estado, G.familiaAvaliar, F.redeTela ? F.redeTela(H.estado, G.familiaAvaliar) : null), J = I.de(E.id), K = [], L = t._p12, M = t;
K.push({ nome: "Sistema", params: [y("p12:codSis", "Número do sistema", J ? J.codigo : "—", "Trechos ligados (nó, peça ou acessório no meio) são um sistema, numerado por tipo na ordem do modelo."),
{ id: "p12:nomeSis", rotulo: "Nome do sistema", tipo: "texto", valor: J ? J.nome : "" }] });
var N = F.MATERIAIS[E.material] || {};
if (F.SISTEMAS[E.sistema].grupo === "agua" && !N.secao && !N.flexivel) K.push({ nome: "Acessório neste tubo", params: [
{ id: "p12:acFam", rotulo: "Família", tipo: "lista", valor: L.acFam, opcoes: u.map(function (O) { var P = v(O); return { id: O, rotulo: P ? P.nome : O }; }) },
{ id: "p12:acTipo", rotulo: "Tipo", tipo: "lista", valor: L.acTipo || (w(L.acFam)[0] || {}).id, opcoes: w(L.acFam, L.acTipo) },
{ id: "p12:acColocar", rotulo: "No meio do trecho", tipo: "botao", rotuloBotao: "Colocar (divide o tubo)", fn: function () { M.colocarAcessorioNoMeio(E.id, L.acFam, L.acTipo); } }] });
if (!E.vertical) K.push({ nome: "Paralelos", params: [
{ id: "p12:n", rotulo: "Quantos", tipo: "numero", passo: "1", valor: L.n },
{ id: "p12:esp", rotulo: "Espaçamento (eixo a eixo)", unidade: "m", tipo: "numero", passo: "0.05", valor: L.esp },
{ id: "p12:lado", rotulo: "Lado", tipo: "lista", valor: String(L.lado), opcoes: [{ id: "1", rotulo: "Esquerda do traço" }, { id: "-1", rotulo: "Direita do traço" }] },
{ id: "p12:parCriar", rotulo: "A linha inteira deste trecho", tipo: "botao", rotuloBotao: "Criar paralelos", fn: function () { M.criarParalelos(E.id); } }] });
return K;
};
t.mudarP12 = function (E, F, G) {
var H = c(), I = String(E).replace(/^edit:/, ""), J = String(F).replace(/^p12:/, ""), K = t._p12;
if (J === "nomeSis") return H.instOp({ op: "instSistema", id: I, nome: String(G == null ? "" : G).trim() });
if (J === "tipo") return H.instOp({ op: "instAlterar", id: I, tipoId: String(G) });
if (J === "acFam") { K.acFam = String(G); K.acTipo = ""; return true; }
if (J === "acTipo") { K.acTipo = String(G); return true; }
if (J === "n") { var L = Math.round(f(G, 1)); if (L >= 1 && L <= 10) K.n = L; return true; }
if (J === "esp") { var M = f(G, 0.15); if (M >= 0.02 && M <= 3) K.esp = M; return true; }
if (J === "lado") { K.lado = Number(G) < 0 ? -1 : 1; return true; }
return false;
};
t.opsParalelos = function (E, F, G, H) {
var I = b(), J = I.paralelos(E, F, G); if (!J.ok) return J;
var K = {}; E.instalacoes.trechos.forEach(function (N) { K[N.id] = N; });
var L = [], M = (H || []).slice();
J.copias.forEach(function (N) {
N.forEach(function (O) {
var P = K[O.de], Q = I.MATERIAIS[P.material] || {};
var R = { op: "trecho", id: t._proxId("t", M), sistema: P.sistema, material: P.material, p1: O.p1, p2: O.p2 };
if (Q.secao === "retangular") { R.larg = P.larg; R.alt = P.alt; if (P.bitola) R.bitola = P.bitola; if (P.iso) R.iso = P.iso; } else R.dn = P.dn;
["pn", "classe", "cabo"].forEach(function (S) { if (P[S]) R[S] = P[S]; });
if (P.iso && !Q.secao) R.iso = P.iso;
if (!P.aplicacaoAuto) R.aplicacao = P.aplicacao;
L.push(R); M.push(R);
});
});
return { ok: true, ops: L, lote: { op: "lote", id: "paralelos-" + F + "-" + L.length + "-" + (M.length), origem: "instalacoes", pedido: "Paralelos de " + F + " (" + J.copias.length + " × " + J.cadeia.length + " trecho(s))", ops: L }, cadeia: J.cadeia, avisos: J.avisos };
};
t.criarParalelos = function (E) {
var F = c(), G = F && F.editarEstado ? F.editarEstado() : null; if (!G) return false;
var H = t._p12, I = t.opsParalelos(G.estado, E, { n: H.n, espacamento: H.esp, lado: H.lado }, F.editarOps ? F.editarOps() : []);
if (!I.ok) { j(I.motivo); o(I.motivo, "aviso"); return false; }
F.editarLote(I.lote);
j(I.ops.length + " trecho(s) paralelo(s) a " + I.cadeia.join(", ") + (I.avisos.length ? " — " + I.avisos.join("; ") : "") + ". Ctrl+Z desfaz tudo.");
return true;
};
var A = "#E0262B";
t.malhasP12 = function (E, F, G) {
var H = b(), I = [], J = t;
(E.acessorios || []).forEach(function (N) {
var O = typeof F === "function" ? F(N.famId, N.variante, { DN: N.dn }) : null, P = H.SISTEMAS[N.sistema].cor, Q = [];
var R = new G.Vector3(N.dir.x, N.dir.y, N.dir.z).normalize(), S = Math.abs(R.y) > 0.95 ? new G.Vector3(1, 0, 0) : new G.Vector3(0, 1, 0);
var T = S.clone().sub(R.clone().multiplyScalar(R.dot(S))).normalize(), U = new G.Vector3().crossVectors(R, T);
var V = new G.Matrix4().makeBasis(R, T, U).setPosition(N.centro.x, N.centro.y, N.centro.z);
((O && O.solidos) || []).forEach(function (aa) {
var ba;
if (aa.forma === "caixa") { ba = new G.Mesh(new G.BoxGeometry(aa.dx, aa.dy, aa.dz), J._mat(G, P)); ba.position.set(aa.x, aa.y + aa.dy / 2, aa.z); }
else if (aa.forma === "cilindro") {
ba = new G.Mesh(new G.CylinderGeometry(aa.raio, aa.raio, aa.altura, 18), J._mat(G, P));
if (aa.eixo === "x") { ba.rotation.z = -Math.PI / 2; ba.position.set(aa.x + aa.altura / 2, aa.y, aa.z); }
else if (aa.eixo === "z") { ba.rotation.x = Math.PI / 2; ba.position.set(aa.x, aa.y, aa.z + aa.altura / 2); }
else ba.position.set(aa.x, aa.y + aa.altura / 2, aa.z);
} else return;
ba.updateMatrix(); ba.applyMatrix4(V); Q.push(ba);
});
if (J._nivelFeito === "baixo" && a.BimInstNivel) Q = J._linhaMalhas(G, N.id, null);
else if (a.HidGeo) {
try {
var W = H.ACESSORIOS[N.acessorio].variantes[N.variante] || {}, X = { centro: N.centro, dir: N.dir, comprimento: N.comprimento, dn: N.dn, material: N.material, variante: N.variante, acessorio: N.acessorio, varMaterial: W.material, base: N.base }, Y = { lod: J._lod, frente: a.BimInstColocar ? a.BimInstColocar.frenteAcessorio(N) : null }, Z = J._lembrar('registro', [X, Y], function () { return a.HidGeo.registro(X, Y); });
Q = Z.partes.map(function (aa) {
if (aa.papel === "marca") { var ba = J.modoCor === "sistema" ? null : J._matMarca(G, aa); if (!ba) return null; var ca = J._malhaG(G, aa.malha, ba); ca.userData.semIfc = true; return ca; }
return J._malhaG(G, aa.malha, J._matRegistro(G, N.material, N.sistema, aa.acab || aa.papel));
}).filter(Boolean);
} catch (aa) { Q = []; }
}
if (!Q.length && J._nivelFeito !== "baixo") {
var _ = new G.Mesh(new G.CylinderGeometry(Math.max(N.dn / 1000, 0.015), Math.max(N.dn / 1000, 0.015), N.comprimento, 16), J._mat(G, P));
_.quaternion.setFromUnitVectors(new G.Vector3(0, 1, 0), R); _.position.set(N.centro.x, N.centro.y, N.centro.z); Q.push(_);
}
var $ = H.sinapiDe(H.itemAcessorio(N));
Q.forEach(function (aa) { aa.userData.instPapel = "acessorio"; aa.userData.instNivel = J._nivelFeito; aa.userData.corProduto = true; });
I.push({ id: N.id, ifc: "IFCVALVE", malhas: Q, disciplina: "hidraulica", codigo: $.codigo || null, nome: N.nome + " · DN " + N.dn + " (" + N.id + ")", qto: { contagem: 1 } });
});
if (t._desc) {
var K = a.HidGeo, L = {}; (E.trechos || []).forEach(function (N) { L[N.id] = N; });
var M = function (N, O, P, Q) {
var R;
if (K) { var S = K.marcador([N.x, N.y, N.z], P, Q || 0.01, { lod: J._lod }); R = J._malhaG(G, S.partes[0].malha, J._matAp(G, K.aparencia(null, null, "marcador"))); }
else { R = new G.Mesh(new G.SphereGeometry(0.03, 12, 8), J._mat(G, A)); R.position.set(N.x, N.y, N.z); }
R.userData.desconexao = true; I.push({ id: O, malhas: [R], marcador: true, desconexao: true });
};
E.pontasLivres.forEach(function (N) {
var O = L[N.trecho], P = null;
if (O) { var Q = Math.hypot(O.p1.x - N.x, O.p1.y - N.y, O.p1.z - N.z) < 0.03, R = Q ? O.p1 : O.p2, S = Q ? O.p2 : O.p1; P = [S.x - R.x, S.y - R.y, S.z - R.z]; }
M(N, N.trecho, P, O && K ? K.cotasTubo(O.material, O.dn).de / 2000 : 0.01);
});
(E.conectoresMarcar || E.conectoresLivres).forEach(function (N) { M(N, N.famInst, [0, 1, 0], (N.dn || 20) / 2000); });
}
return I;
};
t.verificarSistemas = function () {
var E = c(), F = E && E.editarEstado ? E.editarEstado() : null; if (!F || !b()) return null;
t._verif = b().verificar(F.estado, E.familiaAvaliar);
t._crit = t.criterios(F.estado, E.familiaAvaliar);
t._achados = t.achadosCorr(F);
t.abrirPainel();
var G = t._verif, H = t._crit;
j((G.total ? "Verificar sistemas: " + G.total + " item(ns) — " + G.erros + " erro(s). A lista está no painel Instalações." : "Verificar sistemas: nada a corrigir (" + G.sistemas.length + " sistema(s)).") +
(H && H.trechos ? " Qualidade do traçado: " + H.nota + "/100 (" + H.conceito + ")" + (H.apontamentos.length ? ", " + H.apontamentos.length + " apontamento(s) de projetista." : ".") : ""));
return G;
};
t.criterios = function (E, F, G) {
var H = a.HidCriterios; if (!H || !E) return null;
try { return H.auditar(H.doEstado(E, F, G)); } catch (I) { return null; }
};
t.critMostrar = function (E) {
var F = t._crit && t._crit.apontamentos[E], G = c(); if (!F || !G) return false;
var H = F.ids.concat(F.obstaculo ? [F.obstaculo] : []).map(function (I) { return "edit:" + I; });
try { if (a.Gestao && a.Gestao._bimVxAtivar) a.Gestao._bimVxAtivar("3d"); } catch (I) {}
try { if (G.selecionar) G.selecionar(H); } catch (I) {}
try { if (G.enquadrarUids) G.enquadrarUids(H); } catch (I) {}
j(F.titulo + ": " + F.texto);
return true;
};
t.achadosCorr = function (E) {
var F = a.HidCorrigir, G = c(); if (!F || !E || !G) return null;
try { return F.achados({ estado: E.estado, avaliarFam: G.familiaAvaliar, ops: G.editarOps ? G.editarOps() : [] }); } catch (H) { return null; }
};
function B(E) { return Array.isArray(E) ? E : []; }
t._achadoDe = function (E, F) { var G = E + F + ":"; return B(t._achados).filter(function (H) { return String(H.chave).indexOf(G) === 0; })[0] || null; };
t._botaoCorrigir = function (E, F) {
var G = t._achadoDe(E, F); if (!G || !G.correcao || G.correcao.tipo === "rt") return "";
return ' <button class="btn sm" data-inst="ach-corrigir" data-k="' + d(G.chave) + '" title="' + d(G.correcao.texto || "") + '">Corrigir</button>';
};
t._htmlAmbientesCorrigir = function () {
var E = a.HidCorrigir, F = c(), G = F && F.editarEstado ? F.editarEstado() : null; if (!E || !G || !B(t._achados).length) return "";
var H = { estado: G.estado, avaliarFam: F.familiaAvaliar }, I = "";
B(G.estado.ambientes).forEach(function (J) {
var K = B(t._achados).filter(function (L) { return L.correcao && /^(inclinacao|ponta|bitola|luva|passante|misturador|cruzamento)$/.test(L.correcao.tipo) && E._int.noAmbiente(H, L, J); }).length;
if (K) I += ' <button class="btn sm" data-inst="amb-corrigir" data-id="' + d(J.id) + '" title="Corrige, um por um, o que se corrige sozinho neste cômodo (prévia antes; um Ctrl+Z desfaz)">Corrigir tudo neste ambiente: ' + d(J.nome || J.id) + " (" + K + ")</button>";
});
return I ? '<div data-inst="amb-corrigir-lista" style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0">' + I + "</div>" : "";
};
t.corrigirAchado = function (E) {
var F = a.HidKitUI, G = B(t._achados).filter(function (H) { return H.chave === E; })[0];
if (!G || !F || !F.corrigirAchado) { j("Corrigir: rode o Verificar sistemas de novo (o modelo mudou)."); return null; }
return F.corrigirAchado(G);
};
t.critCorrigir = function (E) {
var F = t._crit && t._crit.apontamentos[E], G = a.HidKitUI, H = F && F.corrigir; if (!F || !H) return false;
if (H.tipo === "rt") { j("Decisão do RT/estrutural: " + H.texto + " — " + F.texto); return false; }
var I = B(F.ids).map(String).join(","), J = B(t._achados).filter(function (N) { return N.origem === "criterio" && N.regra === F.regra && N.ids.join(",") === I; })[0] || null;
if (J && J.correcao && G && G.corrigirAchado) { G.corrigirAchado(J); return true; }
if (H.tipo === "juntar" && H.ids.length === 2) return t.critJuntar(H.ids[0], H.ids[1]);
if (H.tipo === "ops" && Array.isArray(H.ops) && H.ops.length) {
var K = c(), L = false; try { L = !!(K && K.editarLote && K.editarLote({ op: "lote", id: "hidgas-" + String(new Date().getTime()), origem: "hidcrit", ops: JSON.parse(JSON.stringify(H.ops)) })); } catch (N) { L = false; }
j(L ? "Corrigido: " + H.texto + " (Ctrl+Z desfaz)." : "O editor recusou a correção (" + H.texto + ").");
if (L) { try { var M = K.editarEstado ? K.editarEstado() : null; if (M) t._crit = t.criterios(M.estado, K.familiaAvaliar); } catch (N) {} z(); }
return L;
}
if (G && G.tracarAuto && B(H.aparelhos).length) { G.tracarAuto({ uids: H.aparelhos.map(function (N) { return "edit:" + N; }), todos: true }); return true; }
j("Corrigir: " + F.titulo + " — o trecho não está ligado a um aparelho; ajuste à mão (" + H.texto + ").");
return false;
};
t.critJuntar = function (E, F) {
var G = c(), H = G && G.editarEstado ? G.editarEstado() : null; if (!H) return false;
var I = B(H.estado.instalacoes && H.estado.instalacoes.trechos), J = I.filter(function (P) { return P.id === E; })[0], K = I.filter(function (P) { return P.id === F; })[0];
if (!J || !K) return false;
function L(P, Q) { return Math.hypot(P.x - Q.x, P.y - Q.y, P.z - Q.z); }
var M = [[J.p1, K.p2], [K.p1, J.p2]].sort(function (P, Q) { return L(Q[0], Q[1]) - L(P[0], P[1]); })[0];
var N = { op: "trecho", id: E, sistema: J.sistema, material: J.material, dn: J.dn, p1: M[0], p2: M[1] };
if (J.cabo) N.cabo = J.cabo;
var O = false; try { O = G.editarLote({ op: "lote", id: "hidcrit-" + String(new Date().getTime()), origem: "hidcrit", ops: [{ op: "apagar", id: E }, { op: "apagar", id: F }, N] }); } catch (P) { O = false; }
j(O ? "Trechos " + E + " e " + F + " juntados (Ctrl+Z desfaz)." : "O editor recusou juntar " + E + " e " + F + ".");
if (O) t.verificarSistemas();
return O;
};
t.alternarDesconexoes = function (E) { t._desc = !!E; z(); var F = t._ultimaRede; if (E && F) j((F.pontasLivres.length + (F.conectoresMarcar || F.conectoresLivres).length) + " desconexão(ões) marcada(s) em vermelho."); };
t.vistaInst = { manual: null };
t.aoTrocarAba = function (E) {
var F = c(); if (!t.ativo() || !t._barraHidro() || !F || !F.vistaInstalacoes || t.vistaInst.manual != null) return false;
var G = E === "instalacoes" || E === "eletrica";
F.vistaInstalacoes(G); t._pintarBotaoVista(); t._corDaVista(G); return true;
};
t._corDaVista = function (E) {
var F = a.BimInstPadrao, G = F && F.modoCorPadrao ? F.modoCorPadrao() : null;
if (!G || t._modoCorManual) return false;
var H = E ? G : "material";
if (t.modoCor !== H) t.alternarModoCor(H);
return true;
};
t.filtrosAviso = function (E) {
var F = c(), G = a.BimInstPadrao, H = F && F.editarEstado ? F.editarEstado() : null;
if (!E || !G || !H || !b()) { t._avisos = null; t._corVerif = null; z(); return null; }
var I = b().verificar(H.estado, F.familiaAvaliar), J = G.mapaAvisos(I.itens, b().rede(H.estado, F.familiaAvaliar).trechos);
t._avisos = J; t._corVerif = J.mapa; z();
var K = Object.keys(J.mapa).length;
j(K ? "Filtros de aviso: " + K + " peça(s) pintada(s) — " + Object.keys(J.porFiltro).map(function (L) { return G.filtro(L).nome + " " + J.porFiltro[L]; }).join("; ") + "." : "Filtros de aviso: nada a apontar.");
return J;
};
t.alternarVistaInst = function (E) {
var F = c(); if (!F || !F.vistaInstalacoes) return false;
var G = E == null ? !F.vistaInstalacoes() : !!E;
F.vistaInstalacoes(G); t.vistaInst.manual = G; t._pintarBotaoVista(); t._corDaVista(G);
j(G ? "Vista Instalações: arquitetura em cinza translúcido — tubos dentro da parede e sob o piso à vista." : "Vista Instalações desligada: arquitetura opaca.");
return G;
};
t._ifcRef = function () { var E = c(); try { return !!(E && E.ifcReferenciaAberto && E.ifcReferenciaAberto()); } catch (F) { return false; } };
t.aposTracarIfc = function () {
var E = c(); if (!t._ifcRef() || !E || !E.vistaInstalacoes || t.vistaInst.manual === false) return false;
if (!E.vistaInstalacoes()) { E.vistaInstalacoes(true); t._pintarBotaoVista(); t._corDaVista(true); }
try { t.renderPainel(); } catch (F) {}
return true;
};
t._pintarBotaoVista = function () {
try { var E = c(), F = !!(E && E.vistaInstalacoes && E.vistaInstalacoes()); document.querySelectorAll('[data-rv-vb="vista-inst"]').forEach(function (G) { G.setAttribute("aria-pressed", F ? "true" : "false"); }); } catch (G) {}
};
t._barraHidro = function () { try { return !!(a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro()); } catch (E) { return false; } };
t.botaoBarra = function (E, F) {
if (!t.ativo() || !t._barraHidro()) return null;
var G = E("button", "rv-vb"), H = c();
G.type = "button"; G.setAttribute("data-rv-vb", "vista-inst");
G.setAttribute("aria-pressed", H && H.vistaInstalacoes && H.vistaInstalacoes() ? "true" : "false");
G.setAttribute("aria-label", "Vista Instalações"); G.title = "Vista Instalações: paredes, pisos e lajes em cinza translúcido para ver os tubos dentro deles";
G.innerHTML = F("camadas", 14);
G.onclick = function () { t.alternarVistaInst(); };
return G;
};
t.legendaPlanta = function (E) {
t._legenda = !!E;
try { var F = a.Bim2D; if (F && F.plantasAbertas) F.plantasAbertas().forEach(function (G) { F.atualizar(G); }); } catch (G) {}
if (E) j("Legenda de tubulação ligada nas plantas baixas (por sistema e DN).");
};
t.tabela = function () { var E = c(), F = E && E.editarEstado ? E.editarEstado() : null; return F && b() ? b().tabelaPecas(F.estado, E.familiaAvaliar) : null; };
t.esperaConferencia = function (E, F) {
var G = ((E && E.instalacoes && E.instalacoes.trechos) || []).some(function (K) { return K && /^(agua_fria|agua_quente|esgoto|ventilacao|pluvial|industrial|incendio)$/.test(String(K.sistema)); });
function H() { return !!(a.HidCalcUI && a.HidCalcUI.travaDn && a.HidDimensionar && a.HidDnCoerente); }
if (!G || H()) return false;
function I() { o("Não consegui carregar a conferência dos diâmetros: nada foi emitido. Recarregue a página e tente de novo.", "erro"); }
var J = a.Carregar; if (!J || !J.grupo) { I(); return true; }
J.grupo("hidro").then(function () { if (H()) F(); else I(); }, I);
return true;
};
t.baixarXlsx = function () {
var E = c(), F = E && E.editarEstado ? E.editarEstado() : null;
if (t.esperaConferencia(F && F.estado, function () { t.baixarXlsx(); })) return false;
var G = a.HidCalcUI && a.HidCalcUI.travaDn ? a.HidCalcUI.travaDn() : null;
if (G && G.bloqueia) { if (!(a.HidCalcUI.porta && a.HidCalcUI.porta(function () { t.baixarXlsx(); }, "baixar a tabela de peças"))) o(G.texto, "aviso"); return false; }
var H = t.tabela(); if (!H || !H.linhas.length) { o("Nada modelado nas instalações.", "aviso"); return false; }
var I = a.ExcelOrc; if (!I || !I.ensureExcelJS) { o("O gerador de planilha não carregou.", "erro"); return false; }
I.ensureExcelJS(function () {
var J = E && E.editarEstado ? E.editarEstado() : null;
if (t.esperaConferencia(J && J.estado, function () { t.baixarXlsx(); })) return;
var K = a.HidCalcUI && a.HidCalcUI.travaDn ? a.HidCalcUI.travaDn() : null;
if (K && K.bloqueia) { t.baixarXlsx(); return; }
H = t.tabela(); if (!H || !H.linhas.length) return;
var L = new a.ExcelJS.Workbook(), M = L.addWorksheet("Peças MEP");
M.addRow(["Tabela de peças das instalações — OrçaPRO (modelo)"]); M.getRow(1).font = { bold: true, size: 13 };
var N = M.addRow(H.colunas);
N.eachCell(function (O) { O.font = { bold: true, color: { argb: "FFFFFFFF" } }; O.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F2740" } }; O.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; });
H.linhas.forEach(function (O, P) {
var Q = M.addRow([O.categoria, O.tipo, O.sistema, O.nomeSistema, O.tamanho, O.comprimento, O.quantidade, O.unidade, O.codigo || "pendente", O.situacao]);
Q.getCell(6).numFmt = "#,##0.000"; Q.getCell(7).numFmt = "#,##0.000";
if (P % 2) Q.eachCell(function (R) { R.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEFF3F8" } }; });
});
[26, 44, 22, 26, 12, 16, 12, 9, 14, 11].forEach(function (O, P) { M.getColumn(P + 1).width = O; });
M.views = [{ state: "frozen", ySplit: 2 }];
L.xlsx.writeBuffer().then(function (O) {
var P = new Blob([O], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), Q = document.createElement("a");
Q.href = URL.createObjectURL(P); Q.download = "tabela-pecas-instalacoes.xlsx"; document.body.appendChild(Q); Q.click();
setTimeout(function () { URL.revokeObjectURL(Q.href); Q.remove(); }, 1500);
});
});
return true;
};
function C(E) { return '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' + E + ';margin-right:5px"></span>'; }
function D(E) { return E.status === "ok" ? '<span title="' + d(E.descricao) + '">' + d(E.codigo) + "</span>" : '<span class="muted" title="' + d(E.motivo) + '">pendente</span>'; }
t.htmlP12 = function (E, F) {
var G = b(), H = c(), I = "";
if (F.acessorios && F.acessorios.length) {
I += '<b>Acessórios de tubo</b><table class="tbl" data-inst="acessorios" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Acessório</th><th>Tipo</th><th>DN</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
F.acessorios.forEach(function (R) { I += "<tr><td>" + C(G.SISTEMAS[R.sistema].cor) + d(R.nome) + "</td><td>" + d(G.ACESSORIOS[R.acessorio].variantes[R.variante].rot) + "</td><td>" + R.dn + (R.dnSinapi && !/^DN/.test(R.dnSinapi) && R.dnSinapi !== String(R.dn) ? " (" + d(R.dnSinapi) + "\")" : "") + "</td><td>" + R.n + "</td><td>" + D(R.sinapi) + "</td></tr>"; });
I += "</tbody></table>";
}
if (F.dispositivos && F.dispositivos.length) {
I += '<b>Dispositivos elétricos, luminárias e quadros</b><table class="tbl" data-inst="dispositivos" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Item</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
F.dispositivos.forEach(function (R) { var S = Array.isArray(R.composicoes) && R.composicoes.length ? R.composicoes : null; I += "<tr><td>" + d(R.rotulo) + "</td><td>" + (R.aDefinir ? "a definir" : R.quantidade != null ? e(R.quantidade, 2) + " " + d(R.unidade || "un") : R.n) + "</td><td>" + (S ? S.map(function (T) { return D(T) + " × " + (R.n * (T.qtd != null ? T.qtd : 1)); }).join(" + ") : D(R.sinapi)) + "</td></tr>"; });
I += "</tbody></table>";
}
var J = G.sistemas(E.estado, H.familiaAvaliar, G.redeTela ? G.redeTela(E.estado, H.familiaAvaliar) : null);
if (J.lista.length) {
I += '<b>Sistemas</b><table class="tbl" data-inst="sistemas" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Nº</th><th>Nome</th><th>Trechos</th><th>Metros</th></tr></thead><tbody>';
J.lista.forEach(function (R) { I += "<tr><td>" + C(G.SISTEMAS[R.sistema].cor) + d(R.codigo) + "</td><td>" + d(R.nome) + "</td><td>" + R.trechos.length + "</td><td>" + e(R.metros, 2) + "</td></tr>"; });
I += "</tbody></table>";
}
if (t._verif) {
var K = t._verif;
I += '<div data-inst="verificacao" style="font-size:12px;margin:4px 0 10px"><b>Verificar sistemas</b> — ' + (K.total ? K.total + " item(ns), " + K.erros + " erro(s)" : "nada a corrigir") +
'<ul style="margin:4px 0;padding-left:18px">' + K.itens.slice(0, 60).map(function (R, S) {
return '<li data-inst-verif="' + d(R.tipo) + '" style="color:' + (R.gravidade === "erro" ? "var(--vermelho,#b91c1c)" : "var(--amarelo,#b45309)") + '"><b>' + d(R.rotuloTipo) + ":</b> " + d(R.texto) +
(R.ids.length ? ' <button class="btn sm" data-inst="p12-ir" data-id="' + d(R.ids[0]) + '" title="Mostrar no 3D">ver</button>' : "") + t._botaoCorrigir("v", S) + "</li>";
}).join("") + "</ul>" + t._htmlAmbientesCorrigir() + "</div>";
}
if (t._crit && t._crit.trechos) {
var L = t._crit, M = { dura: "var(--vermelho,#b91c1c)", alerta: "var(--amarelo,#b45309)", sugestao: "var(--texto2,#475569)" }, N = { dura: "PROIBIDO", alerta: "Alerta", sugestao: "Sugestão" };
I += '<div data-inst="criterios" style="font-size:12px;margin:4px 0 10px"><b>Critério de projetista</b> — <span data-inst-nota="' + L.nota + '">qualidade do traçado <b>' + L.nota + '/100</b> (' + d(L.conceito) + ")</span>" +
(L.apontamentos.length ? "" : " · nada que um projetista estranharia") + '<ul style="margin:4px 0;padding-left:18px">' + L.apontamentos.slice(0, 60).map(function (R, S) {
return '<li data-inst-crit="' + d(R.regra) + '" style="color:' + M[R.gravidade] + ';margin-bottom:3px"><b>' + N[R.gravidade] + " · " + d(R.titulo) + ":</b> " + d(R.texto) +
' <button class="btn sm" data-inst="crit-ver" data-n="' + S + '" title="Mostrar no 3D">Mostrar no 3D</button>' +
(R.corrigir ? ' <button class="btn sm" data-inst="crit-corrigir" data-n="' + S + '" title="' + d(R.corrigir.texto || "") + '">' + (R.corrigir.tipo === "rt" ? "Decisão do RT" : "Corrigir") + "</button>" : "") +
'<details style="color:var(--texto2,#475569)"><summary>Por quê</summary>' + d(R.porque) + ' <i>Fonte: ' + d(R.fonte) + "</i></details></li>";
}).join("") + "</ul></div>";
}
var O = G.legenda(E.estado);
if (O.length) {
I += '<b>Legenda de tubulação</b><div data-inst="legenda" style="font-size:12px;margin:4px 0 10px">' + O.map(function (R) {
return '<div><span style="display:inline-block;width:22px;height:3px;background:' + R.cor + ';vertical-align:middle;margin-right:6px"></span><b>' + d(R.abrev) + "</b> — " + d(R.nome) + ": " + d(R.tamanhos.join(", ")) + " (" + e(R.metros, 2) + " m)</div>";
}).join("") + "</div>";
}
if (t._tabela) {
var P = G.tabelaPecas(E.estado, H.familiaAvaliar);
I += '<b>Tabela de peças</b><div style="max-height:320px;overflow:auto;margin:4px 0 10px"><table class="tbl" data-inst="tabela-pecas" style="font-size:11.5px"><thead><tr>' + P.colunas.map(function (R) { return "<th>" + d(R) + "</th>"; }).join("") + "</tr></thead><tbody>" +
P.linhas.map(function (R) { return '<tr data-id="' + d(R.id) + '"><td>' + d(R.categoria) + "</td><td>" + d(R.tipo) + "</td><td>" + d(R.sistema) + "</td><td>" + d(R.nomeSistema) + "</td><td>" + d(R.tamanho) + "</td><td>" + (R.comprimento != null ? e(R.comprimento, 3) : "") + "</td><td>" + (R.quantidade != null ? e(R.quantidade, 3) : "") + "</td><td>" + d(R.unidade) + "</td><td" + (R.motivo ? ' title="' + d(R.motivo) + '"' : "") + ">" + d(R.codigo || "pendente") + "</td><td>" + d(R.situacao) + "</td></tr>"; }).join("") +
"</tbody></table></div>";
}
var Q = t._ifcRef() ? !!(H && H.vistaInstalacoes && H.vistaInstalacoes()) : null;
I += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">' +
(Q != null ? '<button class="btn sm' + (Q ? " primary" : "") + '" data-inst="p12-ver-ifc" aria-pressed="' + (Q ? "true" : "false") + '" title="Deixa o IFC aberto (paredes, pisos, terreno, louças e móveis dele) em cinza translúcido para ver os tubos e as conexões por dentro">' + (Q ? "Ver através do IFC: ligado" : "Ver através do IFC") + "</button>" : "") +
'<button class="btn sm" data-inst="p12-verificar">Verificar sistemas</button><button class="btn sm" data-inst="p12-desc">' + (t._desc ? "Ocultar desconexões" : "Mostrar desconexões") + '</button>' +
(a.EletIlumUI ? '<button class="btn sm" data-inst="p12-ilum" title="Ponto de luz, interruptores, eletroduto e fiação da iluminação do ambiente">Ligação da iluminação</button>' : "") +
'<button class="btn sm" data-inst="p12-legenda">' + (t._legenda ? "Tirar a legenda da planta" : "Legenda na planta") + '</button><button class="btn sm" data-inst="p12-tabela">' + (t._tabela ? "Fechar a tabela" : "Tabela de peças") + "</button>" +
(t._tabela ? '<button class="btn sm primary" data-inst="p12-xlsx">Baixar .xlsx</button>' : "") +
(t._barraHidro() ? '<button class="btn sm" data-inst="p12-cores" title="Alterna entre a cor real do material e a cor convencional de cada sistema">' + (t.modoCor === "sistema" ? "Cores: por sistema" : "Cores: do material") + "</button>" : "") +
(t._barraHidro() && a.BimInstPadrao && a.BimInstPadrao.pronto() ? '<button class="btn sm" data-inst="p12-avisos" title="Pinta na cor do filtro de aviso o tubo sem inclinação, a ponta solta e o ponto sem tubo">' + (t._avisos ? "Tirar filtros de aviso" : "Filtros de aviso") + "</button>" : "") + "</div>";
return I;
};
t.cliquePainelP12 = function (E, F) {
if (E === "p12-verificar") { t.verificarSistemas(); return true; }
if (E === "p12-ver-ifc") { t.alternarVistaInst(); t.renderPainel(); return true; }
if (E === "p12-ilum") { if (a.EletIlumUI) a.EletIlumUI.abrir(); return true; }
if (E === "crit-ver") { t.critMostrar(Number(F.getAttribute("data-n"))); return true; }
if (E === "crit-corrigir") { t.critCorrigir(Number(F.getAttribute("data-n"))); return true; }
if (E === "ach-corrigir") { t.corrigirAchado(F.getAttribute("data-k")); return true; }
if (E === "amb-corrigir") { var G = a.HidKitUI; if (G && G.corrigirAmbiente) G.corrigirAmbiente(F.getAttribute("data-id")); return true; }
if (E === "p12-desc") { t.alternarDesconexoes(!t._desc); t.renderPainel(); return true; }
if (E === "p12-cores") { t._modoCorManual = true; t.alternarModoCor(t.modoCor === "sistema" ? "material" : "sistema"); t.renderPainel(); return true; }
if (E === "p12-avisos") { t.filtrosAviso(!t._avisos); t.renderPainel(); return true; }
if (E === "p12-legenda") { t.legendaPlanta(!t._legenda); t.renderPainel(); return true; }
if (E === "p12-tabela") { t._tabela = !t._tabela; t.renderPainel(); return true; }
if (E === "p12-xlsx") { t.baixarXlsx(); return true; }
if (E === "p12-ir") { var H = F.getAttribute("data-id"), I = c(); try { if (I && I.enquadrarUids) I.enquadrarUids(["edit:" + H]); if (a.BimShell) a.BimShell.pintarProps(t.props("edit:" + H)); } catch (J) {} return true; }
return false;
};
t.extrasPaleta = function (E) { var F = t.props(E); return F ? F.secoes : []; };
t.mudarExtra = function (E, F, G) { var H = t.props(E); if (H && typeof H.onMudar === "function") H.onMudar(F, G); };
}
function r(t) {
function u() { return a.BimInstNivel || null; }
function v() { return a.Gestao || null; }
t._nivelFeito = null;
t._ult3d = "3d";
t._vistaAtiva = function () {
var y = v(), z = "3d", A = null;
try { var B = y && y._bimVxEst ? y._bimVxEst() : null; z = (B && B.ativa) || "3d"; A = y && y._bimVxAchar ? y._bimVxAchar(z) : null; } catch (C) { z = "3d"; }
return { id: z, tipo: A && (A.tipo === "2d" || A.tipo === "folha") ? A.tipo : (A && A.tipo === "delim" ? "folha" : "3d"), pv: A && A.pvId ? A.pvId : null };
};
function w(y) {
var z = v(), A = null; try { A = z && z._bimVxAchar ? z._bimVxAchar(y) : null; } catch (B) { A = null; }
return A && A.pvId ? "pv:" + A.pvId : String(y || "3d");
}
function x(y) {
var z = a.Bim2D; if (!z || !z.estado) return t._nivelMem || (t._nivelMem = {});
var A = z.estado(); if (!A.nivel3d || typeof A.nivel3d !== "object" || Array.isArray(A.nivel3d)) { if (!y) return {}; A.nivel3d = {}; }
return A.nivel3d;
}
t.nivelDaVista3d = function (y) { var z = u(), A = x(false)[w(y)]; return z ? z.norm(A, z.padraoVista("3d")) : "alto"; };
t.nivelCena = function () {
var y = t._vistaAtiva(); if (y.tipo === "3d") t._ult3d = y.id;
return t.nivelDaVista3d(t._ult3d);
};
t.nivelDaVista2d = function (y) {
var z = a.BimModeloVista; if (!z || !z.ativo || !z.ativo()) return null;
try { var A = z.estado().vistas[y]; return A ? z.efetivo(A, z.estado()).nivelDetalhe : z.vistaPadrao(/^d2c-/.test(String(y)) ? "corte" : "planta").nivelDetalhe; } catch (B) { return null; }
};
t.nivelAtivo = function () { var y = t._vistaAtiva(); if (y.tipo === "2d") { var z = t.nivelDaVista2d(y.id); if (z) return z; } return t.nivelCena(); };
t.definirNivel3d = function (y, z) {
var A = u(); if (!A || !A.NIVEIS[z]) return false;
x(true)[w(y)] = z;
try { if (a.Bim2D && a.Bim2D._gravar) a.Bim2D._gravar(); } catch (B) {}
t.aplicarNivelCena();
t._pintarBotaoNivel();
j("Nível de detalhe da vista: " + A.NIVEIS[z] + " — " + A.DICAS[z] + ".");
return true;
};
t.aplicarNivelCena = function () {
if (!t._barraHidro()) return false;
var y = t.nivelCena(), z = c();
if (t._nivelFeito === y || !z) return false;
var A = null;
try { A = z.instNivelRefazer ? z.instNivelRefazer() : null; } catch (B) { A = null; }
if (!A || !A.ok) { try { if (z.editarReconstruir) z.editarReconstruir(); } catch (B) {} }
try { a.dispatchEvent(new CustomEvent("bim:nivel-detalhe", { detail: { nivel: y } })); } catch (B) {}
return true;
};
t.aoAtivarVista = function () { t.aplicarNivelCena(); t._pintarBotaoNivel(); };
t.definirNivelAtivo = function (y) {
var z = t._vistaAtiva(), A = u(); if (!A || !A.NIVEIS[y]) return false;
if (z.tipo === "2d" && t.nivelDaVista2d(z.id)) {
try { if (a.Bim2D && a.Bim2D._mudar) a.Bim2D._mudar(z.id, "p6:nd", y); } catch (B) {}
t._pintarBotaoNivel();
j("Nível de detalhe da vista: " + A.NIVEIS[y] + " — " + A.DICAS[y] + ".");
try { if (a.BimShell && a.BimShell.repintarVista) a.BimShell.repintarVista(); } catch (B) {}
return true;
}
return t.definirNivel3d(z.id, y);
};
t.iconeNivel = function (y, z) {
z = z || 14;
var A = '<svg width="' + z + '" height="' + z + '" viewBox="0 0 14 14" aria-hidden="true" focusable="false" data-ico-nivel="' + y + '">' +
'<rect x="1.5" y="1.5" width="11" height="11" fill="#fdfdfd" stroke="#3a3d42" stroke-width="1"/>', B = "", C, D;
if (y === "medio") { for (C = 0; C < 3; C++) for (D = 0; D < 3; D++) if ((C + D) % 2 === 0) B += '<rect x="' + (2 + C * 3.333).toFixed(2) + '" y="' + (2 + D * 3.333).toFixed(2) + '" width="3.33" height="3.33" fill="#6b7076"/>'; }
if (y === "alto") { for (C = 0; C < 5; C++) for (D = 0; D < 5; D++) if ((C + D) % 2 === 0) B += '<rect x="' + (2 + C * 2) + '" y="' + (2 + D * 2) + '" width="2" height="2" fill="#3a3d42"/>'; }
return A + B + "</svg>";
};
t._cssMenuNivel = function () {
if (document.getElementById("rv-css-nivel")) return;
var y = document.createElement("style"); y.id = "rv-css-nivel";
y.textContent = ".rv-menu-nivel{position:fixed;z-index:10050;background:#f5f6f7;border:1px solid #8f959c;box-shadow:2px 2px 4px rgba(0,0,0,.22);padding:2px;min-width:92px;font:12px/1.25 'Segoe UI',Arial,sans-serif;color:#1b1d20}" +
".rv-menu-nivel button{display:flex;align-items:center;gap:7px;width:100%;height:22px;border:1px solid transparent;background:none;padding:0 12px 0 5px;cursor:pointer;color:inherit;font:inherit;text-align:left;border-radius:0}" +
".rv-menu-nivel button:hover,.rv-menu-nivel button:focus-visible{background:#dbe9f7;border-color:#9cc3ea;outline:none}" +
".rv-menu-nivel button[aria-checked=true]{background:#cfe3f6;border-color:#7fb0e2}" +
".rv-menu-nivel .rv-mn-ico{display:inline-flex;width:16px;height:16px;align-items:center;justify-content:center}";
document.head.appendChild(y);
};
t._pintarBotaoNivel = function () {
try {
var y = u(); if (!y) return;
var z = t.nivelAtivo();
document.querySelectorAll('[data-rv-vb="nivel-detalhe"]').forEach(function (A) {
A.innerHTML = t.iconeNivel(z, 14); A.setAttribute("data-nivel", z);
A.title = "Nível de detalhe: " + y.NIVEIS[z] + " (" + y.DICAS[z].toLowerCase() + ")"; A.setAttribute("aria-label", "Nível de detalhe: " + y.NIVEIS[z]);
});
} catch (A) {}
};
t.botaoNivel = function (y) {
if (!t.ativo() || !u() || !t._barraHidro()) return null;
var z = y("button", "rv-vb");
z.type = "button"; z.setAttribute("data-rv-vb", "nivel-detalhe"); z.setAttribute("aria-haspopup", "menu");
z.onclick = function () { t.menuNivel(z); };
setTimeout(function () { t._pintarBotaoNivel(); }, 0);
z.innerHTML = t.iconeNivel("alto", 14);
return z;
};
t._fecharMenuNivel = function () {
if (t._menuNivel && t._menuNivel.parentNode) t._menuNivel.parentNode.removeChild(t._menuNivel);
t._menuNivel = null;
if (t._menuFora) { document.removeEventListener("pointerdown", t._menuFora, true); t._menuFora = null; }
};
t.menuNivel = function (y) {
var z = u(); if (!z) return false;
if (t._menuNivel) { t._fecharMenuNivel(); return false; }
t._cssMenuNivel();
var A = t.nivelAtivo(), B = document.createElement("div");
B.className = "rv-menu-nivel"; B.setAttribute("role", "menu"); B.setAttribute("aria-label", "Nível de detalhe");
var C = "";
z.ORDEM.forEach(function (J) {
C += '<button type="button" role="menuitemradio" aria-checked="' + (J === A ? "true" : "false") + '" data-nivel="' + J + '" title="' + d(z.DICAS[J]) + '">' +
'<span class="rv-mn-ico">' + t.iconeNivel(J, 14) + '</span><span class="rv-mn-tx">' + d(z.NIVEIS[J]) + "</span></button>";
});
B.innerHTML = C;
document.body.appendChild(B);
var D = y && y.getBoundingClientRect ? y.getBoundingClientRect() : { left: 80, bottom: 80, top: 80 };
var E = B.getBoundingClientRect(), F = a.innerWidth || 1200, G = a.innerHeight || 800;
var H = D.top - E.height - 4; if (H < 6) H = Math.min(G - E.height - 6, D.bottom + 4);
B.style.position = "fixed"; B.style.left = Math.max(6, Math.min(D.left, F - E.width - 6)) + "px"; B.style.top = H + "px";
Array.prototype.forEach.call(B.querySelectorAll("button[data-nivel]"), function (J) {
J.onclick = function () { var K = J.getAttribute("data-nivel"); t._fecharMenuNivel(); t.definirNivelAtivo(K); try { if (y) y.focus(); } catch (L) {} };
});
B.addEventListener("keydown", function (J) {
if (J.key === "Escape") { J.preventDefault(); t._fecharMenuNivel(); try { if (y) y.focus(); } catch (M) {} return; }
if (J.key === "ArrowDown" || J.key === "ArrowUp") {
J.preventDefault();
var K = Array.prototype.slice.call(B.querySelectorAll("button")), L = K.indexOf(document.activeElement);
L = J.key === "ArrowDown" ? (L + 1) % K.length : (L - 1 + K.length) % K.length; try { K[L].focus(); } catch (M) {}
}
});
t._menuNivel = B;
t._menuFora = function (J) { if (t._menuNivel && !t._menuNivel.contains(J.target) && J.target !== y && !(y && y.contains(J.target))) t._fecharMenuNivel(); };
document.addEventListener("pointerdown", t._menuFora, true);
var I = B.querySelector('button[aria-checked="true"]') || B.querySelector("button");
try { if (I) I.focus(); } catch (J) {}
return true;
};
t._atalhoNivel = function (y) {
if (!y || !y.altKey || y.ctrlKey || y.metaKey || !t.ativo() || !u()) return;
var z = ({ "1": "baixo", "2": "medio", "3": "alto" })[y.key]; if (!z) return;
var A = y.target, B = A && A.tagName ? A.tagName.toLowerCase() : "";
if (B === "input" || B === "textarea" || B === "select" || (A && A.isContentEditable)) return;
if (!document.querySelector('[data-rv-vb="nivel-detalhe"]')) return;
y.preventDefault(); t.definirNivelAtivo(z);
};
try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", t._atalhoNivel); } catch (y) {}
t.paramNivel3d = function (y) {
var z = u(); if (!z || !t.ativo()) return null;
return { id: "nd3d", rotulo: "Nível de detalhe", tipo: "lista", valor: t.nivelDaVista3d(y), opcoes: z.ORDEM.map(function (A) { return { id: A, rotulo: z.NIVEIS[A] }; }) };
};
}
var s = {
cfg: null,
ativo: function () { try { return !!(a.BimPrevia && BimPrevia.modelador()); } catch (t) { return false; } },
registrarFita: function () {
var t = a.BimRibbon; if (!t) return;
t.SOBRE_MODELADOR = t.SOBRE_MODELADOR || {};
t.SOBRE_MODELADOR.tubo = { emBreve: false, tipo: "alterna", dica: "Tubo de água fria, água quente, esgoto, ventilação ou pluvial: escolha o material e o DN em Propriedades e clique os pontos. Esgoto e pluvial descem pela inclinação, e a cota de saída aparece a cada clique." };
t.SOBRE_MODELADOR.conexao = { emBreve: false, dica: "As conexões saem SOZINHAS onde dois trechos se encontram: joelho 90°/45°, tê, junção, luva e redução, pela geometria e pelo DN. Aqui abre a lista, com a composição SINAPI de cada uma." };
t.SOBRE_MODELADOR.aparelho = { emBreve: false, tipo: "alterna", dica: "Ralo sifonado, ralo seco e caixa sifonada — e as louças da biblioteca RA (bacia, lavatório, chuveiro, caixa d'água) com o ponto de ligação: o tubo que chega no ponto fica ligado." };
t.SOBRE_MODELADOR.eletroduto = { emBreve: false, tipo: "alterna", rotulo: "Eletroduto,\ncaixa e duto", dica: "Eletroduto (corrugado, reforçado, roscável, soldável), caixas 4×2, 4×4 e octogonal, e duto de ar (retangular de chapa ou flexível) — o mesmo jeito de traçar do tubo." };
},
comando: function (t, u, v) {
if (!this.ativo()) { o("Instalações estão na prévia do modelador: abra com ?previa=modelador.", "aviso"); return true; }
if (u && u.ligado === false) { if (c() && c().editarArmar) c().editarArmar(null); this.cfg = null; return true; }
this._G = v || this._G;
if (t === "conexao") { this.abrirPainel(); return true; }
if (t === "tubo") return this.armar("tubo");
if (t === "eletroduto") return this.armar("eletroduto");
if (t === "aparelho") return this.armar("peca", { sistema: "esgoto", peca: "ralo_sifonado" });
return false;
},
_cfgPadrao: function (t, u) {
var v = b(), w = (u && u.sistema) || (t === "eletroduto" ? "eletrica" : (t === "duto" ? "ar" : (t === "eletrocalha" ? "bandeja" : "agua_fria")));
var x = v.SISTEMAS[w], y = v.MATERIAIS[x.material];
var z = { ferramenta: t, sistema: w, material: x.material, dn: y.dn, pn: y.pn || "", classe: y.classe || "", iso: y.iso || "", bitola: y.bitola || "",
larg: y.larg || 0.40, alt: y.alt || 0.25, aplicacao: "", cota: p[w], inclinacao: this.inclinacaoDn(w, y.dn),
peca: (u && u.peca) || (w === "eletrica" ? "caixa_4x2" : "ralo_sifonado"), pecaDn: "", pecaMat: "pvc", alturaPiso: 0.30, dh: 2.50, cotaAuto: !!x.gravidade && this._previaHidro(),
sisEsc: !!(u && u.sistema), dnEsc: 0 };
return z;
},
_aplicarSentido: function (t, u) {
if (!t || !u || !u.gravidade) return;
if (t.sentido === "sobe") this._sobe = true; else if (t.sentido === "desce") this._sobe = false;
},
setaDescida: function (t, u, v, w, x) {
var y = b(), z = y && y.SISTEMAS[v]; if (!z || !z.gravidade || !t || !u) return null;
var A = Math.sqrt(Math.pow(u.x - t.x, 2) + Math.pow(u.z - t.z, 2)); if (!(A > 1e-3)) return null;
var B = f(u.y, 0) - f(t.y, 0);
if (Math.abs(B) / A > 50) return null;
if (Math.abs(B) > 1e-6) return B < 0 ? { de: t, para: u } : { de: u, para: t };
if (!(f(w, 0) > 0)) return null;
return x ? { de: u, para: t } : { de: t, para: u };
},
rotuloTraco: function (t, u) {
var v = this.cfg; if (!v || v.ferramenta === "peca") return null;
var w = b(), x = w && w.SISTEMAS[v.sistema], y = x && x.gravidade ? f(v.inclinacao, 0) : 0;
return { texto: "DN " + v.dn + (y > 0 ? " · " + e(y, 1) + " %" : ""), seta: this.setaDescida(t, u, v.sistema, y, !!this._sobe) };
},
conflitoTraco: function (t, u, v) {
v = v || {}; var w = this.cfg, x = b(), y = a.HidConflito; if (!w || !y || !x || !t || !u || w.ferramenta !== "tubo") return null;
var z = x.SISTEMAS[w.sistema]; if (!z || /^(eletrica|ar|frigorigeno)$/.test(z.grupo || "")) return null;
var A = Math.sqrt(Math.pow(u.x - t.x, 2) + Math.pow(u.z - t.z, 2)), B = !!this._sobe, C = u.y;
if (!v.comY || !isFinite(C)) { C = t.y; if (z.gravidade && f(w.inclinacao, 0) > 0) C = t.y + (B ? 1 : -1) * f(w.inclinacao, 0) / 100 * A; }
var D = { sistema: w.sistema, dn: f(w.dn, 0), material: w.material, p1: { x: t.x, y: t.y, z: t.z }, p2: { x: u.x, y: C, z: u.z } };
var E = this._ctxConflito(); var F = y.avaliar(E, D, { sobe: B });
return F && F.conflitos.length ? F : null;
},
_ctxConflito: function () {
var t = a.HidConflito, u = this._ctx(); if (!t || !t.contextoGuardado || !u || !u.edit || !u.edit.estado) return null;
return t.contextoGuardado(u.edit, u.famAval);
},
_setasPrevia: function (t) {
if (typeof document === "undefined") return;
var u = this, v = c(); if (this._elSetas) this._elSetas.innerHTML = "";
var w = (t || []).filter(function (y) { return y && y.op === "trecho"; }).map(function (y) { return u.setaDescida(y.p1, y.p2, y.sistema, 0, false); }).filter(function (y) { return y; });
if (!w.length || !v || !v.telaDe) { if (this._elSetas) this._elSetas.style.display = "none"; return; }
if (!this._elSetas) { this._elSetas = document.createElement("div"); this._elSetas.className = "bim-inst-setas"; this._elSetas.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:41;pointer-events:none"; document.body.appendChild(this._elSetas); }
this._elSetas.style.display = "";
w.forEach(function (y) {
var z = document.createElement("span"); z.setAttribute("data-seta-descida", "1"); z.textContent = "\u279c";
z.style.cssText = "position:absolute;font:700 16px/16px sans-serif;color:#b0413e;text-shadow:0 0 3px #fff;margin:-8px 0 0 -8px";
z._s = y; u._elSetas.appendChild(z);
});
var x = function () {
if (!u._ligacao || !u._elSetas || !u._elSetas.children.length) { if (u._elSetas) u._elSetas.style.display = "none"; return; }
[].slice.call(u._elSetas.children).forEach(function (y) {
var z = y._s, A = v.telaDe(z.de.x, z.de.y, z.de.z), B = v.telaDe(z.para.x, z.para.y, z.para.z);
if (!A || !B || A.atras || B.atras) { y.style.display = "none"; return; }
var C = Math.atan2(B.y - A.y, B.x - A.x) * 180 / Math.PI;
y.style.display = ""; y.style.left = ((A.x + B.x) / 2) + "px"; y.style.top = ((A.y + B.y) / 2) + "px"; y.style.transform = "rotate(" + C + "deg)"; y.setAttribute("data-ang", String(Math.round(C)));
});
if (typeof requestAnimationFrame === "function") requestAnimationFrame(x);
};
x();
},
armada: function () {
var t = c(), u = t && t._volEstado ? t._volEstado() : null;
return !!(u && u.on && (u.sub === "inst" || (u.sub === "familia" && this._famInst)));
},
sairDaFerramenta: function () {
if (!this.armada()) return false;
var t = c();
try { t.editarArmar(null); } catch (u) {}
this.aoSub(null);
j("Ferramenta encerrada. Clique seleciona.");
return true;
},
aoSub: function (t) {
if (t === "inst") return;
this._interligar = null; this._incHerdada = null; this._ref = null;
if (t !== "familia") this._famInst = false;
var u = !!this.cfg; this.cfg = null;
try {
var v = a.BimRibbon, w = false;
if (v && v.setAtivo) ["tubo", "aparelho", "eletroduto", "eletrocalha", "acessorio-tubo", "linha-ref"].forEach(function (y) { if (v.ativo && v.ativo(y) && v.comando && v.comando(y)) { v.setAtivo(y, false); w = true; } });
if (w && a.BimShell && BimShell.pintarFita) BimShell.pintarFita();
} catch (y) {}
try {
var x = a.BimShell;
if (u && this._esqProps && x && x.pintarProps && x._estado && x._estado.props === this._esqProps) x.pintarProps(null);
this._esqProps = null;
} catch (y) {}
},
armar: function (t, u) {
var v = b(), w = c(); if (!v || !w || !w.editarArmar) { o("O visualizador 3D ainda não abriu.", "aviso"); return false; }
var x = this.cfg;
this._interligar = null;
if (x && this._incHerdada != null) { x.inclinacao = this._incHerdada; } this._incHerdada = null;
this.cfg = this._cfgPadrao(t === "acessorio" || t === "conexao-manual" || t === "linha-ref" ? "tubo" : t, u);
this._ref = null;
if (t === "linha-ref") { this.cfg.ferramenta = "linha-ref"; var y = (u && u.sistema) || (x && x.sistema) || "esgoto"; if (this.cfg.sistema !== y) this.mudarCfg("i:sistema", y);
if (u && u.perfil && u.eletrico) { var z = a.EleEnterrada; if (!z) { o("O motor do perfil elétrico não carregou.", "erro"); return false; } this.cfg.perfil = { ele: 1, dn: z.PADRAO.dn, prof: z.PADRAO.prof }; }
else if (u && u.perfil) { var A = a.HidPerfil; if (!A) { o("O motor do perfil não carregou.", "erro"); return false; } this.cfg.perfil = { dn: A.PADRAO.dn, prof: A.PADRAO.prof, decl: A.minimoDe(A.PADRAO.dn) }; } }
if (t === "acessorio") { this.cfg.ferramenta = "acessorio"; this.cfg.famId = (u && u.famId) || "ra-registro-gaveta"; this.cfg.tipoId = (u && u.tipoId) || ""; }
if (t === "conexao-manual") { this.cfg.ferramenta = "conexao-manual"; this.cfg.tipoConexao = (u && u.tipo) || ""; this.cfg.matConexao = (u && u.material) || ""; }
if (x && t === "tubo" && x.ferramenta === "tubo") { ["sistema", "material", "dn", "pn", "classe", "iso", "cota", "cotaAuto", "inclinacao", "aplicacao", "angulo", "sentido"].forEach(function (D) { this.cfg[D] = x[D]; }, this); }
if (u && u.sistema && t === "tubo" && this.cfg.sistema !== u.sistema) this.mudarCfg("i:sistema", u.sistema);
this._eleDe = null; this._eleGancho2d();
w.editarArmar("inst", {});
try {
var B = a.BimRibbon, C = t === "peca" ? (this.cfg.sistema === "eletrica" ? "eletroduto" : "aparelho") : (t === "acessorio" ? "acessorio-tubo" : this.cfg.perfil ? "" : t);
if (B) { ["tubo", "aparelho", "eletroduto", "eletrocalha", "acessorio-tubo", "linha-ref"].forEach(function (D) { if (B.comando && B.comando(D)) B.setAtivo(D, D === C); }); if (a.BimShell && BimShell.pintarFita) BimShell.pintarFita(); }
} catch (D) {}
this._planoCota();
this.pintarProps();
this.dica();
return true;
},
automatico: function () {
var t = this.cfg; if (!t || t.ferramenta !== "tubo" || t.sisEsc || !this._previaHidro() || !a.HidMao || !a.HidMao.herdar) return false;
var u = this._ctx(); return !(u && u.edit && u.edit.p1);
},
_filtroSis: function () { var t = this.automatico(); return { sistema: t ? null : this.cfg.sistema, sistemas: t ? a.HidMao.sistemasTubo() : null, prefere: t ? this.cfg.sistema : null }; },
_agarrarQualquer: function (t, u, v, w) {
var x = this, y = this.cfg, z = null;
[y.sistema].concat(a.HidMao.sistemasTubo().filter(function (A) { return A !== y.sistema; })).forEach(function (A) {
var B = x.agarrar(t, u, v, A, 0.05, w, null); if (!B) return;
var C = Math.hypot(B.x - v.x, B.z - v.z); if (!z || C < z.d - 1e-6) z = { alvo: B, sistema: A, d: C };
});
return z;
},
_herdarTubo: function (t, u, v) {
var w = this.cfg, x = a.HidMao, y = x && x.herdar ? x.herdar(t, u, v, w, w.dnEsc) : null; if (!y) return "";
var z = b(), A = y.sistema !== w.sistema, B = w.dn;
["sistema", "material", "dn", "pn", "classe", "iso"].forEach(function (D) { w[D] = y[D]; });
var C = z.SISTEMAS[w.sistema];
if (A) { if (p[w.sistema] != null) w.cota = p[w.sistema]; w.aplicacao = ""; w.cotaAuto = !!C.gravidade; }
if (C.gravidade && (A || B !== w.dn)) w.inclinacao = this.inclinacaoDn(w.sistema, w.dn);
return y.trecho == null ? (A ? " " + C.nome + "." : "") : " " + C.nome + ", " + z.MATERIAIS[w.material].nome + ", DN " + w.dn + (y.aviso ? " ⚠ " + y.aviso : (w.dnEsc === w.dn ? " (o que você escolheu)" : "")) + ".";
},
cotaMostrada: function () {
var t = this._ctx(), u = t && t.edit;
return u && u.p1 && this.cfg && this.cfg.ferramenta === "tubo" && this._previaHidro() ? Math.round((u.p1.y - this._baseEmCurso(u)) * 1000) / 1000 : this.alturaTrabalho(false);
},
dnsLista: function () {
var t = this.cfg, u = b(), v = u.MATERIAIS[t.material], w = m(v && v.dns).slice();
if (this.automatico()) ["agua_fria", "esgoto", "pluvial"].forEach(function (x) { m(u.MATERIAIS[u.SISTEMAS[x].material].dns).forEach(function (y) { if (w.indexOf(y) < 0) w.push(y); }); });
return w.sort(function (x, y) { return x - y; });
},
escolhasTubo: function () {
var t = this.cfg, u = b(), v = this._ctx(), w = !(v && v.edit && v.edit.p1) && this._previaHidro(), x = { id: "auto", rotulo: "Do tubo clicado" };
return { solto: w,
sistema: { valor: w && !t.sisEsc ? "auto" : t.sistema, opcoes: (w ? [x] : []).concat(["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"].concat(/^(agua_fria|agua_quente|esgoto|ventilacao|pluvial)$/.test(t.sistema) ? [] : [t.sistema]).map(function (y) { return { id: y, rotulo: u.SISTEMAS[y].nome }; })) },
dn: { valor: w && !t.dnEsc ? "auto" : String(w ? t.dnEsc : t.dn), opcoes: (w ? [x] : []).concat(this.dnsLista().map(function (y) { return { id: String(y), rotulo: "DN " + y }; })) } };
},
aoFimTraco: function () {
if (this._eleDe) { this._eleDe = null; this._eleUlt = null; this.eleNaCaixa = false; this._eleDesenhar(null); }
var t = this, u = this.cfg; if (!u || u.ferramenta !== "tubo") return;
setTimeout(function () { var v = t._ctx(); if (t.cfg === u && v && v.edit && !v.edit.p1) t.pintarProps(); }, 0);
},
dica: function () {
var t = this.cfg; if (!t) return;
var u = b(), v = u.SISTEMAS[t.sistema];
var w;
if (t.ferramenta === "acessorio") w = this.dicaAcessorio();
else if (t.ferramenta === "conexao-manual") w = this.dicaConexaoManual();
else if (t.ferramenta === "linha-ref") w = this.dicaLinhaRef();
else if (t.ferramenta === "peca") w = u.PECAS[t.peca].nome + ": clique onde colocar" + (v.grupo === "eletrica" ? " (altura do piso em Propriedades)" : " (no piso)") + ". Esc encerra.";
else if (!this._previaHidro()) w = v.nome + " " + (u.MATERIAIS[t.material] && u.MATERIAIS[t.material].secao === "retangular" ? Math.round(t.larg * 100) + "×" + Math.round(t.alt * 100) + " cm" : "DN " + t.dn) +
": clique o INÍCIO e os pontos seguintes (cota inicial " + e(t.cota, 2) + " m" + (v.gravidade ? (t.sentido === "sobe" ? ", subindo " : ", descendo ") + e(t.inclinacao, 2) + "%" : "") + "). Clique num ponto de aparelho, na ponta ou no meio de outro tubo para ligar. Esc encerra.";
else w = v.nome + " " + (u.MATERIAIS[t.material] && u.MATERIAIS[t.material].secao === "retangular" ? Math.round(t.larg * 100) + "×" + Math.round(t.alt * 100) + " cm" : "DN " + t.dn) +
": clique o INÍCIO e os pontos seguintes (altura de trabalho " + e(this.alturaTrabalho(false), 2) + " m do nível" + (t.cotaAuto && v.gravidade ? " — automática, logo abaixo do piso" : "") + (v.gravidade ? ", inclinação " + e(t.inclinacao, 2) + "%" : "") + "; o traço anda a 90° e 45°" + (t.angulo === "livre" ? " — ÂNGULO LIVRE ligado" : "") + "). Clique num ponto de aparelho, num tubo vertical, na ponta ou no meio de outro tubo para ligar. Esc encerra.";
if (this._eleLigado()) w += " Entre duas caixas ou tomadas, o eletroduto vai " + this._nomeCaminho().toLowerCase() + " (Propriedades › Caminho).";
j(w);
try { var x = this._ctx(); if (x) x.hint(w); } catch (y) {}
},
_ctx: function () { var t = c(); return t && t._instCtx ? t._instCtx() : null; },
_planoCota: function () {
var t = this._ctx(), u = this.cfg; if (!t || !u || t.edit.p1) return;
t.edit.instY = this.planoY(t.edit.base || 0);
},
planoY: function (t) {
var u = this.cfg, v = b(); t = t || 0; if (!u || !v) return t;
if (u.ferramenta === "peca") return v.PECAS[u.peca].sistemas[0] === "eletrica" ? (u.peca === "caixa_octogonal" ? t + f(u.cota, 2.75) : t + f(u.alturaPiso, 0.3)) : t;
return t + this.alturaTrabalho(false);
},
COBRIMENTO: 0.02,
alturaTrabalho: function (t) {
var u = this.cfg, v = b(); if (!u) return 0;
var w = v && v.SISTEMAS[u.sistema];
if (!u.cotaAuto || !w || !w.gravidade || u.ferramenta === "peca") return f(u.cota, 0);
if (t) return f(p[u.sistema], -0.3);
return h(-(this.COBRIMENTO + f(u.dn, 100) / 2000));
},
_nivelTraco: function (t, u, v) {
var w = a.HidPavimentos, x = a.BimEdit, y = [];
try { y = x && x.niveisAtuais ? x.niveisAtuais() || [] : []; } catch (D) { y = []; }
var z = null, A = w && w.K ? w.K.tolDy : 0.01;
(y || []).forEach(function (D) { if (D && isFinite(+D.elevacao) && Math.abs(+D.elevacao - v) <= A) z = z || D; });
var B = z ? String(z.nome || "Nível") : "da vista";
this._baseTraco = null;
var C = null; try { C = w && w.nivelDaPeca ? w.nivelDaPeca(t, u, y) : null; } catch (D) { C = null; }
if (C && Math.abs(C.cota - v) > A) {
this._baseTraco = { cota: C.cota, nome: C.nome };
return { base: C.cota, aviso: " ⚠ A vista ativa é «" + B + "» (" + e(v, 2) + " m), mas a peça está em «" + C.nome + "» (" + e(C.cota, 2) + " m): o traço usa o nível da peça." };
}
if (!u && z && w && w.K && w.K.foraDosNiveis && w.K.foraDosNiveis.test(String(z.nome || "")))
return { base: v, aviso: " ⚠ A vista ativa é «" + B + "» (" + e(v, 2) + " m): o ponto solto nasce nessa cota. Para a instalação de um pavimento, abra a planta dele ou comece no ponto da peça." };
return { base: v, aviso: "" };
},
_baseEmCurso: function (t) { return this._baseTraco && t && t.p1 ? this._baseTraco.cota : (t && t.base) || 0; },
_proxId: function (t, u) {
var v = 0, w = new RegExp("^" + t + "(\\d+)$");
(u || []).forEach(function (y) { var z = w.exec(String(y && y.id || "")); if (z) v = Math.max(v, parseInt(z[1], 10)); });
this._seq = this._seq || {};
var x = Math.max(v, this._seq[t] || 0) + 1; this._seq[t] = x;
return t + x;
},
agarrar: function (t, u, v, w, x, y, z) {
var A = b(); x = x || 0.15;
if (!v || !t) return null;
function B(J) { var K = J.x - v.x, L = J.z - v.z; return Math.sqrt(K * K + L * L); }
function C(J) { return !!z && Math.abs(J.x - z.x) + Math.abs(J.z - z.z) <= A.TOL + 1e-6 && (J.y == null || z.y == null || Math.abs(J.y - z.y) <= A.TOL + 1e-6); }
var D = null, E = x;
function F(J, K, L) { if (C(J)) return; if (K <= E + 1e-9 && (!D || L < D.prio || (L === D.prio && K < E))) { D = J; D.prio = L; E = K; } }
A.conectoresDoEstado(t, u).forEach(function (J) { if (J.sistema === w) F({ tipo: "aparelho", x: J.x, y: J.y, z: J.z, dn: J.dn, nome: J.nome, famInst: J.famInst, parede: J.parede || null, dirTubo: J.dirTubo || null, papel: J.papel || null, cabe: J.cabe === 1 && J.pecaCabe === 1 ? 1 : 0 }, B(J), 0); });
var G = t.instalacoes || { trechos: [], pecas: [] };
function H(J) { return !!z && (C(J.p1) || C(J.p2)); }
G.trechos.forEach(function (J) {
if (J.sistema !== w || H(J)) return;
var K = Math.abs(J.p1.x - J.p2.x) < 1e-6 && Math.abs(J.p1.z - J.p2.z) < 1e-6, L = Math.min(J.p1.y, J.p2.y), M = Math.max(J.p1.y, J.p2.y);
if (K && y != null && isFinite(y) && y > L + A.TOL && y < M - A.TOL) { F({ tipo: "vertical", x: J.p1.x, y: h(y), z: J.p1.z, dn: J.dn, trecho: J.id }, B(J.p1), 1); return; }
[J.p1, J.p2].forEach(function (N) { F({ tipo: "ponta", x: N.x, y: N.y, z: N.z, dn: J.dn, trecho: J.id }, B(N), 1); });
});
G.pecas.forEach(function (J) { if (J.sistema === w) F({ tipo: "peca", x: J.x, y: J.y, z: J.z, peca: J.peca, id: J.id, hub: J.hub || null }, B(J), 2); });
if (!D) G.trechos.forEach(function (J) {
if (J.sistema !== w || J.vertical || H(J)) return;
var K = J.p2.x - J.p1.x, L = J.p2.z - J.p1.z, M = K * K + L * L; if (!(M > 0)) return;
var N = ((v.x - J.p1.x) * K + (v.z - J.p1.z) * L) / M; if (N <= 0.02 || N >= 0.98) return;
var O = { x: J.p1.x + K * N, y: J.p1.y + (J.p2.y - J.p1.y) * N, z: J.p1.z + L * N };
if (!(A.SISTEMAS[w] && A.SISTEMAS[w].gravidade) && y != null && isFinite(y) && Math.abs(O.y - y) > 0.30) return;
F({ tipo: "meio", x: h(O.x), y: h(O.y), z: h(O.z), dn: J.dn, trecho: J.id }, B(O), 3);
});
if (D && D.tipo === "ponta") {
var I = m(G.pecas).filter(function (J) { var K = A.PECAS[J.peca]; return J.sistema === w && K && /^(caixa_sifonada|ralo_|caixa_inspecao)/.test(J.peca) && Math.hypot(J.x - D.x, J.z - D.z) <= f(K.captura, 0) + A.TOL; })[0];
if (I) D = { tipo: "peca", x: I.x, y: I.y, z: I.z, peca: I.peca, id: I.id, hub: I.hub || null, prio: 2 };
}
return D;
},
agarrarTomadaVent: function (t, u) {
var v = b(), w = 0.15; this._avisoTomada = ""; if (!v || !t || !u) return null;
var x = ((t.instalacoes || {}).trechos || []).filter(function (K) { return K && K.sistema === "esgoto" && K.p1 && K.p2; });
function y(K) { var L = K.p2.x - K.p1.x, M = K.p2.y - K.p1.y, N = K.p2.z - K.p1.z, O = Math.sqrt(L * L + M * M + N * N); return O > 0 && Math.sqrt(L * L + N * N) <= 0.05 * O; }
function z(K, L) { return Math.sqrt((K.x - L.x) * (K.x - L.x) + (K.z - L.z) * (K.z - L.z)); }
function A(K, L) { return Math.sqrt((K.x - L.x) * (K.x - L.x) + (K.y - L.y) * (K.y - L.y) + (K.z - L.z) * (K.z - L.z)); }
var B = this, C = null;
function D(K) { if (!K.predio) return false; C = C || K; return true; }
var E = null;
x.forEach(function (K) {
if (y(K)) {
var L = K.p1.y >= K.p2.y ? K.p1 : K.p2, M = z(L, u);
if (M <= w && D(K)) return;
if (M <= w && (!E || M < E.d)) E = { modo: "topo", t: K, q: L, d: M };
return;
}
var N = K.p2.x - K.p1.x, O = K.p2.z - K.p1.z, P = N * N + O * O; if (!(P > 1e-9)) return;
var Q = ((u.x - K.p1.x) * N + (u.z - K.p1.z) * O) / P; if (Q <= 0.02 || Q >= 0.98) return;
var R = { x: K.p1.x + N * Q, y: K.p1.y + (K.p2.y - K.p1.y) * Q, z: K.p1.z + O * Q }, S = z(R, u);
if (S <= w && (!E || S < E.d)) E = { modo: "corpo", t: K, q: R, d: S };
});
var F = function () { if (C) B._avisoTomada = " O tubo de queda " + C.id + " é do prédio (Projeto): a ventilação dele já sai do Projeto — a tomada não é feita nele."; return null; };
if (!E) return F();
if (E.modo === "corpo") return { tipo: "tomada", modo: "corpo", x: h(E.q.x), y: i(E.q.y), z: h(E.q.z), dn: Number(E.t.dn) || 0, trecho: E.t.id };
var G = E.t, H = E.q, I = [G], J = true;
while (J) {
J = false;
x.forEach(function (K) {
if (J || !G || I.indexOf(K) >= 0 || !y(K)) return;
var L = K.p1.y <= K.p2.y ? K.p1 : K.p2, M = L === K.p1 ? K.p2 : K.p1;
if (A(L, H) <= v.TOL + 1e-6 && M.y > H.y + 1e-6) { if (D(K)) { J = false; G = null; return; } G = K; H = M; I.push(K); J = true; }
});
if (!G) return F();
}
return { tipo: "tomada", modo: "topo", x: H.x, y: H.y, z: H.z, dn: Number(G.dn) || 0, trecho: G.id };
},
alvoSobreLouca: function (t, u, v, w) {
var x = b(); if (!x || !t || !v || !x.volumesFamilias || !x.conectoresDoEstado) return null;
var y = [], z = []; try { y = x.volumesFamilias(t, u); z = x.conectoresDoEstado(t, u); } catch (E) { return null; }
var A = 0.02, B = null;
var C = isFinite(Number(v.y));
y.forEach(function (E) {
var F = v.x - E.cx, G = v.z - E.cz, H = F * E.ux + G * E.uz, I = -F * E.uz + G * E.ux;
if (Math.abs(H) > E.hl + A || Math.abs(I) > E.hw + A) return;
var J = E.hl * E.hw;
m(z).forEach(function (K) {
if (String(K.famInst) !== String(E.id) || K.sistema !== w) return;
var L = Math.hypot(K.x - v.x, K.z - v.z, C ? (K.y - v.y) * 0.5 : 0);
if (!B || J < B.area - 1e-9 || (Math.abs(J - B.area) <= 1e-9 && L < B.d)) B = { area: J, d: L, k: K };
});
});
if (!B) return null;
var D = B.k;
return { tipo: "aparelho", x: D.x, y: D.y, z: D.z, dn: D.dn, nome: D.nome, famInst: D.famInst, parede: D.parede || null, corpo: true };
},
_caminhoElet: "teto",
caminhoElet: function () { return this._caminhoElet === "parede" ? "parede" : "teto"; },
_nomeCaminho: function (t) { return (t || this.caminhoElet()) === "parede" ? "Pela parede" : "Por cima (teto)"; },
_eleLigado: function () { var t = this.cfg; return !!(a.EleManual && t && t.ferramenta === "eletroduto" && t.sistema === "eletrica" && this._previaHidro()); },
_eleAchar: function (t, u, v) {
var w = a.EleManual, x = c();
if (v && v._alvo) { var y = w.pontaDe(t, v._alvo, 0.12); if (y) return y; }
if (v && isFinite(v.clientX) && x && x.telaDe) {
var z = null;
t.forEach(function (A) {
var B = x.telaDe(A.p[0], A.p[1], A.p[2]); if (!B || B.atras) return;
var C = x.telaDe(A.p[0], A.p[1] + 0.07, A.p[2]), D = Math.max(18, C ? Math.sqrt((C.x - B.x) * (C.x - B.x) + (C.y - B.y) * (C.y - B.y)) : 18);
var E = Math.sqrt((B.x - v.clientX) * (B.x - v.clientX) + (B.y - v.clientY) * (B.y - v.clientY));
if (E <= D && (!z || E < z.d)) z = { P: A, d: E };
});
return z ? z.P : null;
}
return u ? w.pontaDe(t, { x: u.x, z: u.z }, 0.15) : null;
},
_elePlano: function (t, u, v, w) {
var x = this.cfg;
return a.EleManual.plano({ estado: t.edit.estado, avaliar: t.famAval, de: u, para: v, caminho: w || this.caminhoElet(), dn: x.dn, material: x.material, prefixo: "elm-" + Date.now().toString(36) });
},
_eleDeAqui: function (t) { return { id: t.fam.length ? t.fam[0] : t.id, p: { x: t.p[0], y: t.p[1], z: t.p[2] } }; },
eleClique: function (t, u, v) {
if (!this._eleLigado() || !t || !t.edit || (v && (v._ensaio || v._forcar || v._doConector || v._eleLivre))) return false;
var w = t.edit, x = a.EleManual; if (this._eleDe && !w.p1) this._eleDe = null;
if (!w.estado || (w.p1 && !this._eleDe)) return false;
var y = x.pontas(w.estado, t.famAval), z = this._eleAchar(y, u, v);
var A = v ? { clientX: v.clientX, clientY: v.clientY, shiftKey: !!v.shiftKey, altKey: !!v.altKey, _planta: v._planta, _corte: v._corte } : {};
if (!w.p1) {
if (!z) return false;
var B = this._eleDeAqui(z); B.clique = { p: u ? { x: u.x, y: u.y, z: u.z } : B.p, ev: A };
t.inicio(B.p); this._eleDe = B;
t.hint("Saindo da caixa. Caminho: " + this._nomeCaminho() + " (a tecla C troca). Clique a outra caixa, tomada ou interruptor; Esc cancela.");
this.pintarProps();
return true;
}
var C = x.pontaDe(y, { id: this._eleDe.id }, 0.12);
if (!C) { this._eleFim(t); return false; }
if (!z) {
var D = this._eleDe.clique || { p: this._eleDe.p, ev: {} }, E = w.base || 0;
this._eleFim(t);
var F = this.agarrar(w.estado, t.famAval, D.p, this.cfg.sistema, null, E + this.alturaTrabalho(true), null);
this.clique(t, D.p, { _forcar: true, _eleLivre: true, _alvo: F });
if (t.edit.p1) { var G = {}; Object.keys(v || {}).forEach(function (M) { G[M] = v[M]; }); G.clientX = v && v.clientX; G.clientY = v && v.clientY; G._eleLivre = true; this.clique(t, u, G); }
return true;
}
if (z.id === C.id) { t.hint("É a mesma caixa: clique na outra ponta, ou Esc."); return true; }
var H = this.caminhoElet(), I = this._elePlano(t, C, z, H);
if (!I.ok) {
var J = "Não dá para ir " + this._nomeCaminho(H).toLowerCase() + ": " + I.motivo + ".";
if (I.porCima && typeof a.confirm === "function" && a.confirm(J + "\n\nFazer este eletroduto por cima (pelo teto)?")) { H = "teto"; I = this._elePlano(t, C, z, H); }
if (!I.ok) { t.hint(J + " Nada foi criado."); j(J); return true; }
}
this._eleDesenhar(null);
t.op({ op: "lote", id: "elm-lote-" + Date.now().toString(36), origem: "ele-manual", pedido: "Eletroduto à mão entre duas caixas", ops: I.ops });
var K = this._eleDeAqui(z); this._eleDe = null;
t.inicio(K.p); this._eleDe = K; t.marcar();
var L = "Eletroduto criado " + this._nomeCaminho(H).toLowerCase() + ": " + e(I.comprimento, 2) + " m" + (I.curvas ? ", " + I.curvas + (I.curvas > 1 ? " curvas" : " curva") : "") + "." + (I.avisos.length ? " ⚠ " + I.avisos.join("; ") + "." : "") + " Clique a próxima caixa para continuar, ou Esc.";
t.hint(L); j(L); this.pintarProps();
return true;
},
_eleFim: function (t) { this._eleDe = null; this._eleUlt = null; this.eleNaCaixa = false; this._eleDesenhar(null); if (t && t.fim) t.fim(); },
_eleDesenhar: function (t) {
var u = [], v = c(), w;
for (w = 1; t && w < t.length; w++) u.push({ a: { x: t[w - 1][0], y: t[w - 1][1], z: t[w - 1][2] }, b: { x: t[w][0], y: t[w][1], z: t[w][2] }, sistema: "eletrica" });
try { if (v && v.sugestaoInst && (u.length || this._eleRota)) v.sugestaoInst(u.length ? u : null); } catch (x) {}
this._eleRota = u.length ? t : null;
if (!t && typeof document !== "undefined") Array.prototype.forEach.call(document.querySelectorAll("g.ele-man"), function (x) { x.parentNode.removeChild(x); });
},
_elePrevia: function (t, u, v) {
var w = a.EleManual, x = w.pontas(t.edit.estado, t.famAval), y = w.pontaDe(x, { id: this._eleDe.id }, 0.12), z = this._eleAchar(x, u, v);
if (!y || !z || z.id === y.id) { this._eleDesenhar(null); return false; }
var A = this._elePlano(t, y, z);
if (!A.ok) { this._eleDesenhar(null); j(this._nomeCaminho() + " não dá: " + A.motivo + ". Clique para ver a opção por cima, ou tecla C."); return true; }
this._eleDesenhar(A.pontos);
j(this._nomeCaminho() + " · " + e(A.comprimento, 2) + " m" + (A.curvas ? " · " + A.curvas + (A.curvas > 1 ? " curvas" : " curva") : "") + ". Clique para criar (C troca o caminho).");
return true;
},
eleMover: function (t) {
this.eleNaCaixa = false;
var u = this._eleDe ? this._ctx() : null;
if (!u || !u.edit || !u.edit.p1 || !this._eleLigado()) { if (this._eleDe && u && u.edit && !u.edit.p1) { this._eleDe = null; this._eleDesenhar(null); } return false; }
this._eleUlt = { e: { clientX: t.clientX, clientY: t.clientY } };
this.eleNaCaixa = this._elePrevia(u, null, this._eleUlt.e);
return this.eleNaCaixa;
},
eleMover2d: function (t, u) {
var v = this._eleDe ? this._ctx() : null, w = a.Bim2D, x = a.BimInstCon, y = w && w._cache ? w._cache[t] : null;
if (typeof document !== "undefined") Array.prototype.forEach.call(document.querySelectorAll("g.ele-man"), function (F) { F.parentNode.removeChild(F); });
if (!v || !v.edit || !v.edit.p1 || !this._eleLigado() || !y || !y.svg || !u || !x) return;
var z = w.def ? w.def(t) : null; if (!z) return;
var A = z.tipo === "planta" ? { x: u[0], z: u[1] } : x.doDesenho(z, { x: u[0], y: u[1] }); if (!A) return;
this._eleUlt = { id: t, p: u };
if (!this._elePrevia(v, A, null) || !this._eleRota) return;
var B = "http://www.w3.org/2000/svg", C = document.createElementNS(B, "g"), D = "";
C.setAttribute("class", "ele-man"); C.setAttribute("pointer-events", "none");
this._eleRota.forEach(function (F, G) { var H = x.noDesenho(z, { x: F[0], y: F[1], z: F[2] }); if (H) D += (G ? "L" : "M") + h(H.x) + " " + h(H.y); });
var E = document.createElementNS(B, "path"); E.setAttribute("d", D); E.setAttribute("fill", "none"); E.setAttribute("stroke", "#b91c1c"); E.setAttribute("stroke-width", "2"); E.setAttribute("stroke-dasharray", "7 4"); E.setAttribute("vector-effect", "non-scaling-stroke");
C.appendChild(E); y.svg.appendChild(C);
},
_eleRefazerPrevia: function () {
var t = this._eleUlt; if (!t || !this._eleDe) return;
if (t.e) this.eleMover(t.e); else this.eleMover2d(t.id, t.p);
},
_teclaCaminho: function (t) {
var u = s; if (!t || (t.key !== "c" && t.key !== "C") || t.ctrlKey || t.metaKey || t.altKey || !u._eleDe || !u._eleLigado()) return;
var v = t.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(v.tagName || "") || v.isContentEditable) return;
var w = u._ctx(); if (!w || !w.edit || !w.edit.p1) return;
t.preventDefault(); t.stopImmediatePropagation();
u.mudarCfg("i:caminho", u.caminhoElet() === "parede" ? "teto" : "parede"); u.pintarProps();
},
_eleGancho2d: function () {
var t = a.BimPlantaModelar, u = this; if (!t || !t.mover2d || t._eleManEmb) return;
var v = t.mover2d; t._eleManEmb = true;
t.mover2d = function (w, x, y) { var z = v.apply(this, arguments); try { if (u._eleDe) u.eleMover2d(w, y); } catch (A) {} return z; };
},
infoCaminho: function (t) {
var u = c(), v = a.EleManual; if (!v || !u || !u.editarEstado) return null;
var w = String(t).replace(/^edit:/, ""), x = u.editarEstado(); if (!x) return null;
var y = ((x.estado.instalacoes || {}).trechos || []).filter(function (B) { return String(B.id) === w && B.sistema === "eletrica"; })[0]; if (!y) return null;
var z = u.familiaVersao ? u.familiaVersao() : null, A = this._caminhosDe; if (!A || A.estado !== x.estado || A.vF !== z) A = this._caminhosDe = { estado: x.estado, vF: z, d: {} };
return v.caminhoDe(x.estado, function (B, C, D) { return u.familiaAvaliar(B, C, D); }, w, A.d);
},
trocarCaminho: function (t, u) {
var v = c(), w = a.EleManual; if (!w || !v || !v.editarEstado || !v.editarLote) return false;
var x = String(t).replace(/^edit:/, ""), y = v.editarEstado(); if (!y) return false;
this._caminhoElet = u === "parede" ? "parede" : "teto";
var z = this.infoCaminho(x); if (z && z.ok && z.onde === this.caminhoElet()) { o("Este eletroduto já vai " + this._nomeCaminho().toLowerCase() + ".", "info"); return false; }
var A = w.refazer({ estado: y.estado, avaliar: function (D, E, F) { return v.familiaAvaliar(D, E, F); }, trecho: x, caminho: this.caminhoElet(), prefixo: "elm-" + Date.now().toString(36) });
if (!A.ok) { var B = "O eletroduto continua como estava: " + A.motivo + "."; o(B, "aviso"); j(B); return false; }
if (!v.editarLote({ op: "lote", id: "elm-troca-" + Date.now().toString(36), origem: "ele-manual", pedido: "Mudar o caminho do eletroduto", ops: A.ops })) { o("Não consegui gravar o novo caminho.", "erro"); return false; }
try { v.selecionar(["edit:" + A.trechos[0]], "trocar"); } catch (D) {}
var C = "Caminho trocado para " + this._nomeCaminho().toLowerCase() + ": " + e(A.comprimento, 2) + " m. Ctrl+Z volta." + (A.avisos.length ? " ⚠ " + A.avisos.join("; ") + "." : "");
o(C, A.avisos.length ? "aviso" : "ok"); j(C);
return true;
},
clique: function (t, u, v) {
if (this.cfg && this.cfg.ferramenta === "conexao-manual") { this.cliqueConexaoManual(t, u); return; }
if (this.cfg && this.cfg.ferramenta === "linha-ref") { this.cliqueLinhaRef(t, u, v); return; }
if (!this._previaHidro()) return this._cliqueMaster(t, u);
var w = this.cfg, x = b(); if (!w || !t || !x) return;
if (!(v && v._ensaio) && !this._ensaio) this.sugestaoLimpar();
if (this.eleClique(t, u, v)) return;
if (!u) { t.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
var y = t.edit, z = y.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] }, A = y.base || 0;
var B = y._travaModo || null; y._travaModo = null;
var C = !!y._paredeModo; y._paredeModo = false;
if (C && !(v && v._corte)) v = { _corte: true, _alvo: null, altKey: false, shiftKey: !!(v && v.shiftKey) };
if (B && y.p1 && !(v && v._corte)) v = { _corte: true, _alvo: null, _trava: B, altKey: false, shiftKey: !!(v && v.shiftKey) };
if (this._interligar && !y.p1 && w.ferramenta === "tubo" && !(v && v._forcar)) {
var D = this._interligar; this._interligar = null;
this.clique(t, { x: D.x, y: D.y, z: D.z }, { _forcar: true, _alvo: D });
if (t.edit && t.edit.p1) return this.clique(t, u, v);
}
if (w.ferramenta === "acessorio") { this.cliqueAcessorio(t, u); return; }
if (w.ferramenta === "peca") {
var E = x.PECAS[w.peca], F = E.sistemas[0] === "eletrica" ? A + f(w.alturaPiso, 0.30) : A;
if (w.peca === "caixa_octogonal") F = A + f(w.cota, 2.75);
var G = { op: "peca", id: this._proxId("k", y.ops), peca: w.peca, sistema: E.sistemas.indexOf(w.sistema) >= 0 ? w.sistema : E.sistemas[0],
x: h(u.x), y: h(F), z: h(u.z), rotY: 0 };
if (w.pecaDn) G.dn = w.pecaDn;
if (E.materiais) G.material = w.pecaMat;
if (E.sistemas[0] === "eletrica") G.alturaPiso = h(F - A);
t.op(G);
t.hint(E.nome + " colocada" + (E.sistemas[0] === "eletrica" && w.peca !== "caixa_octogonal" ? " a " + e(F - A, 2) + " m do piso" : "") + ". Clique para outra, ou Esc.");
t.marcar(); return;
}
var H = !(v && (v._ensaio || v._doConector)) && this.automatico();
var I = x.SISTEMAS[w.sistema], J = this.livre(v) && !(v && v._trava);
if (!(v && v._alvo !== undefined) && !(v && v._corte) && a.HidSelecaoUI && a.HidSelecaoUI.encaixeDoClique) {
var K = a.HidSelecaoUI.encaixeDoClique(H ? null : w.sistema);
if (K) { u = { x: K.P.x, y: K.P.y, z: K.P.z }; v = Object.assign({}, v || {}, { _encaixe: true, _alvo: K.alvo, _sis: K.sistema }); }
}
if (H && !(v && v._alvo !== undefined)) { var L = this._agarrarQualquer(z, t.famAval, u, A + this.alturaTrabalho(true)); if (L) v = Object.assign({}, v || {}, { _forcar: true, _alvo: L.alvo, _sis: L.sistema }); }
var M = "";
if (!y.p1 && w.ferramenta === "tubo" && !(v && v._ensaio) && v && v._alvo && (H || /^(ponta|meio|vertical)$/.test(v._alvo.tipo))) { M = this._herdarTubo(z, v._alvo, v._sis || w.sistema); I = x.SISTEMAS[w.sistema]; }
var N = v && (v._corte || v._forcar || v._encaixe) && v._alvo !== undefined ? v._alvo : this.agarrar(z, t.famAval, u, w.sistema, null, y.p1 ? y.p1.y : A + this.alturaTrabalho(true), y.p1 || null);
if (N && !y.p1 && !M && w.ferramenta === "tubo" && !(v && v._ensaio) && /^(ponta|meio|vertical)$/.test(N.tipo)) M = this._herdarTubo(z, N, w.sistema);
this._encurtar = !!(N && y.p1 && this._contDe && w.ferramenta === "tubo" && N.trecho != null && String(N.trecho) === String(this._contDe.id) && (N.tipo === "meio" || N.tipo === "vertical"));
if (this._encurtar && !(a.HidCanto && a.HidCanto.solta(z, this._contDe.id, this._contDe.naP1 ? "p1" : "p2", t.famAval))) {
this._encurtar = false; t.hint("Esta ponta do tubo já está ligada a outra peça: solte a ligação antes de encurtar. Clique outro ponto, ou Esc."); return;
}
if (this._encurtar) { u = { x: u.x, y: v && v._corte ? u.y : N.y, z: u.z }; N = null; }
var O = false;
if (!N && !this._encurtar && !J && w.ferramenta === "tubo" && !(v && (v._corte || v._forcar || v._encaixe || v._alvo !== undefined))) {
var P = this.alvoSobreLouca(z, t.famAval, u, w.sistema);
if (P) { N = P; O = true; u = { x: P.x, y: P.y, z: P.z }; }
}
if (!y.p1 && !N && !J && w.ferramenta === "tubo" && w.sistema === "ventilacao" && !(v && (v._corte || v._ensaio))) {
var Q = this.agarrarTomadaVent(z, u), R = this._avisoTomada || "";
if (Q) { N = Q; u = { x: Q.x, y: Q.y, z: Q.z }; }
}
var S = "";
if (!y.p1) { var T = this._nivelTraco(z, N, A); A = T.base; S = T.aviso + (R || ""); }
else if (this._baseTraco) A = this._baseTraco.cota;
var U = "";
if (N && y.p1 && I && I.gravidade && N.tipo === "ponta" && a.HidMao && a.HidMao.cantoParaMeio) {
var V = a.HidMao.cantoParaMeio(z, N, w.sistema, this._inicio && this._inicio.alvo ? this._inicio.alvo : y.p1);
if (V) { N = V; u = { x: V.x, y: V.y, z: V.z }; U = " — o canto do ramal tem dois tubos: entra no tubo " + V.trecho + " " + Math.round(a.HidMao.DESLOC_CANTO * 100) + " cm " + (V.lado === "montante" ? "antes" : "depois") + " do canto, com junção a 45°"; }
}
this._cantoMsg = U;
var W = null;
if (!N && !(v && v._corte) && !(v && v._ensaio) && !J && a.BimInstConectar && a.BimInstConectar.snapProlongamento) {
W = a.BimInstConectar.snapProlongamento((z.instalacoes || {}).trechos, u, w.sistema, null, y.p1 || null);
if (W) { u = { x: W.x, y: u.y, z: W.z }; this._ultimoSnap = W; }
}
this._ultimaGuia = null;
if (!N && !W && !this._encurtar && !(v && (v._corte || v._ensaio || v._encaixe || v._forcar))) {
var X = this.alinharPonto(y.p1, u, v);
if (X) { u = { x: X.p.x, y: u.y, z: X.p.z }; this._ultimaGuia = X; }
}
if (a.HidGuias && !(v && v._ensaio)) a.HidGuias.limpar();
if (!y.p1) {
this._tomadaVent = null;
if (this._dnTomada) { if (w.sistema === "ventilacao" && w.dn === this._dnTomada.herdado) w.dn = this._dnTomada.antes; this._dnTomada = null; }
if (w.dnEsc && w.dn !== w.dnEsc && !(v && (v._doConector || v._forcar)) && m(x.MATERIAIS[w.material] && x.MATERIAIS[w.material].dns).indexOf(w.dnEsc) >= 0) { w.dn = w.dnEsc; if (I.gravidade) w.inclinacao = this.inclinacaoDn(w.sistema, w.dn); }
if (N && N.tipo === "aparelho" && N.dn > 0 && N.famInst != null && N.dn !== w.dn) {
var Y = (z.familias || []).filter(function (yc) { return String(yc.id) === String(N.famInst); })[0], Z = Y && t.famAval ? t.famAval(Y.famId, Y.tipoId, Y.inst) : null, _ = x.MATERIAIS[w.material];
if (Z && Z.importada) {
if (_ && (_.dns || []).indexOf(N.dn) >= 0) { w.dn = N.dn; this.pintarProps(); }
else t.hint("O conector pede DN " + N.dn + ", que " + (_ ? _.nome : w.material) + " não tem na lista comercial: o tubo segue DN " + w.dn + " e a redução entra no nó.");
}
}
var $ = M;
if (v && !v._ensaio && (v._doConector || v._forcar)) { w.sisEsc = false; if (v._doConector) w.dnEsc = 0; }
if (N && N.tipo === "aparelho" && a.HidMao && !(N.famInst != null && N.dn > 0 && N.dn === w.dn)) {
var aa = a.HidMao.dnDoPonto(z, N, w.sistema), ba = x.MATERIAIS[w.material];
if (aa && aa !== w.dn && ba && (ba.dns || []).indexOf(aa) >= 0) { w.dn = aa; if (I.gravidade) w.inclinacao = this.inclinacaoDn(w.sistema, aa); $ = " DN " + aa + " (o do aparelho)."; }
}
if (O) $ += " (clique no corpo da peça: o traço parte do ponto de ligação dela.)";
this._sobe = !!(N && I.gravidade && (N.tipo === "vertical" || N.tipo === "meio" || (N.tipo === "ponta" && this._pontaDeCima(z, N))));
this._aplicarSentido(w, I);
var ca = null; if (N && N.tipo === "aparelho" && N.famInst != null) ca = (z.familias || []).filter(function (yc) { return String(yc.id) === String(N.famInst); })[0] || null;
var da = !!(ca && a.BimInstCon && a.BimInstCon.ehCaixaRalo && a.BimInstCon.ehCaixaRalo(ca.famId) && N.cabe === 1);
var ea = !!(da && !N.parede && I.gravidade && N.dirTubo && Math.abs(N.dirTubo.y) < 0.5);
if (ea) this._sobe = /^(entrada|succao)$/.test(String(N.papel || ""));
this._bocaCx = ea ? { y: N.y } : null;
var fa = ea ? h(N.y) : h(A + this.alturaTrabalho(this._sobe));
if (N && N.tipo === "aparelho" && !I.gravidade && a.HidMao) fa = h(a.HidMao.nivelPonto(fa, N.y));
var ga = N ? { x: N.x, y: N.tipo === "vertical" && !(v && (v._corte || v._encaixe)) ? fa : N.y, z: N.z } : { x: h(u.x), y: fa, z: h(u.z) };
if (N && N.tipo === "peca" && N.hub && !N.boca && fa >= N.hub.yBot && fa <= N.hub.yTop) ga.y = fa;
if (!N && v && v._corte && isFinite(u.y)) ga.y = i(u.y);
if (N && N.tipo === "peca" && I.gravidade && /^esgoto$|^pluvial$/.test(String(w.sistema)) && a.HidBocas && !(v && v._corte)) {
var ha = ((z.instalacoes || {}).pecas || []).filter(function (yc) { return String(yc.id) === String(N.id); })[0];
var ia = N.boca != null ? String(N.boca) : null;
var ja = ha ? a.HidBocas.bocas(z, ha).filter(function (yc) { return ia != null ? String(yc.id) === ia : yc.papel === "saida"; })[0] : null;
if (ja && ia != null) ga = { x: h(ja.x), y: h(ja.y), z: h(ja.z) };
else if (ja && !ja.ocupada) ga = { x: h(ja.x), y: h(ja.y), z: h(ja.z) };
if (ja && !ja.ocupada && !w.dnEsc && f(ja.dn, 0) > 0 && f(ja.dn, 0) !== w.dn) {
var ka = x.MATERIAIS[w.material];
if (ka && (ka.dns || []).indexOf(f(ja.dn, 0)) >= 0) { w.dn = f(ja.dn, 0); w.inclinacao = this.inclinacaoDn(w.sistema, w.dn); $ += " DN " + w.dn + " (o da saída da peça)."; this.pintarProps(); }
}
}
if (W) ga.y = W.y;
if (N && N.tipo === "aparelho") {
var la = ((z.instalacoes || {}).trechos || []).filter(function (yc) { return yc.sistema === w.sistema && [yc.p1, yc.p2].some(function (zc) { return Math.abs(zc.x - N.x) + Math.abs(zc.z - N.z) <= x.TOL + 1e-6 && Math.abs(zc.y - N.y) <= x.TOL + 1e-6; }); })[0];
if (la) {
var ma = Math.abs(la.p1.x - N.x) + Math.abs(la.p1.z - N.z) <= x.TOL + 1e-6 && Math.abs(la.p1.y - N.y) <= x.TOL + 1e-6, na = ma ? la.p2 : la.p1;
N = { tipo: "ponta", x: na.x, y: na.y, z: na.z, dn: la.dn, trecho: la.id, nome: N.nome };
ga = { x: na.x, y: na.y, z: na.z };
}
}
var oa = N && N.tipo === "aparelho" && !ea && (N.parede || Math.abs(N.y - fa) > x.TOL) ? this.pernaAparelho(N, fa, true) : null, pa = 0;
if (oa) {
var qa = [], ra = { x: N.x, y: N.y, z: N.z };
oa.forEach(function (yc) { var zc = this._opTrecho(ra, yc, y.ops); if (x.normTrecho(zc)) { qa.push(zc); y.ops.push(zc); } ra = yc; }, this);
if (qa.length) { y.ops.pop(); t.op(qa[qa.length - 1]); ga = ra; t.marcar(); pa = qa.length; }
}
this._inicio = N ? { alvo: JSON.parse(JSON.stringify(N)), nIni: pa, idsProv: pa ? qa.map(function (yc) { return yc.id; }) : [], provs: pa ? y.ops.slice(y.ops.length - pa) : [], y: ga.y } : null;
this._traco = { ids: [], fixos: [], flex: !N || (N.tipo === "aparelho"), famInst: N && N.famInst != null ? N.famInst : null };
if (oa && qa && qa.length) { this._traco.ids = qa.map(function (yc) { return yc.id; }); this._traco.fixos = [{ x: N.x, y: N.y, z: N.z }, oa[0]]; }
else if (N && N.tipo === "aparelho") this._traco.fixos = [{ x: N.x, y: N.y, z: N.z }];
this._dnOrigem = (function () {
var yc = N && N.dn != null ? Number(N.dn) || 0 : 0;
((z.instalacoes || {}).trechos || []).forEach(function (zc) { if (zc.sistema === w.sistema && [zc.p1, zc.p2].some(function (Ac) { return Math.abs(Ac.x - ga.x) + Math.abs(Ac.z - ga.z) + Math.abs(Ac.y - ga.y) <= 3 * x.TOL + 1e-6; })) yc = Math.max(yc, Number(zc.dn) || 0); });
return yc || null;
})();
this._contDe = null;
if (this._incHerdada != null) { w.inclinacao = this._incHerdada; this._incHerdada = null; }
if (N && N.tipo === "ponta" && N.trecho != null && !oa) {
var sa = ((z.instalacoes || {}).trechos || []).filter(function (yc) { return String(yc.id) === String(N.trecho); })[0];
if (sa) {
var ta = Math.abs(sa.p1.x - N.x) + Math.abs(sa.p1.z - N.z) + Math.abs(sa.p1.y - N.y) <= 3 * x.TOL + 1e-6, ua = ta ? sa.p2 : sa.p1, va = ta ? sa.p1 : sa.p2;
var wa = Math.hypot(va.x - ua.x, va.z - ua.z);
this._contDe = { id: sa.id, longe: { x: ua.x, y: ua.y, z: ua.z }, perto: { x: va.x, y: va.y, z: va.z }, naP1: ta, i: wa > 1e-6 ? (va.y - ua.y) / wa : null };
if (I.gravidade && wa > 1e-6 && Math.abs(va.y - ua.y) > 1e-6) { this._incHerdada = w.inclinacao; w.inclinacao = h(Math.abs(va.y - ua.y) / wa * 100); this._sobe = va.y > ua.y; this._aplicarSentido(w, I); }
this._contDe.cfg = this._cfgTubo(w, I);
}
}
this._meioAgua = null;
if (N && N.tipo === "meio" && !I.gravidade) {
var xa = ((z.instalacoes || {}).trechos || []).filter(function (yc) { return String(yc.id) === String(N.trecho); })[0];
if (xa) this._meioAgua = { u: { x: xa.p2.x - xa.p1.x, z: xa.p2.z - xa.p1.z }, P: { x: ga.x, z: ga.z }, material: w.material, dn: w.dn };
}
if (N && N.tipo === "meio" && x.dividirTrecho) {
var ya = ((z.instalacoes || {}).trechos || []).filter(function (yc) { return String(yc.id) === String(N.trecho); })[0];
var za = x.dividirTrecho(z, N.trecho, ga);
if (za.length) {
y.ops.push(za[0]); t.op(za[1]);
if (this._inicio && ya) { this._inicio.nIni += za.length; this._inicio.tOrig = JSON.parse(JSON.stringify(ya)); this._inicio.idsDiv = za.map(function (yc) { return yc.id; }); this._inicio.idsProv = (this._inicio.idsProv || []).concat(this._inicio.idsDiv); this._inicio.provs = (this._inicio.provs || []).concat(y.ops.slice(y.ops.length - za.length)); }
}
}
if (N && N.tipo === "tomada") {
this._inicio = null;
this._tomadaVent = { x: ga.x, y: ga.y, z: ga.z, trecho: N.trecho, idMarcado: null };
if (N.modo === "topo" && N.dn > 0 && N.dn !== w.dn) {
var Aa = x.MATERIAIS[w.material];
if (Aa && (Aa.dns || []).indexOf(N.dn) >= 0) { this._dnTomada = { antes: w.dn, herdado: N.dn }; $ += " DN " + N.dn + " (o do tubo de queda; o próximo traço volta ao DN " + w.dn + ")."; w.dn = N.dn; }
}
if (fa > ga.y + x.TOL) {
var Ba = { x: ga.x, y: fa, z: ga.z }, Ca = this._opTrecho(ga, Ba, y.ops);
if (x.normTrecho(Ca)) { t.op(Ca); t.marcar(); this._traco.ids.push(Ca.id); ga = Ba; $ += " A ventilação subiu " + e(fa - N.y, 2) + " m na vertical a partir do esgoto."; }
} else if (N.modo === "topo") $ += " O topo do tubo de queda já está acima da altura de trabalho: digite uma cota mais alta (Propriedades) para a ventilação subir dele — saindo deitada ela não liga.";
}
t.inicio(ga);
t.hint((N ? "Ligado em " + this._rotAlvo(N) + (oa ? " (desceu embutido até a cota de trabalho)" : "") + "." + $ + " " : "") + "Altura de trabalho " + e(ga.y - A, 2) + " m do nível" +
(I.gravidade ? (this._sobe ? ", subindo " : ", descendo ") + e(w.inclinacao, 2) + "%" : "") + ". Clique o próximo ponto: o traço anda a 90° e 45° (Alt, ou Ângulo livre em Propriedades, para outra direção)." + S);
this.pintarProps();
return;
}
var Da = { x: y.p1.x, y: y.p1.y, z: y.p1.z };
if (this._ligacao) { this.confirmarLigacao(); return; }
if (N && (Math.hypot(N.x - Da.x, N.z - Da.z) <= x.TOL + 1e-6 && (N.tipo !== "vertical") && Math.abs(f(N.y, Da.y) - Da.y) <= 0.10 ||
(this._inicio && this._inicio.alvo && N.tipo === this._inicio.alvo.tipo && Math.hypot(N.x - this._inicio.alvo.x, N.y - this._inicio.alvo.y, N.z - this._inicio.alvo.z) <= x.TOL + 1e-6))) {
t.hint("É o mesmo ponto de onde o traço saiu — clique o destino (outro ponto, tubo ou caixa), ou Esc."); return;
}
if (N && N.tipo === "aparelho" && !(v && v._corte) && !(v && v._ensaio) && !(this._inicio && this._inicio.alvo && this._inicio.alvo.tipo === "aparelho" && Math.hypot(N.x - this._inicio.alvo.x, N.y - this._inicio.alvo.y, N.z - this._inicio.alvo.z) <= x.TOL + 1e-6)) {
var Ea = ((z.instalacoes || {}).trechos || []).filter(function (yc) { return yc.sistema === w.sistema && [yc.p1, yc.p2].some(function (zc) { return Math.abs(zc.x - N.x) + Math.abs(zc.z - N.z) <= x.TOL + 1e-6 && Math.abs(zc.y - N.y) <= x.TOL + 1e-6; }); })[0];
if (Ea) { t.hint("Este ponto de " + (N.nome || "aparelho") + " já tem tubo (" + Ea.id + "). Para derivar dele, clique no meio do tubo ou na ponta — dois tubos no mesmo ponto fariam uma cruzeta."); return; }
}
var Fa = null, Ga = this._traco;
if (N && !J && Ga && Ga.flex && a.HidMao && !(v && v._corte)) {
var Ha = null, Ia = f(N.y, NaN);
if (N.tipo === "aparelho" && !I.gravidade && isFinite(Ia) && Math.abs(Ia - Da.y) > x.TOL && Math.abs(Ia - Da.y) < a.HidMao.LIMIAR_DEGRAU) Ha = Ia - Da.y;
if (Ha != null) { Fa = this._renivelarTraco(z, Ha, A, I); if (Fa.ok) Da = { x: Da.x, y: i(Da.y + Ha), z: Da.z }; }
}
var Ja = v && v._corte && !N ? this.pontoCorte(Da, u, J, v._trava) : null;
if (Ja) Ja = this.alinharCorte(Da, Ja, v);
if (Ja && Ja.tipo === "horizontal" && v._mudaPlano) Ja = null;
if (N && !J && this._inicio && this.tentarLigacao(t, this._inicio, N, A)) return;
this._inicio = null;
var Ka = null, La = null, Ma = null, Na = 0.15;
if (N && N.tipo === "peca" && !J && !Ja && I.gravidade && !this._sobe && /^esgoto$|^pluvial$/.test(String(w.sistema)) && a.HidBocas) {
var Oa = ((z.instalacoes || {}).pecas || []).filter(function (yc) { return String(yc.id) === String(N.id); })[0];
if (Oa && a.HidBocas.bocas(z, Oa).length) {
var Pa = a.HidBocas.entradasLivres(z, Oa, Da, w.dn);
if (Pa.ok && Pa.bocas.length) Ka = (N.boca && Pa.bocas.filter(function (yc) { var zc = Da.x - Oa.x, Ac = Da.z - Oa.z, Bc = Math.hypot(zc, Ac) || 1; return String(yc.id) === String(N.boca) && (yc.dir.x * zc + yc.dir.z * Ac) / Bc > 0.3; })[0]) || Pa.bocas[0];
if (Pa.ok && Ka && f(Ka.dn, 0) > f(w.dn, 0)) Ma = f(Ka.dn, 0);
else if (Pa.dnDiferente && f(Pa.dnBoca, 0) > 0 && f(Pa.dnBoca, 0) < f(w.dn, 0)) {
var Qa = this._dnOrigem;
if (Qa != null && Qa > f(Pa.dnBoca, 0)) La = "o tubo vem de um ramal DN " + Qa + " (bacia / ramal de esgoto) e não entra na caixa sifonada, que só recebe ramal de descarga DN " + Pa.dnBoca + " (NBR 8160) - ligue na caixa de inspeção ou no tubo de queda";
else {
var Ra = a.HidBocas.entradasLivres(z, Oa, Da, Pa.dnBoca);
if (Ra.ok && Ra.bocas.length) { Ka = Ra.bocas[0]; Ma = f(Pa.dnBoca, 0); }
else if (Ra.erro) La = Ra.erro;
}
}
else if (Pa.erro) La = Pa.erro;
}
}
var Sa = Ka ? this.caminhoPlanta(Da, u, { tipo: "ponto", x: h(Ka.x + Ka.dir.x * Na), z: h(Ka.z + Ka.dir.z * Na) }, { livre: false, gravidade: true, estado: z, so90: w.angulo === "orto" })
: Ja && Ja.tipo === "horizontal" ? [{ x: Ja.p.x, z: Ja.p.z }] : this.caminhoPlanta(Da, u, N, { livre: J, gravidade: !!I.gravidade, estado: z, so90: w.angulo === "orto" });
if (Ja && Ja.tipo !== "horizontal") Sa = [];
if (!N && !Ja && Sa.length === 1) {
var Ta = this._fugirSobreposicao(z, Da, Sa[0], u, w.sistema);
if (Ta === false) { t.hint("O tubo sairia por dentro do tubo que já sai desta boca — clique em outra direção."); return; }
if (Ta) Sa = [Ta];
}
var Ua = this._meioAgua, Va = null; this._meioAgua = null;
if (Ua && !N && !I.gravidade && !Ja && Sa.length && Math.abs(Da.x - Ua.P.x) + Math.abs(Da.z - Ua.P.z) < 1e-6 && a.BimInstConectar && a.BimInstConectar.saida45Agua) {
Va = a.BimInstConectar.saida45Agua(Ua.u, Ua.P, Sa[0], Ua.material, Ua.dn);
if (Va) Sa = [{ x: h(Va.toco.x), z: h(Va.toco.z) }].concat(Sa.map(function (yc) { return { x: h(yc.x + Va.desl.x), z: h(yc.z + Va.desl.z) }; }));
}
var Wa = I.gravidade ? (this._sobe ? 1 : -1) : 0, Xa = Da.y, Ya = Da, Za = [];
if (Ja && Ja.tipo !== "horizontal") { Za.push(Ja.p); Xa = Ja.p.y; }
Sa.forEach(function (yc) {
var zc = Math.sqrt((yc.x - Ya.x) * (yc.x - Ya.x) + (yc.z - Ya.z) * (yc.z - Ya.z));
Xa = Xa + Wa * f(w.inclinacao, 0) / 100 * zc;
if (zc > 0.005) Za.push({ x: h(yc.x), y: i(Xa), z: h(yc.z) });
Ya = yc;
});
var _a = N && I.gravidade && !this._sobe && (N.tipo === "meio" || N.tipo === "ponta") && Xa < N.y - x.TOL;
if (_a && (!Fa || !Fa.ok) && Ga && Ga.flex && !J && !(v && v._corte) && a.HidMao) {
var $a = N.tipo === "meio" ? f(w.inclinacao, 2) / 100 * 0.35 : 0;
var ab = i(N.y + $a - Xa), bb = this._renivelarTraco(z, ab, A, I);
if (bb.ok) { Fa = bb; Da = { x: Da.x, y: i(Da.y + ab), z: Da.z }; Za = Za.map(function (yc) { return { x: yc.x, y: i(yc.y + ab), z: yc.z }; }); Xa = i(Xa + ab); _a = false; }
else Fa = bb;
}
var cb = N && N.tipo === "meio" ? f(w.inclinacao, 2) / 100 * 0.35 : 0;
var db = N && I.gravidade && !this._sobe && (N.tipo === "meio" || N.tipo === "ponta") && Xa > N.y + cb + x.TOL && a.HidMao && Xa - (N.y + cb) < a.HidMao.LIMIAR_DEGRAU;
if (db && (!Fa || !Fa.ok) && Ga && Ga.flex && !J && !(v && v._corte)) {
var eb = i(N.y + cb - Xa), fb = this._renivelarTraco(z, eb, A, I);
if (fb.ok) { Fa = fb; Da = { x: Da.x, y: i(Da.y + eb), z: Da.z }; Za = Za.map(function (yc) { return { x: yc.x, y: i(yc.y + eb), z: yc.z }; }); Xa = i(Xa + eb); }
}
var gb = false, hb = null, ib = null;
if (Ka) {
var jb = f(w.inclinacao, 0) / 100, kb = Za.length ? Za[Za.length - 1] : Da;
if (a.HidMao && Oa) {
var lb = a.HidMao.entradaCaixa(z, Oa, Da, Ma || w.dn, kb.y - jb * Na, Ka.id);
if (lb.ok) {
if (lb.rebaixo > 0) {
var mb = a.HidLigar && a.HidLigar.opsRebaixo ? a.HidLigar.opsRebaixo(z, t.famAval, Oa, lb.rebaixo) : null;
if (mb && mb.ops) { hb = { ops: mb.ops, dd: lb.rebaixo }; Ka = lb.boca; }
else ib = "a caixa precisaria descer " + e(lb.rebaixo * 100, 1) + " cm com o prolongador e o arraste recusou" + (mb && mb.erro ? " (" + mb.erro + ")" : "");
} else Ka = lb.boca;
} else if (lb.erro && !lb.dnDiferente) ib = lb.erro;
}
var nb = h(Ka.y + jb * Na);
if (Math.abs(kb.y - nb) > x.TOL) { Za.push({ x: kb.x, y: nb, z: kb.z }); gb = nb > kb.y; }
Za.push({ x: h(Ka.x), y: h(Ka.y), z: h(Ka.z) });
}
else if (N && N.tipo === "aparelho") this.pernaAparelho(N, Xa, false).forEach(function (yc) { Za.push(yc); });
else if (N && N.tipo === "peca" && N.hub && Xa >= N.hub.yBot && Xa <= N.hub.yTop) { }
else if (N && N.tipo !== "vertical" && Math.abs(N.y - Xa) > x.TOL) Za.push({ x: h(N.x), y: h(N.y), z: h(N.z) });
if (!Za.length) { t.hint("Pontos muito próximos — clique um ponto distinto."); return; }
var ob = Da, pb = [];
for (var qb = 0; qb < Za.length; qb++) {
var rb = this._sobe && I.gravidade ? this._opTrecho(Za[qb], ob, y.ops) : this._opTrecho(ob, Za[qb], y.ops);
if (!x.normTrecho(rb)) { t.hint("Trecho inválido (comprimento zero?)."); return; }
pb.push(rb); ob = Za[qb];
}
if (Ma) pb.forEach(function (yc) { yc.dn = Ma; });
var sb = this;
var tb = this._contDe; this._contDe = null;
if (tb && tb.cfg !== this._cfgTubo(w, I)) tb = null;
if (tb && pb.length && !this._ligacao) {
var ub = pb[0], D = this._sobe && I.gravidade ? ub.p2 : ub.p1, vb = D === ub.p1 ? ub.p2 : ub.p1;
var wb = ((z.instalacoes || {}).trechos || []).filter(function (yc) { return String(yc.id) === String(tb.id); })[0];
var xb = wb ? (tb.naP1 ? wb.p1 : wb.p2) : tb.perto, yb = wb ? (tb.naP1 ? wb.p2 : wb.p1) : tb.longe;
var zb = wb && a.HidCanto && ub.sistema === wb.sistema && Math.abs(D.x - xb.x) + Math.abs(D.z - xb.z) + Math.abs(D.y - xb.y) <= 3 * x.TOL + 1e-6 ? a.HidCanto.noEixo(yb, xb, vb) : null;
if (zb && zb.encurta && (!this._encurtar || pb.length > 1)) zb = null;
if (zb) {
if (!N || pb.length > 1) {
vb = zb.P; Za[0] = zb.P;
if (pb.length > 1) { if (this._sobe && I.gravidade) pb[1].p2 = { x: zb.P.x, y: zb.P.y, z: zb.P.z }; else pb[1].p1 = { x: zb.P.x, y: zb.P.y, z: zb.P.z }; }
}
tb.longe = { x: yb.x, y: yb.y, z: yb.z };
var Ab = { op: "trecho", id: tb.id };
Object.keys(ub).forEach(function (yc) { if (yc !== "op" && yc !== "id" && yc !== "p1" && yc !== "p2") Ab[yc] = ub[yc]; });
if (wb) Object.keys(wb).forEach(function (yc) { if (yc !== "op" && yc !== "id" && yc !== "p1" && yc !== "p2" && yc !== "comprimento" && Ab[yc] == null) Ab[yc] = wb[yc]; });
if (wb) ["dn", "material", "sistema", "aplicacao", "pn", "classe", "iso", "cabo"].forEach(function (yc) { if (wb[yc] != null) Ab[yc] = wb[yc]; });
if (tb.naP1) { Ab.p1 = { x: vb.x, y: vb.y, z: vb.z }; Ab.p2 = tb.longe; } else { Ab.p1 = tb.longe; Ab.p2 = { x: vb.x, y: vb.y, z: vb.z }; }
pb[0] = Ab;
}
}
var Bb = false;
if (N && N.tipo === "meio" && I.gravidade && !this._sobe && /^esgoto$|^pluvial$/.test(String(w.sistema)) && a.HidLigar && pb.length) {
var Cb = pb[pb.length - 1], Db = Cb.p1, Eb = ((z.instalacoes || {}).trechos || []).filter(function (yc) { return String(yc.id) === String(N.trecho); })[0];
var Fb = false;
if (Eb) { var Gb = Eb.p2.x - Eb.p1.x, Hb = Eb.p2.z - Eb.p1.z, Ib = Math.hypot(Gb, Hb), Jb = Cb.p2.x - Cb.p1.x, Kb = Cb.p2.z - Cb.p1.z, Lb = Math.hypot(Jb, Kb);
if (Eb.p1.y < Eb.p2.y) { Gb = -Gb; Hb = -Hb; }
Fb = Ib > 1e-6 && Lb > 1e-6 && Math.abs((Gb * Jb + Hb * Kb) / (Ib * Lb) - Math.SQRT1_2) < 0.02; }
if (Eb && !Fb) {
var Mb = Math.hypot(Gb, Hb), Nb = Gb / Mb, Ob = Hb / Mb, Pb = -Ob, Qb = Nb, Rb = pb[0].p1;
if ((Rb.x - N.x) * Pb + (Rb.z - N.z) * Qb < 0) { Pb = -Pb; Qb = -Qb; }
var Sb = f(Cb.dn, 0) || f(w.dn, 50), Tb = Math.max(0.15, (f(Eb.dn, 50) + Sb) / 2000 + 0.10), Ub = f(x.inclinacaoMinima ? x.inclinacaoMinima(w.sistema, Sb) : null, 2) / 100;
var Vb = { x: h(N.x), y: h(N.y), z: h(N.z) }, Wb = { x: h(Vb.x - Nb * Tb + Pb * Tb), z: h(Vb.z - Ob * Tb + Qb * Tb) };
Wb.y = i(Vb.y + Ub * Math.hypot(Wb.x - Vb.x, Wb.z - Vb.z));
var Xb = Cb.p1, Yb = { x: Wb.x, y: i(Xb.y - Ub * Math.hypot(Wb.x - Xb.x, Wb.z - Xb.z)), z: Wb.z };
if (Yb.y >= Wb.y - 1e-6) {
var Zb = [], _b = Xb, $b = this;
[Yb, Math.abs(Yb.y - Wb.y) > x.TOL ? Wb : null, Vb].forEach(function (yc) { if (!yc) return; if (Math.hypot(yc.x - _b.x, yc.y - _b.y, yc.z - _b.z) < 0.005) { _b = yc; return; } var zc = $b._opTrecho(_b, yc, y.ops); if (x.normTrecho(zc)) Zb.push(zc); _b = yc; });
if (Zb.length) { pb.pop(); Zb.forEach(function (yc) { pb.push(yc); }); Za[Za.length - 1] = Vb; }
} else t.hint("Esgoto no meio do tubo: sem altura para a entrada a 45° (a junção pede " + ((Wb.y - Yb.y) * 100).toFixed(1).replace(".", ",") + " cm a mais) — ficou o tê; confira.");
}
}
var ac = null, bc = [];
try { ac = (y.ops || []).slice(); } catch (yc) { ac = []; }
if (!Bb && N && N.tipo === "meio" && x.dividirTrecho) { var cc = Za[Za.length - 1]; bc = x.dividirTrecho(z, N.trecho, cc); bc.forEach(function (yc) { y.ops.push(yc); }); }
var dc = !!(Fa && Fa.ok && Fa.ops.length), ec = hb ? hb.ops : [];
var fc = null; if (x.ajustarViradas && I.gravidade && !dc && !ec.length) { try { fc = x.ajustarViradas(z, t.famAval, pb, !!N); } catch (yc) { fc = null; } }
if (fc && fc.ajustes.length) { pb = fc.novos; Za[Za.length - 1] = this._sobe && I.gravidade ? pb[pb.length - 1].p1 : pb[pb.length - 1].p2; }
var gc = fc && fc.ajustes.length ? fc.extras : [];
var hc = null; this._transp = null;
if (!I.gravidade && !dc && !ec.length && a.HidTranspAuto && !this._ensaio) { try { hc = a.HidTranspAuto.auto(z, t.famAval, ac, pb, { antes: bc, traco: ((this._traco && this._traco.ids) || []).concat(N && N.trecho != null ? [N.trecho] : []).concat(bc.map(function (yc) { return yc.id; })) }); } catch (yc) { hc = null; } }
if (hc && hc.ops.length) t.op({ op: "lote", id: "hid-transp-" + Date.now(), origem: "hidtransp", ops: gc.concat(pb, hc.ops) });
else if (dc || ec.length) t.op({ op: "lote", id: "hid-mao-" + Date.now(), origem: "hidmao", ops: ec.concat(dc ? Fa.ops : []).concat(pb) });
else if (gc.length) t.op({ op: "lote", id: "hid-virada-" + Date.now(), origem: "hidvirada", ops: gc.concat(pb) });
else {
pb.forEach(function (yc, zc) { if (zc < pb.length - 1) y.ops.push(yc); });
t.op(pb[pb.length - 1]);
}
var ic = Za[Za.length - 1];
var jc = pb.reduce(function (yc, zc) { var Ac = x.geometria(zc.p1, zc.p2); return yc + Ac.comprimento; }, 0);
var kc = pb.length + (pb.length > 1 ? " trechos" : " trecho") + " (" + e(jc, 2) + " m)";
if (Va) kc += " — saída a 45° no meio do tubo de água: tê de 90° + toco de " + e(Va.L * 100, 1) + " cm + joelho de 45° (não existe tê a 45° na água)" + (Va.semMedida ? " ⚠ sem a medida das peças no catálogo: toco de 10 cm, confira" : "");
if (I.gravidade) kc += ", cota de saída " + e(ic.y - A, 3) + " m (desnível " + e(Da.y - ic.y, 3) + " m)";
if (v && v._trava && a.HidTrava) kc += " — travado: " + (a.HidTrava.NOMES[v._trava] || v._trava);
if (Ja && Ja.tipo !== "horizontal" && I.gravidade && ((!this._sobe && Ja.p.y > Da.y + 1e-6) || (this._sobe && Ja.p.y < Da.y - 1e-6))) kc += " ⚠ o trecho SOBE contra o escoamento (o esgoto desce de p1 para p2): confira o sentido";
if (fc && fc.ajustes.length) kc += " — virada afastada " + fc.ajustes.map(function (yc) { return yc.mm + " mm (trecho " + yc.trecho + ")"; }).join(", ") + ": o trecho entre as conexões era mais curto que o encaixe conexão-conexão";
if (fc && fc.avisos.length) kc += " ⚠ " + fc.avisos.join("; ");
if (Ka) kc += " — termina na " + Ka.id + " da " + sb._rotAlvo(N) + (gb ? " ⚠ o traço veio MAIS BAIXO que a entrada: o último pedaço sobe contra o escoamento — suba a altura de trabalho" : "");
if (Ma) kc += " - o tubo chega na caixa no DN da entrada (DN " + Ma + ")";
if (La) kc += " ⚠ " + La + ": o traço ficou como foi, ao centro da peça";
if (_a) kc += " ⚠ chegou " + e((N.y - Xa) * 100, 1) + " cm ABAIXO do tubo de destino: o trecho sobe para ligar — baixe o ramal de destino ou suba a altura de trabalho";
if (Fa && Fa.ok) kc += " — o traço " + (Fa.dy > 0 ? "subiu " : "desceu ") + e(Math.abs(Fa.dy) * 100, 1) + " cm inteiro para chegar no destino sem degrau (a mesma declividade)";
else if (Fa && !Fa.ok && Fa.erro && (_a || (N && N.tipo === "aparelho"))) kc += " (não deu para renivelar o traço: " + Fa.erro + ")";
if (hb) kc += " — a caixa desceu " + e(hb.dd * 100, 1) + " cm com o prolongador (a entrada fica acima do fecho hídrico; os tubos dela desceram junto)";
else if (Ka && !gb && Math.abs(Ka.y - Za[Za.length - 1].y) < 1e-6 && a.HidMao) kc += ", entra na altura em que chega";
if (ib) kc += " ⚠ " + ib;
if (I.gravidade && this._sobe && this._bocaCx && /^esgoto$|^pluvial$/.test(String(w.sistema)) && Da.y + f(w.dn, 100) / 2000 <= A + 1e-6) {
var lc = A, mc = f(w.dn, 100) / 2000, nc = 0, oc = null, pc = Da;
Za.forEach(function (yc) {
if (oc != null) return;
var zc = Math.sqrt(Math.pow(yc.x - pc.x, 2) + Math.pow(yc.z - pc.z, 2));
if (zc < 1e-3) { pc = yc; return; }
if (pc.y + mc > lc + 1e-6) oc = nc;
else if (yc.y + mc > lc + 1e-6 && Math.abs(yc.y - pc.y) > 1e-9) oc = nc + zc * (lc - mc - pc.y) / (yc.y - pc.y);
nc += zc; pc = yc;
});
if (oc != null) kc += " ⚠ o ramal sobe " + e(w.inclinacao, 1) + " % e fura o piso a " + Math.round(oc * 100) + " cm da caixa: desça a caixa com o Prolongador ou comece o ramal mais baixo";
}
if (hc && hc.postas.length) {
var qc = hc.postas[hc.postas.length - 1]; this._transp = { P: qc.P, primeiro: qc.novo, fim: { x: ic.x, y: ic.y, z: ic.z } };
kc += " — curva de transposição " + (hc.postas.length > 1 ? "em " + hc.postas.length + " cruzamentos" : qc.rotulo) + ". Espaço: passa para o outro tubo ou vira";
}
if (hc && hc.recusas.length) kc += " ⚠ cruza o tubo " + hc.recusas.map(function (yc) { return yc.outro; }).join(", ") + " sem curva de transposição: " + String(hc.recusas[0].motivo || "").replace(/^Curva de transposição não cabe aqui: /, "").replace(/\.$/, "");
if (a.HidMao && a.HidMao._int && a.HidMao._int.colide && !J) {
try {
var rc = (this._traco ? this._traco.ids : []).concat(N && N.trecho != null ? [N.trecho] : []).concat(pb.map(function (yc) { return yc.id; }));
var sc = pb.filter(function (yc, zc) { return !(zc === 0 && sb._traco && sb._traco.ids.length === 0 && sb._traco.famInst != null); }).map(function (yc) { return { a: yc.p1, b: yc.p2, sistema: yc.sistema }; });
if (hc && (hc.postas.length || hc.recusas.length)) rc = rc.concat(hc.postas.concat(hc.recusas).map(function (yc) { return yc.outro; }), hc.ops.map(function (yc) { return yc.id; }));
var tc = sc.length ? a.HidMao._int.colide(z, t.famAval, sc, w.dn, rc, [N && N.famInst, this._traco && this._traco.famInst]) : null;
if (tc) kc += " ⚠ o traço " + tc + " — confira (Ctrl+Z desfaz)";
} catch (yc) {}
}
if (this._traco) pb.concat(hc ? this._pedacosDe(hc, pb) : []).forEach(function (yc) { if (sb._traco.ids.indexOf(yc.id) < 0) sb._traco.ids.push(yc.id); });
if (N) { this._traco = null; t.fim(); this._sobe = false; this._bocaCx = null; this._planoCota(); t.hint(kc + " — ligado em " + sb._rotAlvo(N) + (sb._cantoMsg || "") + ". Clique o início do próximo, ou Esc."); }
else {
t.inicio(ic); t.hint(kc + ". Continuando do fim — clique o próximo ponto, ou Esc.");
if (w.ferramenta === "tubo" && pb.length) {
var uc = pb[pb.length - 1], vc = !!(this._sobe && I.gravidade), wc = vc ? uc.p1 : uc.p2, xc = vc ? uc.p2 : uc.p1;
this._contDe = { id: uc.id, longe: { x: xc.x, y: xc.y, z: xc.z }, perto: { x: wc.x, y: wc.y, z: wc.z }, naP1: vc, i: null, cfg: this._cfgTubo(w, I) };
if (hc && hc.ops.length) this._contRefaz(hc.estado, ic);
}
}
this._ultimaSaida = ic.y - A;
t.marcar();
this.pintarProps();
},
_pedacosDe: function (t, u) {
var v = g(t.estado && t.estado.instalacoes && t.estado.instalacoes.trechos), w = [];
u.forEach(function (x) { var y = Math.sqrt(Math.pow(x.p2.x - x.p1.x, 2) + Math.pow(x.p2.y - x.p1.y, 2) + Math.pow(x.p2.z - x.p1.z, 2)); if (!(y > 0)) return;
v.forEach(function (z) { if (z.sistema !== x.sistema) return; var A = ["p1", "p2"].every(function (B) { var C = Math.sqrt(Math.pow(z[B].x - x.p1.x, 2) + Math.pow(z[B].y - x.p1.y, 2) + Math.pow(z[B].z - x.p1.z, 2)), D = Math.sqrt(Math.pow(z[B].x - x.p2.x, 2) + Math.pow(z[B].y - x.p2.y, 2) + Math.pow(z[B].z - x.p2.z, 2)); return C + D - y < 1e-4; }); if (A) w.push({ id: z.id }); }); });
return w;
},
_contRefaz: function (t, u) {
var v = this._contDe; if (!v) return;
var w = g(t && t.instalacoes && t.instalacoes.trechos).filter(function (z) { return ["p1", "p2"].some(function (A) { return Math.abs(z[A].x - u.x) + Math.abs(z[A].y - u.y) + Math.abs(z[A].z - u.z) < 1e-3; }); }); if (w.length !== 1) return;
w = w[0]; var x = Math.abs(w.p1.x - u.x) + Math.abs(w.p1.y - u.y) + Math.abs(w.p1.z - u.z) < 1e-3, y = x ? w.p2 : w.p1;
v.id = w.id; v.naP1 = x; v.longe = { x: y.x, y: y.y, z: y.z };
},
girarTransposicao: function (t) {
var u = c(), v = a.HidTranspAuto; if (!u || !v || !t || !t.P) return false;
var w = u.editarEstado ? u.editarEstado() : null; w = w && w.estado; if (!w || !v.curvaEm(w, t.P)) return false;
var x = this._transpMem;
var y = v.ciclo(w, u.familiaAvaliar, u.editarOps ? u.editarOps() : [], t.P, { primeiro: t.primeiro != null ? t.primeiro : (x && Math.abs(x.P.x - t.P.x) + Math.abs(x.P.y - t.P.y) + Math.abs(x.P.z - t.P.z) < 0.02 ? x.primeiro : null) });
if (!y.ok) { j("Curva de transposição: " + y.motivo); return true; }
var z = t.fim && this._ctx ? this._ctx() : null, A = { op: "lote", id: "hid-transp-" + Date.now(), origem: "hidtransp", ops: y.ops };
if (z && z.edit && z.edit.p1) z.op(A); else u.editarLote(A);
this._transpMem = { P: y.P, primeiro: y.novo };
if (t.fim) {
this._transp = { P: y.P, primeiro: y.novo, fim: t.fim };
var B = u.editarEstado ? u.editarEstado() : null; if (B && B.estado) this._contRefaz(B.estado, t.fim);
if (this._traco) { var C = this._traco.ids; y.ops.forEach(function (E) { if (E.op === "trecho" && String(y.novo) === String(E.id) && C.indexOf(E.id) < 0) C.push(E.id); }); }
}
var D = "Curva de transposição " + y.rotulo + ". Espaço de novo muda outra vez."; j(D); try { if (z) z.hint(D); } catch (E) {}
return true;
},
mudarAltura: function (t) {
if (!this._previaHidro()) return false;
var u = this._ctx(), v = this.cfg, w = b(); if (!u || !v || !w || !u.edit || !u.edit.p1 || v.ferramenta === "peca" || v.ferramenta === "linha-ref") return false;
var x = u.edit, y = this._baseEmCurso(x), z = { x: x.p1.x, y: x.p1.y, z: x.p1.z }, A = i(y + f(t, 0));
if (Math.abs(A - z.y) <= 1e-3) return false;
var B = w.SISTEMAS[v.sistema], C = { x: z.x, y: A, z: z.z };
var D = this._sobe && B.gravidade ? this._opTrecho(C, z, x.ops) : this._opTrecho(z, C, x.ops);
if (!w.normTrecho(D)) return false;
u.op(D); u.inicio(C); u.marcar(); this._inicio = null;
if (this._traco) this._traco.ids.push(D.id);
var E = B.gravidade && ((!this._sobe && A > z.y) || (this._sobe && A < z.y));
var F = (A > z.y ? "Subiu " : "Desceu ") + e(Math.abs(A - z.y), 2) + " m na vertical (joelhos no pé e no topo). Altura de trabalho agora " + e(A - y, 2) + " m — continue o traço." +
(E ? " ⚠ o esgoto não pode SUBIR no sentido do escoamento: confira (desenhe a partir do tubo de queda para subir até o aparelho)." : "");
j(F); try { u.hint(F); } catch (G) {}
return true;
},
pontoCorte: function (t, u, v, w) {
if (w && a.HidTrava) { var x = a.HidTrava.pontoTravado(t, u, w, this._setaDir); if (x) return x; }
var y = u.x - t.x, z = u.z - t.z, A = Math.sqrt(y * y + z * z), B = u.y - t.y;
if (v) return { tipo: "livre", p: { x: h(u.x), y: i(u.y), z: h(u.z) } };
var C = Math.atan2(B, A), D = Math.PI / 4, E = Math.round(C / D), F = Math.sqrt(A * A + B * B);
if (Math.abs(E) >= 2) return { tipo: "vertical", p: { x: t.x, y: i(t.y + (B >= 0 ? 1 : -1) * Math.abs(B)), z: t.z } };
if (E === 0) return { tipo: "horizontal", p: { x: h(u.x), y: t.y, z: h(u.z) } };
var G = Math.SQRT1_2 * F, H = A > 1e-9 ? y / A : 0, I = A > 1e-9 ? z / A : 0;
return { tipo: "inclinado", p: { x: h(t.x + H * G), y: i(t.y + (B >= 0 ? G : -G)), z: h(t.z + I * G) } };
},
alvoEm: function (t) {
if (!this._previaHidro()) return false;
var u = this._ctx(), v = this.cfg; if (!u || !v || !t || v.ferramenta === "peca") return false;
var w = u.edit, x = w.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
if (this.automatico() && this._agarrarQualquer(x, u.famAval, { x: t.x, z: t.z }, (w.base || 0) + this.alturaTrabalho(true))) return true;
return !!this.agarrar(x, u.famAval, { x: t.x, z: t.z }, v.sistema, null, w.p1 ? w.p1.y : (w.base || 0) + this.alturaTrabalho(true), w.p1 || null);
},
_pontoDigCorte: function (t, u, v, w, x) {
var y;
if (x !== null) {
var z = a.BimInstCon, A = z.doDesenho(t, { x: 0, y: 0 }), B = z.doDesenho(t, { x: 1, y: 0 }); if (!A || !B) return null;
var C = B.x - A.x, D = B.z - A.z, E = Math.sqrt(C * C + D * D); if (!(E > 1e-9)) return null;
var F = Math.cos(x * Math.PI / 180), G = Math.sin(x * Math.PI / 180); y = { x: F * C / E, y: G, z: F * D / E };
} else {
if (!v) return null;
var H = v.x - u.x, I = v.y - u.y, J = v.z - u.z, K = Math.sqrt(H * H + I * I + J * J); if (!(K > 1e-6)) return null;
y = { x: H / K, y: I / K, z: J / K };
}
return { x: h(u.x + y.x * w), y: i(u.y + y.y * w), z: h(u.z + y.z * w) };
},
_fecharDigCorte: function () {
var t = this._digCorte; this._digCorte = null; if (!t) return;
try { if (t.box.contains(document.activeElement)) document.activeElement.blur(); t.box.parentNode.removeChild(t.box); } catch (u) {}
},
_confirmarDigCorte: function () {
var t = this._digCorte, u = a.Bim2D, v = a.BimPrecisao, w = this.cfg ? this._ctx() : null; if (!t || !v || !w || !w.edit || !w.edit.p1) { this._fecharDigCorte(); return false; }
var x = u && u.def ? u.def(t.id) : null, y = t.box.querySelector('[data-pm="comp"]').value, z = t.box.querySelector('[data-pm="ang"]').value;
var A = v.lerNumero(y), B = z.trim() ? v.lerAngulo(z) : null;
if (A == null || !(A > 0.005)) { w.hint("Comprimento inválido: use metros (2,50) ou 250 cm."); return false; }
if (z.trim() && B == null) { w.hint("Ângulo inválido: use graus (45 ou -90)."); return false; }
var C = this._ultDirCorte, D = x ? this._pontoDigCorte(x, w.edit.p1, C && C.p, A, B) : null;
if (!D) { w.hint("Mova o mouse para a direção do tubo (ou digite o ângulo) e tecle Enter."); return false; }
var E = this.travaCorte ? this.travaCorte() : null;
this._fecharDigCorte();
if (a.HidGuias) a.HidGuias.limpar();
this.clique(w, D, { _corte: true, _trava: E || undefined });
return true;
},
_teclaCorte: function (t) {
var u = s;
if (u._digCorte && u._digCorte.box.contains(t.target)) {
if (t.key === "Enter") { t.preventDefault(); t.stopImmediatePropagation(); u._confirmarDigCorte(); }
else if (t.key === "Escape") { t.preventDefault(); t.stopImmediatePropagation(); u._fecharDigCorte(); }
else if (t.key === "Tab") { t.preventDefault(); t.stopImmediatePropagation(); var v = u._digCorte.box.querySelector('[data-pm="comp"]'), w = u._digCorte.box.querySelector('[data-pm="ang"]'); (document.activeElement === v ? w : v).focus(); }
else t.stopPropagation();
return;
}
if (t.ctrlKey || t.metaKey || t.altKey || !/^[0-9.,]$/.test(t.key)) return;
if (!u.cfg || u.cfg.ferramenta !== "tubo" || !u.travaContexto || u.travaContexto() !== "corte") return;
var x = t.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName || "") || x.isContentEditable || document.getElementById("modal-bg")) return;
var y = u._ultCorte, z = a.Bim2D, A = y && z && z._cache ? z._cache[y.id] : null; if (!A || !A.tela) return;
t.preventDefault(); t.stopImmediatePropagation();
u._fecharDigCorte();
var B = document.createElement("div"); B.className = "pm-dig"; B.setAttribute("data-pm", "digita-corte");
B.innerHTML = '<label>Comprimento <input data-pm="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
'<label>Ângulo <input data-pm="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus: 0 direita, 90 sobe"></label>';
A.tela.appendChild(B);
var C = A.tela.getBoundingClientRect(), D = y.ev;
if (D && isFinite(D.clientX)) { B.style.left = (D.clientX - C.left + 16) + "px"; B.style.top = (D.clientY - C.top + 14) + "px"; }
B.style.display = "flex";
var E = B.querySelector('[data-pm="comp"]'); E.value = t.key; E.focus();
u._digCorte = { id: y.id, box: B };
},
cliqueCorte: function (t, u, v) {
this._fecharDigCorte();
if (!this._previaHidro()) return false;
var w = a.Bim2D, x = a.BimInstCon, y = w && w.def ? w.def(t) : null;
if (!y || y.tipo === "planta" || !x || !v || !this.cfg) return false;
var z = this._ctx(), A = this.cfg; if (!z) return false;
var B = z.edit, C = { x: v[0], y: v[1] }, D = { _corte: true, altKey: !!(u && u.altKey), shiftKey: !!(u && u.shiftKey) };
if (B.p1 && this.travaCorte) D._trava = this.travaCorte() || undefined;
if (!x.pickCorte || A.ferramenta === "peca" || A.ferramenta === "acessorio" || A.ferramenta === "conexao-manual") { var E = x.doDesenho(y, C); if (!E) return false; this.clique(z, E, D); return true; }
var F = B.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
var G = D._trava ? null : x.pickCorte(F, z.famAval, y, C, Object.assign(this._filtroSis(), { tol: this._tolCorte(t) })), H;
if (G) {
H = G.P; D._alvo = G.alvo; D._sis = G.sistema;
if (!B.p1) this._planoC = { vista: t, t: G.t, rot: G.rotulo, modo: "peca" };
} else {
var I = this._tPlano(t, y, B);
H = x.noPlano(y, C, I); if (!H) return false;
D._alvo = null;
if (B.p1) D._mudaPlano = Math.abs(x.profundidade(y, B.p1) - I) > 0.005;
else if (!x.naFaixa(y, I, (f(A.dn, 50) || 50) / 2000)) { this._avisoFaixa(t, y, C, I); return true; }
}
this.clique(z, H, D);
this._indicadorPlano(t, G);
return true;
},
_tolCorte: function (t) {
var u = a.Bim2D, v = u && u._cache ? u._cache[t] : null, w = v && (v.svg || (v.el && v.el.querySelector ? v.el.querySelector("svg") : null));
var x = w && w.getScreenCTM ? w.getScreenCTM() : null; return x && x.a > 0 ? 10 / x.a : 0.08;
},
_tPlano: function (t, u, v) {
var w = a.BimInstCon, x = this._planoC && this._planoC.vista === t ? this._planoC : null;
if (x && x.modo === "corte") return 0;
if (v && v.p1) return w.profundidade(u, v.p1);
return x ? x.t : 0;
},
trocarPlanoCorte: function () {
var t = typeof document !== "undefined" ? document.querySelector('.bim-tela[data-ativa="1"]') : null, u = t ? t.getAttribute("data-vista") : null;
if (!this.cfg || !u || !/^d2[cv]-/.test(String(u))) return false;
var v = this._planoC && this._planoC.vista === u ? this._planoC : (this._planoC = { vista: u, t: 0, rot: "plano do corte", modo: "peca" });
v.modo = v.modo === "corte" ? "peca" : "corte";
this._indicadorPlano(u, null);
return true;
},
_indicadorPlano: function (t, u) {
if (typeof document === "undefined") return;
var v = a.Bim2D, w = a.BimInstCon, x = v && v._cache ? v._cache[t] : null, y = v && v.def ? v.def(t) : null; if (!x || !x.el || !y || !w) return;
var z = this.cfg && this._ctx() ? this._ctx().edit : null, A = this._planoC && this._planoC.vista === t ? this._planoC : null;
var B = u ? u.t : this._tPlano(t, y, z), C = u ? u.rotulo : (A && A.modo === "corte" ? "plano do corte" : (A ? A.rot : "plano do corte"));
var D = document.querySelector('.bim-inst-plano[data-vista="' + t + '"]');
if (!D) { D = document.createElement("div"); D.className = "bim-inst-plano"; D.setAttribute("data-vista", t); D.style.cssText = "position:fixed;z-index:41;pointer-events:none;background:rgba(255,255,255,.92);border:1px solid #9cc3ea;border-radius:4px;padding:2px 6px;font:11px sans-serif;color:#0b3b5c"; document.body.appendChild(D); }
var E = x.el.getBoundingClientRect(); D.style.left = (E.left + 10) + "px"; D.style.top = (E.bottom - 28) + "px";
D.textContent = (u ? "Começa em: " : "Plano: ") + C + ", prof. " + e(B, 2) + " m" + (A || u ? " · Tab: " + (A && A.modo === "corte" ? "plano da peça" : "plano do corte") : "");
D.setAttribute("data-prof", String(B));
D.style.display = this.cfg ? "" : "none";
var F = this;
if (!this._tIndPlano) this._tIndPlano = setInterval(function () {
var G = document.querySelectorAll(".bim-inst-plano"); if (!G.length) { clearInterval(F._tIndPlano); F._tIndPlano = null; return; }
var H = document.querySelector('.bim-tela[data-ativa="1"]'), I = H ? H.getAttribute("data-vista") : null, J = a.BimPlantaModelar;
var K = !!F.cfg && (!J || !J.ferramenta || J.ferramenta() === "inst");
for (var L = 0; L < G.length; L++) { var M = K && G[L].getAttribute("data-vista") === I; if ((G[L].style.display !== "none") !== M) G[L].style.display = M ? "" : "none"; }
}, 500);
},
_avisoFaixa: function (t, u, v, w) {
if (typeof document === "undefined") { this._ultimoAvisoFaixa = { id: t, t: w }; return; }
var x = a.BimInstCon, y = this, z = this._ctx(), A = this.cfg, B = x.quadro(u), C = a.Bim2D;
var D = z ? x.maisPerto(z.edit.estado || { instalacoes: { trechos: [], pecas: [] } }, z.famAval, u, v, A.sistema) : null;
var E = document.querySelector(".bim-inst-faixa"); if (E) E.parentNode.removeChild(E);
var F = document.createElement("div"); F.className = "bim-inst-faixa"; F.setAttribute("role", "dialog");
F.style.cssText = "position:fixed;z-index:62;left:50%;bottom:64px;transform:translateX(-50%);max-width:540px;background:#fff;border:2px solid #b45309;border-radius:8px;padding:10px 12px;font:13px/1.35 sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.3)";
var G = "de 0 a " + (B && B.prof ? e(B.prof, 2) + " m" : "todo o modelo");
var H = /^d2c-/.test(String(t)) && C && C.def && C.def(t) && C.def(t).corte;
F.innerHTML = '<div style="font-weight:700;margin-bottom:4px">⚠ O tubo vai ficar fora da faixa de vista</div><div data-faixa-msg>No plano a ' + e(w, 2) + " m de profundidade o tubo fica " +
(w < 0.05 ? "em cima do plano do corte (cortado ao meio, não aparece)" : "atrás da profundidade de vista") + " — a faixa do corte vai " + G + ". Nada foi criado.</div>" +
'<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><button type="button" class="btn sm" data-faixa="ajustar"' + (H ? "" : " disabled") + ">Ajustar a faixa</button>" +
'<button type="button" class="btn sm" data-faixa="peca"' + (D ? "" : " disabled") + ">Usar o plano da peça mais próxima" + (D ? " (" + D.rotulo + ", " + e(D.t, 2) + " m)" : "") + "</button>" +
'<button type="button" class="btn sm" data-faixa="cancelar">Cancelar</button></div>';
document.body.appendChild(F);
F.addEventListener("click", function (I) {
var J = I.target && I.target.closest ? I.target.closest("[data-faixa]") : null; if (!J || J.disabled) return;
var K = J.getAttribute("data-faixa"); if (F.parentNode) F.parentNode.removeChild(F);
if (K === "cancelar") { j("Nada criado."); return; }
var L = w;
if (K === "peca" && D) { L = D.t; y._planoC = { vista: t, t: D.t, rot: D.rotulo, modo: "peca" }; }
if (K === "ajustar") {
var M = C.def(t).corte, N = (f(A.dn, 50) || 50) / 2000;
if (B.prof != null && w > B.prof - N) M.prof = Math.ceil((w + N + 0.5) * 10) / 10;
else { var O = N + 0.15 - w; M.ax = h(M.ax - B.nx * O); M.az = h(M.az - B.nz * O); M.bx = h(M.bx - B.nx * O); M.bz = h(M.bz - B.nz * O); L = w + O; }
try { if (C._gravar) C._gravar(); if (C.redesenhar) C.redesenhar(t, true); } catch (R) {}
}
var P = C.def(t), Q = x.noPlano(P, K === "ajustar" ? x.noDesenho(P, x.noPlano(u, v, w)) : v, K === "ajustar" ? (x.profundidade(P, x.noPlano(u, v, w))) : L);
if (Q && y._ctx()) { y.clique(y._ctx(), Q, { _corte: true, _alvo: null }); y._indicadorPlano(t, null); }
});
j("O tubo ficaria fora da faixa de vista do corte: escolha ajustar a faixa ou o plano da peça mais próxima.");
},
pickTela: function (t, u) {
if (!this._previaHidro()) return null;
var v = c(); if (!v || !v.telaDe || !v.editarEstado) return null;
var w = v.editarEstado(), x = w && w.estado ? w.estado.instalacoes : null; if (!x) return null;
var y = null, z = 14;
(x.pecas || []).forEach(function (A) { var B = v.telaDe(A.x, A.y, A.z); if (!B || B.atras) return; var C = Math.sqrt((B.x - t) * (B.x - t) + (B.y - u) * (B.y - u)); if (C < z) { z = C; y = "edit:" + A.id; } });
if (y) return y;
z = 8;
(x.trechos || []).forEach(function (A) {
var B = v.telaDe(A.p1.x, A.p1.y, A.p1.z), C = v.telaDe(A.p2.x, A.p2.y, A.p2.z); if (!B || !C || B.atras || C.atras) return;
var D = C.x - B.x, E = C.y - B.y, F = D * D + E * E, G = F > 0 ? Math.max(0, Math.min(1, ((t - B.x) * D + (u - B.y) * E) / F)) : 0;
var H = B.x + G * D - t, I = B.y + G * E - u, J = Math.sqrt(H * H + I * I);
if (J < z) { z = J; y = "edit:" + A.id; }
});
if (y) return y;
return this.pickRefTela(t, u);
},
pickRefTela: function (t, u) {
if (!this._previaHidro()) return null;
var v = c(); if (!v || !v.telaDe || !v.editarEstado) return null;
var w = v.editarEstado(), x = w && w.estado ? w.estado.instalacoes : null, y = x && x.referencias; if (!y || !y.length) return null;
var z = null, A = 7;
y.forEach(function (B) {
var C = B.pts || [];
for (var D = 0; D + 1 < C.length; D++) {
var E = v.telaDe(C[D].x, C[D].y, C[D].z), F = v.telaDe(C[D + 1].x, C[D + 1].y, C[D + 1].z); if (!E || !F || E.atras || F.atras) continue;
var G = F.x - E.x, H = F.y - E.y, I = G * G + H * H, J = I > 0 ? Math.max(0, Math.min(1, ((t - E.x) * G + (u - E.y) * H) / I)) : 0;
var K = E.x + J * G - t, L = E.y + J * H - u, M = Math.sqrt(K * K + L * L);
if (M < A) { A = M; z = "edit:" + B.id; }
}
});
return z;
},
moverCorte: function (t, u, v) {
if (!this._previaHidro()) return false;
var w = a.Bim2D, x = a.BimInstCon, y = w && w.def ? w.def(t) : null;
if (!y || y.tipo === "planta" || !x || typeof document === "undefined") return false;
var z = w._cache && w._cache[t]; if (!z || !z.svg) return false;
var A = z.svg.querySelector("g.inst-corte-prev");
var B = function () { if (A && A.parentNode) A.parentNode.removeChild(A); };
var C = this.cfg ? this._ctx() : null, D = C && C.edit, E = b();
var F = this.cfg && this.cfg.ferramenta !== "peca" && this.cfg.ferramenta !== "acessorio" && v && E && D && x.pickCorte ? this._hoverCorte(t, y, z, C, { x: v[0], y: v[1] }) : null;
if (!this.cfg || this.cfg.ferramenta === "peca" || !D || !D.p1 || !v || !E) { B(); return !!this.cfg; }
var G = F ? F.P : (x.noPlano ? x.noPlano(y, { x: v[0], y: v[1] }, this._tPlano(t, y, D)) : x.doDesenho(y, { x: v[0], y: v[1] })); if (!G) { B(); return true; }
this._ultCorte = { id: t, ev: u, p: v };
var H = this.travaCorte ? this.travaCorte() : null;
var I = F && !H ? { tipo: "ligar", p: G } : this.alinharCorte(D.p1, this.pontoCorte(D.p1, G, !!(u && u.altKey), H), H ? { _trava: H, altKey: !!(u && u.altKey) } : u, { desenhar: true }), J = x.noDesenho(y, D.p1), K = x.noDesenho(y, I.p);
this._ultDirCorte = { p1: D.p1, p: I.p };
if (!J || !K) { B(); return true; }
var L = "http://www.w3.org/2000/svg";
if (!A) { A = document.createElementNS(L, "g"); A.setAttribute("class", "inst-corte-prev"); A.setAttribute("pointer-events", "none"); A.setAttribute("data-inst-corte-prev", "1"); }
if (A.parentNode !== z.svg || z.svg.lastChild !== A) z.svg.appendChild(A);
while (A.firstChild) A.removeChild(A.firstChild);
var M = E.SISTEMAS[this.cfg.sistema] || {}, N = M.cor || "#2d6a9c";
var O = a.BimTuboPrevia, P = null; try { P = O && O.deTubo ? O.deTubo(this.cfg, a.HidGeo, E.MATERIAIS) : null; } catch (ma) { P = null; }
var Q = x.noDesenho(y, { x: D.p1.x, y: D.p1.y + 1, z: D.p1.z }), R = Q ? Math.sqrt(Math.pow(Q.x - J.x, 2) + Math.pow(Q.y - J.y, 2)) : 0;
var S = K.x - J.x, T = K.y - J.y, U = Math.sqrt(S * S + T * T), V;
if (P > 0 && R > 0 && U > 1e-9) {
var W = P * R / 2, X = -T / U * W, Y = S / U * W;
V = document.createElementNS(L, "polygon");
V.setAttribute("points", (J.x + X) + "," + (J.y + Y) + " " + (K.x + X) + "," + (K.y + Y) + " " + (K.x - X) + "," + (K.y - Y) + " " + (J.x - X) + "," + (J.y - Y));
V.setAttribute("fill", N); V.setAttribute("fill-opacity", "0.55"); V.setAttribute("stroke", N); V.setAttribute("stroke-width", "0.9"); V.setAttribute("vector-effect", "non-scaling-stroke");
V.setAttribute("class", "inst-corte-tubo"); V.setAttribute("data-de", String(P)); V.setAttribute("data-largura", String(2 * W));
A.appendChild(V);
var Z = document.createElementNS(L, "circle"); Z.setAttribute("cx", J.x); Z.setAttribute("cy", J.y); Z.setAttribute("r", W * 1.25);
Z.setAttribute("fill", N); Z.setAttribute("fill-opacity", "0.9"); Z.setAttribute("class", "inst-corte-encaixe"); A.appendChild(Z);
} else {
V = document.createElementNS(L, "line");
V.setAttribute("x1", J.x); V.setAttribute("y1", J.y); V.setAttribute("x2", K.x); V.setAttribute("y2", K.y);
V.setAttribute("stroke", N); V.setAttribute("stroke-width", "2"); V.setAttribute("stroke-dasharray", "6 4"); V.setAttribute("vector-effect", "non-scaling-stroke");
A.appendChild(V);
}
if (H && this._travaGuiaCorte) this._travaGuiaCorte(A, L, J, K, H, z.vb);
var _ = I.p.x - D.p1.x, $ = I.p.y - D.p1.y, aa = I.p.z - D.p1.z, ba = Math.sqrt(_ * _ + $ * $ + aa * aa);
var ca = z.vb || { w: 10 }, da = document.createElementNS(L, "text");
da.setAttribute("x", (J.x + K.x) / 2); da.setAttribute("y", (J.y + K.y) / 2); da.setAttribute("font-size", String(ca.w / 70)); da.setAttribute("fill", N);
da.setAttribute("paint-order", "stroke"); da.setAttribute("stroke", "#fff"); da.setAttribute("stroke-width", String(ca.w / 400));
var ea = this.rotuloTraco(D.p1, I.p);
da.textContent = (H ? "trava " : "") + ({ vertical: "vertical", horizontal: "horizontal", inclinado: "45°", livre: "livre", ligar: "liga em " + (F ? F.rotulo : "") }[I.tipo] || I.tipo) + " · " + e(ba, 2) + " m" + (ea ? " · " + ea.texto : "");
var fa = null; try { fa = this.conflitoTraco(D.p1, I.p, { comY: true }); } catch (ma) { fa = null; }
if (fa) { da.textContent += " " + fa.texto; da.setAttribute("fill", "#c62828"); V.setAttribute("stroke", "#c62828"); if (V.tagName === "polygon") V.setAttribute("fill", "#c62828"); V.setAttribute("data-conflito", fa.tipos.join(",")); A.setAttribute("data-conflito", fa.tipos.join(",")); }
A.appendChild(da);
var ga = ea && ea.seta, ha = ga ? x.noDesenho(y, ga.de) : null, ia = ga ? x.noDesenho(y, ga.para) : null;
if (ha && ia && Math.sqrt(Math.pow(ia.x - ha.x, 2) + Math.pow(ia.y - ha.y, 2)) > 1e-6) {
var ja = Math.atan2(ia.y - ha.y, ia.x - ha.x) * 180 / Math.PI, ka = ca.w / 90, la = document.createElementNS(L, "polygon");
la.setAttribute("points", ka + ",0 " + (-ka) + "," + (ka * 0.6) + " " + (-ka) + "," + (-ka * 0.6)); la.setAttribute("fill", "#b0413e"); la.setAttribute("data-seta-descida", "1"); la.setAttribute("data-ang", String(Math.round(ja)));
la.setAttribute("transform", "translate(" + ((J.x + K.x) / 2) + "," + ((J.y + K.y) / 2 + ca.w / 120) + ") rotate(" + ja + ")");
A.appendChild(la);
}
this._previaCorte = { id: t, tipo: I.tipo, comprimento: ba, p: I.p };
return true;
},
_hoverCorte: function (t, u, v, w, x) {
var y = a.BimInstCon, z = b(), A = "http://www.w3.org/2000/svg", B = w.edit.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
var C = y.pickCorte(B, w.famAval, u, x, Object.assign(this._filtroSis(), { tol: this._tolCorte(t) }));
if (C && this.automatico() && z.SISTEMAS[C.sistema]) C.rotulo = z.SISTEMAS[C.sistema].nome + " · " + C.rotulo + (C.alvo.dn ? " (DN " + C.alvo.dn + ")" : "");
var D = v.svg.querySelector("g.inst-corte-hover");
if (!C) { if (D && D.parentNode) D.parentNode.removeChild(D); this._hoverPk = null; this._indicadorPlano(t, null); return null; }
if (!D) { D = document.createElementNS(A, "g"); D.setAttribute("class", "inst-corte-hover"); D.setAttribute("pointer-events", "none"); }
if (D.parentNode !== v.svg) v.svg.appendChild(D);
while (D.firstChild) D.removeChild(D.firstChild);
D.setAttribute("data-inst-hover", C.alvo.tipo); D.setAttribute("data-rotulo", C.rotulo); D.setAttribute("data-prof", String(C.t));
var E = v.vb || { w: 10 }, F = "#00b4d8";
var G = C.alvo.trecho, H = G ? ((B.instalacoes || {}).trechos || []).filter(function (N) { return N.id === G; })[0] : null;
if (H) {
var I = y.noDesenho(u, H.p1), J = y.noDesenho(u, H.p2), K = document.createElementNS(A, "line");
K.setAttribute("x1", I.x); K.setAttribute("y1", I.y); K.setAttribute("x2", J.x); K.setAttribute("y2", J.y);
K.setAttribute("stroke", F); K.setAttribute("stroke-width", "7"); K.setAttribute("stroke-opacity", "0.45"); K.setAttribute("stroke-linecap", "round"); K.setAttribute("vector-effect", "non-scaling-stroke");
D.appendChild(K);
}
var L = y.noDesenho(u, C.P), M = document.createElementNS(A, "circle");
M.setAttribute("cx", L.x); M.setAttribute("cy", L.y); M.setAttribute("r", String(E.w / 180)); M.setAttribute("fill", "#fff"); M.setAttribute("stroke", F); M.setAttribute("stroke-width", "2.5"); M.setAttribute("vector-effect", "non-scaling-stroke");
D.appendChild(M);
this._hoverPk = C; this._indicadorPlano(t, C);
return C;
},
_renivelarTraco: function (t, u, v, w) {
var x = this._traco, y = a.HidMao; if (!x || !x.flex || !y) return { ok: false, erro: "o traço começou num tubo ou numa caixa (a cota está presa nela)" };
var z = ((t.instalacoes || {}).trechos || []).filter(function (B) { return x.ids.indexOf(B.id) >= 0; });
if (!z.length && x.fixos.length) return { ok: false, erro: "o traço saiu do ponto sem descida embutida" };
var A = y.renivelar(z, u, x.fixos, w && w.gravidade ? { piso: v, cobrimento: this.COBRIMENTO } : {});
return A.erro ? { ok: false, erro: A.erro } : { ok: true, ops: A.ops, dy: u };
},
pontoLigacao: function (t, u) {
var v = t || {}, w = { x: v.x, y: v.y, z: v.z, sistema: u.sistema, dn: v.dn > 0 ? v.dn : (v.tipo === "aparelho" ? 0 : u.dn) };
if (v.tipo === "aparelho") { w.tipo = "conector"; w.famInst = v.famInst; w.parede = v.parede || null; return w; }
if (v.tipo === "peca") { w.tipo = "peca"; w.id = v.id; w.y = v.hub ? h(Math.min(v.hub.yTop - 0.03, Math.max(v.hub.yBot + 0.03, v.y - 0.06))) : v.y; return w; }
if (v.tipo === "vertical") { var x = this._trecho(v.trecho); w.tipo = "vertical"; w.trecho = v.trecho; if (x) { w.yBase = Math.min(x.p1.y, x.p2.y); w.yTopo = Math.max(x.p1.y, x.p2.y); } return w; }
if (v.tipo === "meio" || v.tipo === "ponta") { w.tipo = v.tipo; w.trecho = v.trecho; return w; }
return null;
},
pontoInterligar: function (t, u, v) {
var w = b(); if (!w || !t || v == null) return null; v = String(v).replace(/^edit:/, "");
var x = m(t.instalacoes && t.instalacoes.pecas).filter(function (A) { return String(A.id) === v; })[0];
if (x && w.PECAS[x.peca] && w.PECAS[x.peca].sistemas[0] !== "eletrica") return { tipo: "peca", id: x.id, peca: x.peca, x: x.x, y: x.y, z: x.z, hub: x.hub || null, sistema: x.sistema };
var y = []; try { y = w.conectoresDoEstado(t, u).filter(function (A) { return String(A.famInst) === v && /^(esgoto|agua_fria|pluvial)$/.test(A.sistema); }); } catch (A) { y = []; }
y.sort(function (A, B) { return (A.sistema === "esgoto" ? 0 : 1) - (B.sistema === "esgoto" ? 0 : 1); });
var z = y[0]; return z ? { tipo: "aparelho", famInst: z.famInst, x: z.x, y: z.y, z: z.z, dn: z.dn, parede: z.parede || null, sistema: z.sistema, nome: z.nome } : null;
},
interligarDe: function (t) {
var u = this._ctx(); if (!u) return false;
var v = this.pontoInterligar(u.edit && u.edit.estado || u.estado, u.famAval || u.avaliarFam, t); if (!v) { o("Interligar: escolha uma peça (caixa, ralo) ou um aparelho com ponto de ligação.", "aviso"); return false; }
if (!this.armar("tubo", { sistema: v.sistema })) return false;
var w = this._ctx(); if (!w) return false;
this._interligar = v;
try { w.hint("Interligar a…: clique no destino (outro equipamento, caixa, ponta ou meio de um tubo). O fluxo e a inclinação saem sozinhos; Esc cancela."); } catch (x) {}
return true;
},
ligarNaCaixa: function (t) {
var u = this._ctx(), v = a.HidLigar; if (!u || !v || !v.caixaMaisPerto) return false;
var w = u.edit && u.edit.estado || u.estado, x = u.famAval || u.avaliarFam;
var y = this.pontoInterligar(w, x, t);
if (!y || y.tipo !== "aparelho" || y.sistema !== "esgoto") { o("Ligar na caixa sifonada: escolha um aparelho com saída de esgoto.", "aviso"); return false; }
var z = v.caixaMaisPerto(w, x, y);
if (!z) { o("Não há caixa sifonada neste pavimento: coloque uma (Hidrossanitário › Peça) e tente de novo.", "aviso"); return false; }
if (!this.armar("tubo", { sistema: "esgoto" })) return false;
var A = this._ctx(); if (!A) return false;
var B = z.pk; this._interligar = y;
try { A.hint("Ligar na caixa sifonada: " + ((b().PECAS || {})[B.peca] || {}).nome + " " + B.id + " (a " + e(z.dist, 2) + " m" + (z.mesmoAmbiente ? ", no mesmo ambiente" : "") + ")."); } catch (C) {}
this.clique(A, { x: B.x, y: B.y, z: B.z }, { _encaixe: true, _alvo: { tipo: "peca", x: B.x, y: B.y, z: B.z, id: B.id, peca: B.peca, hub: B.hub || null, sistema: B.sistema } });
return true;
},
cliqueLinhaRef: function (t, u, v) {
var w = this.cfg, x = t.edit, y = x.base || 0;
if (!u) { t.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
var z = this.livre(v), A = i(y + this.alturaTrabalho(false)), B = { x: h(u.x), z: h(u.z) }, C = null;
if (v && v._corte && isFinite(Number(u.y))) A = i(u.y);
if (w.perfil) A = i(y);
if (!(v && v._corte) && a.HidSelecaoUI && a.HidSelecaoUI.encaixeDoClique) { try { C = a.HidSelecaoUI.encaixeDoClique(w.sistema); } catch (F) { C = null; } }
if (C && C.P) B = { x: h(C.P.x), z: h(C.P.z) };
if (!x.p1) this._ref = null;
var D = this._ref;
if (!D) {
this._ref = { pts: [{ x: B.x, y: A, z: B.z }] };
t.inicio({ x: B.x, y: A, z: B.z });
if (w.perfil) { t.hint("Perfil longitudinal: clique os pontos do caminho (90° e 45°; Alt = ângulo livre). Enter ou duplo clique termina; Esc cancela."); return; }
t.hint("Linha de referência: 1º ponto a " + e(A - y, 2) + " m do nível. Clique os pontos seguintes (90° e 45°; Alt = ângulo livre). Enter ou duplo clique termina; Esc cancela.");
return;
}
var E = D.pts[D.pts.length - 1];
if (!C && !z) B = this.travar({ x: E.x, z: E.z }, B, w.angulo === "orto");
if (Math.hypot(B.x - E.x, B.z - E.z) < 0.03) { this.fecharLinhaRef(t); return; }
D.pts.push({ x: B.x, y: A, z: B.z });
t.inicio({ x: B.x, y: A, z: B.z });
this._previaRef();
t.hint((w.perfil ? "Perfil longitudinal: " : "Linha de referência: ") + D.pts.length + " pontos (" + e(this._compRef(D.pts), 2) + " m). Clique o próximo; Enter ou duplo clique termina; Esc cancela.");
},
_mudarPerfil: function (t, u) {
var v = a.HidPerfil, w = this.cfg && this.cfg.perfil, x = Number(String(u).replace(",", ".")); if (!w || !v || !isFinite(x) || x <= 0) return;
if (w.ele) { if (t === "i:pf-dn") w.dn = x; else if (t === "i:pf-prof") w.prof = Math.min(x, 10); return; }
if (t === "i:pf-dn") { var y = w.decl === v.minimoDe(w.dn); w.dn = x; if (y) w.decl = v.minimoDe(x); }
else if (t === "i:pf-decl") w.decl = Math.min(x, 45);
else if (t === "i:pf-prof") w.prof = Math.min(x, 10);
},
_compRef: function (t) { var u = 0; for (var v = 1; v < t.length; v++) u += Math.hypot(t[v].x - t[v - 1].x, t[v].z - t[v - 1].z); return u; },
_previaRef: function () {
var t = c(), u = this._ref; if (!t || !t.editarPreviaInst) return;
try { t.editarPreviaInst(u && u.pts.length >= 2 ? [{ op: "instRef", id: "rf-previa", pts: JSON.parse(JSON.stringify(u.pts)) }] : null); } catch (v) {}
},
fecharLinhaRef: function (t) {
t = t || this._ctx(); var u = this._ref; if (!t || !u) return false;
if (this.cfg && this.cfg.perfil) return this._fecharPerfil(t, u);
if (u.pts.length < 2) { t.hint("Linha de referência: clique pelo menos mais um ponto (Esc cancela)."); return false; }
var v = t.edit, w = { op: "instRef", id: this._proxId("rf", v.ops), pts: JSON.parse(JSON.stringify(u.pts)) };
this._ref = null; this._previaRef();
t.op(w); t.fim(); this._refUltima = w.id; t.marcar();
var x = "Linha de referência gravada (" + w.pts.length + " pontos, " + e(this._compRef(w.pts), 2) + " m). Agora, com a ferramenta Tubo, clique no aparelho e no destino: o traçado segue a linha (1ª opção da prévia). Ctrl+Z desfaz; Delete apaga a linha.";
j(x); try { t.hint(x); } catch (y) {}
return true;
},
_fecharPerfil: function (t, u) {
var v = a.HidPerfil, w = t.edit, x = this.cfg; if (!v) return false;
if (u.pts.length < 2) { t.hint("Perfil longitudinal: clique pelo menos mais um ponto (Esc cancela)."); return false; }
if (x.perfil.ele) return this._fecharPerfilEle(t, u);
var y = { dn: x.perfil.dn, prof: x.perfil.prof, terreno: i(w.base || 0) }; if (typeof x.perfil.decl === "number") y.decl = x.perfil.decl;
var z = { op: "instRef", id: this._proxId("rf", w.ops), nome: v.proximoNome(w.estado), pts: JSON.parse(JSON.stringify(u.pts)), perfil: y };
this._ref = null; this._previaRef(); t.op(z); t.fim(); t.marcar();
var A = null, B = { id: z.id, nome: z.nome, pontos: z.pts }; for (var C in y) B[C] = y[C];
try { A = v.montar(w.estado, null, B); } catch (E) { A = null; }
var D = v.resumo(A) + " Sai na folha \"PERFIL LONGITUDINAL - " + z.nome + "\" das pranchas. Ctrl+Z desfaz; Delete apaga a linha.";
j(D); try { t.hint(D); } catch (E) {} o(v.resumo(A), A ? "ok" : "aviso");
if (A && a.HidPranchasUI && a.HidPranchasUI.perfilNaFolha) setTimeout(function () { try { a.HidPranchasUI.perfilNaFolha(z.id); } catch (E) { o("A folha do perfil não abriu: " + (E && E.message || E), "erro"); } }, 60);
return true;
},
_fecharPerfilEle: function (t, u) {
var v = a.EleEnterrada, w = t.edit, x = this.cfg; if (!v) return false;
var y = { ele: 1, dn: x.perfil.dn, prof: x.perfil.prof };
var z = { op: "instRef", id: this._proxId("rf", w.ops), nome: v.proximoNome(w.estado), pts: JSON.parse(JSON.stringify(u.pts)), perfil: y };
this._ref = null; this._previaRef(); t.op(z); t.fim(); t.marcar();
var A = null, B = { id: z.id, nome: z.nome, pontos: z.pts }; for (var C in y) B[C] = y[C];
var D = null; try { var E = c(); if (a.EleCircuitos) D = a.EleCircuitos.analisar({ estado: w.estado, avaliarFam: E && E.familiaAvaliar ? function (G, H, I) { return E.familiaAvaliar(G, H, I); } : null }); } catch (G) {}
try { A = v.montar(w.estado, B, { A: D }); } catch (G) { A = null; }
var F = v.resumo(A) + " Sai na folha \"PERFIL LONGITUDINAL - " + z.nome + "\" das pranchas elétricas. Duplo clique na linha abre o perfil; Ctrl+Z desfaz; Delete apaga a linha.";
j(F); try { t.hint(F); } catch (G) {} o(v.resumo(A), A && !(A.violacoes || []).length ? "ok" : "aviso");
if (A && a.HidPerfilUI) setTimeout(function () { try { a.HidPerfilUI.abrir(z.id); } catch (G) { o("O perfil não abriu: " + (G && G.message || G), "erro"); } }, 60);
return true;
},
cancelarLinhaRef: function (t) {
t = t || this._ctx(); if (!this._ref) return false;
this._ref = null; this._previaRef();
try { if (t) t.fim(); } catch (u) {}
j(this.cfg && this.cfg.perfil ? "Perfil longitudinal cancelado." : "Linha de referência cancelada."); return true;
},
dicaLinhaRef: function () {
var t = this.cfg, u = b();
if (t.perfil) return "Perfil longitudinal: clique os pontos do caminho na planta, por cima do tubo ou em lugar vazio. Enter ou duplo clique termina; Esc cancela.";
return "Linha de referência (" + u.SISTEMAS[t.sistema].nome + ", a " + e(this.alturaTrabalho(false), 2) + " m do nível): clique os pontos da linha tracejada (90° e 45°). Enter ou duplo clique termina; Esc cancela. Depois, com a ferramenta Tubo, clique no aparelho e no destino: o tubo segue a linha.";
},
esquemaLinhaRef: function () {
var t = this.cfg, u = b(), v = this;
var w = function (x, y, z, A) { return { id: x, rotulo: y, leitura: true, valor: z, motivo: A }; };
if (t.perfil && t.perfil.ele) return { icone: "regua", semEditarTipo: true, titulo: "Perfil elétrico",
secoes: [{ nome: "Onde já existe eletroduto enterrado", params: [w("i:pf-le", "O que sai", "o do projeto", "DN, cotas, caixas e circuitos vêm do modelo. A distância é medida no eixo do eletroduto, não no risco.")] },
{ nome: "Onde não há eletroduto (proposta)", params: [
{ id: "i:pf-dn", rotulo: "Diâmetro", tipo: "lista", valor: String(t.perfil.dn), opcoes: ["20", "25", "32"].map(function (x) { return { id: x, rotulo: "DN " + x }; }) },
{ id: "i:pf-prof", rotulo: "Profundidade", unidade: "m", tipo: "numero", passo: "0.05", valor: t.perfil.prof }] }],
onMudar: function (x, y) { v._mudarPerfil(x, y); return v.esquemaFerramenta(); } };
if (t.perfil) return { icone: "regua", semEditarTipo: true, titulo: "Perfil longitudinal",
secoes: [{ nome: "Onde já existe tubo", params: [w("i:pf-le", "O que sai", "o do projeto", "DN, caimento, cotas e profundidade das caixas vêm do modelo. A distância é medida no eixo do tubo, não no risco.")] },
{ nome: "Onde não há tubo (proposta)", params: [
{ id: "i:pf-dn", rotulo: "Diâmetro", tipo: "lista", valor: String(t.perfil.dn), opcoes: ["75", "100", "150", "200"].map(function (x) { return { id: x, rotulo: "DN " + x }; }) },
{ id: "i:pf-decl", rotulo: "Caimento", unidade: "%", tipo: "numero", passo: "0.1", valor: t.perfil.decl },
{ id: "i:pf-prof", rotulo: "Profundidade da 1ª caixa", unidade: "m", tipo: "numero", passo: "0.05", valor: t.perfil.prof }] }],
onMudar: function (x, y) { v._mudarPerfil(x, y); return v.esquemaFerramenta(); } };
return { icone: "eixo", semEditarTipo: true, titulo: "Linha de referência",
secoes: [{ nome: "Linha", params: [
{ id: "i:sistema", rotulo: "Sistema (define a altura)", tipo: "lista", valor: t.sistema, opcoes: ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"].map(function (x) { return { id: x, rotulo: u.SISTEMAS[x].nome }; }) },
{ id: "i:cota", rotulo: "Cota da linha (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: this.alturaTrabalho(false) },
w("i:rf-como", "Como usar", "puxe e ligue", "Desenhe a linha tracejada; depois, com o Tubo, clique no aparelho e no destino: o tubo segue a linha (a 1ª opção da prévia, Tab troca). Não entra em orçamento nem em lista de material.")] }],
onMudar: function (x, y) { v.mudarCfg(x, y); return v.esquemaFerramenta(); } };
},
_ensaiarTraco: function (t, u, v, w, x, y) {
var z = a.BimEdit, A = b(), B = this, C = this.cfg; if (!z || !A || !C) return { ok: false, erro: "sem motor" };
var D = {}, E = ["_inicio", "_traco", "_baseTraco", "_sobe", "_dnOrigem", "_contDe", "_meioAgua", "_incHerdada", "_cantoMsg", "_ultimoSnap", "_ultimaSaida", "_interligar", "_ligacao", "_ensaio", "_tomadaVent", "_dnTomada"];
E.forEach(function (ya) { D[ya] = B[ya]; });
var F = JSON.stringify(C), G = Object.prototype.hasOwnProperty.call(this, "pintarProps"), H = this.pintarProps;
var I = [], J = { p1: null, base: v, ops: u.slice(), estado: null }, K = { ok: false, erro: "não rodou" };
var L = null;
function M(ya) { var za = A.novoEstado(); z.achatar(ya).forEach(function (Aa) { if (Aa && Aa.op) A.aplicarOp(za, Aa); }); return za; }
function N(ya, za) {
if (A.ehOp && A.ehOp(ya.op)) return true;
return (ya.op === "apagar" || ya.op === "mover") && ya.id != null && !!(za.trechos[ya.id] || za.pecas[ya.id] || (za.acessorios && za.acessorios[ya.id]) || (za.referencias && za.referencias[ya.id]));
}
if (!this._ensaioLento && A.novoEstado && t.edit && t.edit.estado && t.edit.estado.instalacoes && z.achatar) {
try {
var O = A.fechar(M(t.edit.ops || []));
if (JSON.stringify(O) === JSON.stringify(t.edit.estado.instalacoes)) L = { inst: M(u), casca: t.edit.estado, lento: false, n: u.length };
} catch (ya) { L = null; }
}
function P() {
if (L && !L.lento) {
if (L.n > J.ops.length) L.lento = true;
else {
var ya = z.achatar(J.ops.slice(L.n));
for (var za = 0; za < ya.length; za++) if (!ya[za] || !N(ya[za], L.inst)) { L.lento = true; break; }
if (!L.lento) {
ya.forEach(function (Ba) { A.aplicarOp(L.inst, Ba); });
L.n = J.ops.length;
var Aa = {}; Object.keys(L.casca).forEach(function (Ba) { Aa[Ba] = L.casca[Ba]; });
Aa.instalacoes = A.fechar(L.inst); J.estado = Aa; return;
}
}
}
J.estado = z.aplicar(J.ops);
}
var Q = { edit: J, famAval: t.famAval, hint: function (ya) { I.push(String(ya)); }, marcar: function () {},
op: function (ya) { J.ops.push(ya); P(); }, inicio: function (ya) { J.p1 = { x: ya.x, y: ya.y, z: ya.z }; }, fim: function () { J.p1 = null; } };
function R(ya) { return JSON.parse(JSON.stringify(ya)); }
function S(ya, za) { return Math.hypot(ya.x - za.x, ya.z - za.z) <= 0.01; }
try {
this.pintarProps = function () {}; this._ensaio = true;
this._interligar = null; this._ligacao = null; this._inicio = null; this._traco = null; this._baseTraco = null; this._sobe = false; this._contDe = null; this._meioAgua = null;
P();
var T = function (ya) { return { _forcar: true, _alvo: ya, _ensaio: true }; };
this.clique(Q, { x: w.x, y: w.y, z: w.z }, T(R(w)));
if (!J.p1) throw new Error("o ponto de partida não abriu o traço");
var U = C.angulo === "livre";
for (var V = 0; V < x.length; V++) {
var W = x[V], X = { x: J.p1.x, z: J.p1.z }, Y = W.x - X.x, Z = W.z - X.z, _ = Math.hypot(Y, Z), $ = [W];
if (_ < 0.05) continue;
var aa = Math.PI / (C.angulo === "orto" ? 2 : 4), ba = Math.atan2(Z, Y), ca = Math.round(ba / aa), da = _ * Math.abs(Math.sin(ba - ca * aa));
var ea = 0.08, fa = da > 0.002 && da <= ea && _ > 3 * ea;
if (!U && da > 0.002 && !fa) {
var ga = x[V + 1] || (y ? { x: y.x, z: y.z } : W), ha = Math.abs(ga.x - W.x) >= Math.abs(ga.z - W.z);
var ia = { x: W.x, z: X.z }, ja = { x: X.x, z: W.z }, ka = ha ? [ja, ia] : [ia, ja], la = false;
ka.forEach(function (ya) { if (!la && Math.hypot(ya.x - X.x, ya.z - X.z) >= 0.05 && Math.hypot(ya.x - W.x, ya.z - W.z) >= 0.05) { $ = [ya, W]; la = true; } });
}
for (var ma = 0; ma < $.length; ma++) {
var na = J.ops.length, oa = J.p1 ? J.p1.y : 0;
this.clique(Q, { x: $[ma].x, y: oa, z: $[ma].z }, T(null));
if (J.ops.length === na || !J.p1) throw new Error("o traço recusou o vértice " + (V + 1) + (I.length ? " (" + I[I.length - 1] + ")" : ""));
}
if (!S(J.p1, W) && !(fa && Math.hypot(J.p1.x - W.x, J.p1.z - W.z) <= ea + 0.01)) throw new Error("o traço não passou pelo vértice " + (V + 1));
}
var pa = J.ops.length;
this.clique(Q, { x: y.x, y: y.y, z: y.z }, T(R(y)));
if (J.p1 || J.ops.length === pa) throw new Error("o traço não chegou ao destino" + (I.length ? " (" + I[I.length - 1] + ")" : ""));
K = { ok: true, novas: J.ops.slice(u.length) };
} catch (ya) { K = { ok: false, erro: ya && ya.message ? ya.message : String(ya) }; }
finally {
B._ultimoEnsaio = { incremental: !!(L && !L.lento) };
if (B._ensaioConferir && L && !L.lento) { try { var qa = JSON.stringify(z.aplicar(J.ops).instalacoes), ra = JSON.stringify(J.estado.instalacoes); B._ultimoEnsaio.confere = qa === ra; if (!B._ultimoEnsaio.confere && typeof process !== "undefined" && process.env.DBG) { for (var sa = 0; sa < qa.length; sa++) if (qa[sa] !== ra[sa]) { console.log("DIFFINC@" + sa + " " + qa.slice(Math.max(0, sa - 150), sa + 150) + " ||| " + ra.slice(Math.max(0, sa - 150), sa + 150)); break; } console.log(qa.length, ra.length); } } catch (ya) { B._ultimoEnsaio.confere = false; } }
E.forEach(function (ya) { B[ya] = D[ya]; });
if (G) this.pintarProps = H; else delete this.pintarProps;
Object.keys(C).forEach(function (ya) { delete C[ya]; }); var ta = JSON.parse(F); Object.keys(ta).forEach(function (ya) { C[ya] = ta[ya]; });
}
if (!K.ok) return K;
var ua = [], va = {};
(function ya(za) { za.forEach(function (Aa) { if (Aa && Aa.op === "lote") ya(Aa.ops || []); else ua.push(Aa); }); })(K.novas);
ua.forEach(function (ya) { if (ya.op === "trecho") va[ya.id] = ya; });
var wa = 0; Object.keys(va).forEach(function (ya) { wa += A.geometria(va[ya].p1, va[ya].p2).comprimento; });
var xa = [];
I.forEach(function (ya) {
ya.split("⚠").slice(1).forEach(function (Aa) { var Ba = Aa.split(" — ligado em")[0].replace(/\s*\.\s*Clique o início.*$/, "").replace(/\s+$/, "").replace(/^\s+/, ""); if (Ba && xa.indexOf(Ba) < 0) xa.push(Ba); });
var za = /\(não deu para renivelar o traço: ([^)]*)\)/.exec(ya); if (za && xa.indexOf("não deu para renivelar o traço: " + za[1]) < 0) xa.push("não deu para renivelar o traço: " + za[1]);
});
return { ok: true, ops: ua, comprimento: wa, avisos: xa };
},
_opcaoLinhaRef: function (t, u, v, w, x, y, z) {
var A = a.HidLinhaRef, B = this.cfg; if (!A || !B || !v || !w) return null;
var C = t.edit, D = C && C.estado; if (!D || !D.instalacoes || !D.instalacoes.referencias || !D.instalacoes.referencias.length) return null;
var E = A.refsDoPavimento(D, z); if (!E.length) return null;
var F = A.escolher(E, { x: x.x, z: x.z }, { x: y.x, z: y.z }, { ultima: this._refUltima }); if (!F) return null;
var G = (C.ops || []).slice(0, (C.ops || []).length - u.nIni);
var H = this._ensaiarTraco(t, G, z, v, F.verts, w);
if (!H.ok) { try { t.hint("Pela linha de referência: não deu (" + H.erro + "). Seguem as outras rotas."); } catch (J) {} return null; }
var I = F.verts.length;
return { nome: "Pela linha de referência (" + I + (I === 1 ? " vértice" : " vértices") + ")", ops: H.ops, comprimento: H.comprimento, avisos: H.avisos, refLinha: F.ref.id, vertices: I };
},
_trecho: function (t) { var u = c(), v = u && u.editarEstado ? u.editarEstado() : null; return v && v.estado && v.estado.instalacoes ? v.estado.instalacoes.trechos.filter(function (w) { return w.id === t; })[0] : null; },
tentarLigacao: function (t, u, v, w) {
if (this._ensaio) return false;
var x = this._opcoesLigacao(t, u, v, w); if (!x) return false;
if (!x.ok) { t.hint(x.erro); this._inicio = null; return false; }
this._ligacao = { opcoes: x.opcoes, i: 0, nIni: u.nIni, idsProv: u.idsProv || [], provs: u.provs || [], ctx: t, foto: this._modeloFoto(t.edit) };
this._previaLigacao();
return true;
},
_opcoesLigacao: function (t, u, v, w, x) {
x = x || {};
var y = a.HidLigar, z = this.cfg, A = b(), B = c(); if (!y || !B || !B.editarPreviaInst || !B.editarLote) return null;
var C = this.pontoLigacao(u.alvo, z), D = this.pontoLigacao(v, z); if (!C || !D) return null;
var E = u.alvo, F = v;
if ((C.tipo === "vertical" || C.tipo === "meio") && (D.tipo === "conector" || D.tipo === "peca" || D.tipo === "ponta")) { var G = C; C = D; D = G; var H = E; E = F; F = H; }
if (n(z) && C.tipo === "peca" && D.tipo === "conector") { var I = C; C = D; D = I; var J = E; E = F; F = J; }
if (n(z)) {
var K = t.edit && t.edit.estado;
if (K && C.tipo === "ponta" && (D.tipo === "peca" || D.tipo === "conector") && this._pontaDeCima(K, C)) { var L = C; C = D; D = L; var M = E; E = F; F = M; }
else if (K && D.tipo === "ponta" && C.tipo === "peca" && this._pontaDeBaixo(K, D)) { var N = C; C = D; D = N; var O = E; E = F; F = O; }
}
var P = t.edit.estado;
if (u.tOrig && u.idsDiv && P && P.instalacoes) {
var Q = {}; Object.keys(P).forEach(function (ja) { Q[ja] = P[ja]; });
var R = {}; Object.keys(P.instalacoes).forEach(function (ja) { R[ja] = P.instalacoes[ja]; });
R.trechos = (P.instalacoes.trechos || []).filter(function (ja) { return u.idsDiv.indexOf(ja.id) < 0; }).concat([u.tOrig]);
Q.instalacoes = R; P = Q;
if (C.trecho && u.idsDiv.indexOf(C.trecho) >= 0) C.trecho = u.tOrig.id;
if (D.trecho && u.idsDiv.indexOf(D.trecho) >= 0) D.trecho = u.tOrig.id;
}
var S = null;
try { S = this._opcaoLinhaRef(t, u, E, F, C, D, w); } catch (ja) { S = null; }
var T = null;
if (/^agua_/.test(String(z.sistema)) && a.HidMao) {
var U = z.dn, V = C.tipo === "conector" ? C : (D.tipo === "conector" ? D : null);
var W = V ? a.HidMao.dnDoPonto(P, { tipo: "aparelho", famInst: V.famInst, dn: V.dn }, z.sistema) : null, X = A.MATERIAIS[z.material];
if (W && X && (X.dns || []).indexOf(W) >= 0) U = W;
var Y = this, Z = JSON.parse(JSON.stringify(z)); Z.dn = U;
try {
T = a.HidMao.ligarParede(P, t.famAval, C, D, { sistema: z.sistema, material: z.material, dn: U, prefixo: "lm" + (Date.now() % 100000) + "-",
opTrecho: function (ja, ka) { var la = Y.cfg; Y.cfg = Z; var ma = Y._opTrecho(ja, ka, []); Y.cfg = la; return ma; } });
} catch (ja) { T = { ok: false, erro: ja.message }; }
}
var _ = { ponta: 1, meio: 1, vertical: 1 };
if (x.soPrimeira && !S && a.HidMao && a.HidMao.ligarTubos && /^agua_/.test(String(z.sistema)) && _[C.tipo] && _[D.tipo] && String(C.trecho) !== String(D.trecho)) {
var $ = this, aa = null;
try { aa = a.HidMao.ligarTubos(P, t.famAval, C, D, { sistema: z.sistema, material: z.material, dn: z.dn, prefixo: "lt" + (Date.now() % 100000) + "-", opTrecho: function (ja, ka) { return $._opTrecho(ja, ka, []); } }); } catch (ja) { aa = { ok: false, erro: ja.message }; }
if (!aa.ok) return { ok: false, erro: aa.erro };
if (y.medirOpcoes) y.medirOpcoes(P, [aa], []);
return { ok: true, opcoes: [aa] };
}
if (C.tipo === "vertical" && !(T && T.ok) && !S) return null;
var ba = { ponta: 1, meio: 1, vertical: 1 };
if (/^agua_/.test(String(z.sistema)) && ba[C.tipo] && ba[D.tipo] && !S) return null;
var ca = (t.edit.ops || []).slice(0, (t.edit.ops || []).length - u.nIni);
var da = null;
if (x.soPrimeira && (S || (T && T.ok))) da = { ok: false, erro: "" };
else try { da = y.ligar(P, t.famAval, C, D, { piso: w, material: z.material , opsModelo: ca.filter(function (ja) { return A.ehOp ? A.ehOp(ja.op) : (ja.op === "trecho" || ja.op === "peca"); }), seq: String(Date.now() % 100000) + "-" }); } catch (ja) { da = { ok: false, erro: ja.message }; }
if (T && T.ok) {
var ea = { nome: T.nome, ops: T.ops, comprimento: T.comprimento, avisos: T.avisos || [] };
da = da && da.ok ? (function () { da.opcoes = [ea].concat(da.opcoes); da.ladosSaida = null; da.entradasB = null; return da; })() : { ok: true, opcoes: [ea] };
}
if (S) da = da && da.ok ? (function () { da.opcoes = [S].concat(da.opcoes); da.ladosSaida = null; da.entradasB = null; return da; })() : { ok: true, opcoes: [S] };
if (!da || !da.ok) return { ok: false, erro: "Ligar A → B: " + (da ? da.erro : "sem rota") + (T && T.erro ? " (pela parede: " + T.erro + ")" : "") + ". Seguindo ponto a ponto." };
var fa = da.opcoes.slice(), ga = this;
function ha(ja, ka) {
var la = { piso: w, material: z.material, opsModelo: ca.filter(function (oa) { return A.ehOp ? A.ehOp(oa.op) : (oa.op === "trecho" || oa.op === "peca"); }), seq: String(Date.now() % 100000) + "-" };
Object.keys(ja).forEach(function (oa) { la[oa] = ja[oa]; });
var ma = null; try { ma = y.ligar(P, t.famAval, C, D, la); } catch (oa) { ma = null; }
if (ma && ma.ok && ma.opcoes[0]) { var na = ma.opcoes[0]; na.nome = ka + " — " + na.nome; fa.push(na); }
}
var ia = []; (function ja(ka) { (ka || []).forEach(function (la) { if (la && la.op === "lote") ja(la.ops); else if (la && la.op === "trecho" && la.id != null) ia.push(la.id); }); })(u.provs || []);
if (y.medirOpcoes) y.medirOpcoes(P, fa, ia);
if (x.soPrimeira) return { ok: true, opcoes: fa.slice(0, 1) };
if (da.ladosSaida && da.saidaRot != null) {
if (fa[0]) fa[0].nome = "saída a " + Math.round(da.saidaRot * 180 / Math.PI) + "° — " + fa[0].nome;
da.ladosSaida.filter(function (ja) { return Math.abs(ja - da.saidaRot) > 0.01 && Math.abs(Math.abs(ja - da.saidaRot) - 2 * Math.PI) > 0.01; }).slice(0, 7).forEach(function (ja) { ha({ saidaRot: ja }, "saída a " + Math.round(ja * 180 / Math.PI) + "°"); });
}
if (da.entradasB && da.entradasB.length > 1) {
da.entradasB.slice(1, 7).forEach(function (ja) { ha({ entradaId: ja }, "entrada " + String(ja).replace("entrada", "")); });
}
void ga;
return { ok: true, opcoes: fa };
},
_previaLigacao: function () {
var t = this._ligacao, u = c(); if (!t || !u) return;
var v = t.opcoes[t.i];
try { u.editarPreviaInst(v.ops); } catch (x) {}
try { this._setasPrevia(v.ops); } catch (x) {}
var w = "Ligar A → B: opção " + (t.i + 1) + " de " + t.opcoes.length + " — " + v.nome + (this._cantoMsg || "") + ", " + e(v.comprimento, 2) + " m" + this._txtProlong(v) + (v.avisos.length ? " (" + v.avisos.length + " aviso(s): " + v.avisos.join("; ") + ")" : "") +
". Clique, Espaço ou Enter confirma" + (t.opcoes.length > 1 ? "; Tab troca de opção" : "") + "; Esc cancela.";
if (v.refLinha != null) w = v.nome + ", " + e(v.comprimento, 2) + " m" + this._txtProlong(v) + (v.avisos.length ? " (" + v.avisos.length + " aviso(s): " + v.avisos.join("; ") + ")" : "") + " — Tab: outras rotas (" + (t.opcoes.length - 1) + "), Espaço ou Enter: confirma, Esc cancela.";
j(w); try { t.ctx.hint(w); } catch (x) {}
},
_txtProlong: function (t) { var u = t && t.comprimentoProlongamento; return u > 0.005 ? " de tubo novo + " + e(u, 2) + " m prolongando tubo existente" : ""; },
trocarLigacao: function () { var t = this._ligacao; if (!t) return false; t.i = (t.i + 1) % t.opcoes.length; this._previaLigacao(); return true; },
cancelarLigacao: function () { var t = c(); this._ligacao = null; if (this._elSetas) { this._elSetas.innerHTML = ""; this._elSetas.style.display = "none"; } try { if (t && t.editarPreviaInst) t.editarPreviaInst(null); } catch (u) {} return true; },
SUG_ESPERA: 90,
_sug: null, _sugCache: null, _sugTimer: 0,
sugestaoTempos: function () { var t = this._sugT || { mover: [], calc: [] }; return { mover: t.mover.slice(), calc: t.calc.slice() }; },
_sugMedir: function (t, u) { var v = this._sugT || (this._sugT = { mover: [], calc: [] }); v[t].push(u); if (v[t].length > 400) v[t].shift(); },
_sugAgora: function () { return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now(); },
_sugPartida: function (t) {
var u = t && t.edit, v = this.cfg, w = b(); if (!u || !u.p1 || !v || !w) return null;
var x = u.estado || {}, y = x.instalacoes || {};
if (this._inicio && this._inicio.alvo) {
var z = this._inicio.alvo;
if (z.tipo === "peca" && !z.peca) { var A = (y.pecas || []).filter(function (F) { return String(F.id) === String(z.id); })[0]; if (A) { z = JSON.parse(JSON.stringify(z)); z.peca = A.peca; } }
return { ini: this._inicio, A: z };
}
var B = u.p1, C = null, D = 0;
(y.trechos || []).forEach(function (F) { if (F.sistema !== v.sistema) return; ["p1", "p2"].forEach(function (G) { if (Math.abs(F[G].x - B.x) + Math.abs(F[G].z - B.z) + Math.abs(F[G].y - B.y) <= 3 * w.TOL + 1e-6) { D++; C = { t: F, k: G }; } }); });
if (D !== 1) return null;
var E = { tipo: "ponta", trecho: C.t.id, x: C.t[C.k].x, y: C.t[C.k].y, z: C.t[C.k].z, dn: C.t.dn };
return { ini: { alvo: E, nIni: 0, idsProv: [], provs: [] }, A: E };
},
sugestaoMover: function (t) {
var u = this._sugAgora(); try { return this._sugMover(t); } finally { this._sugMedir("mover", this._sugAgora() - u); }
},
_sugMover: function (t) {
this._sugCursor = t && isFinite(t.x) && isFinite(t.z) ? { x: t.x, z: t.z } : null;
var u = a.HidSugestao, v = this.cfg, w = this._ctx ? this._ctx() : null;
var x = v && (v.sistema === "esgoto" || (u && u.SIS_AGUA && u.SIS_AGUA[v.sistema] === 1));
if (!u || !v || v.ferramenta !== "tubo" || !x || this.sugestaoDesligada || this._ligacao || this._ensaio || !this._previaHidro() || !w || !w.edit || !w.edit.p1) { this.sugestaoLimpar(); return null; }
var y = this._sugPartida(w); if (!y) { this.sugestaoLimpar(); return null; }
var z = w.edit, A = this._sugVer(z);
if (!this._sugCache || this._sugCache.ver !== A) this._sugCache = { ver: A, rotas: {} };
var B = {}; ((this._traco && this._traco.ids) || []).forEach(function (L) { B[L] = 1; });
if (y.A.trecho != null) B[y.A.trecho] = 1;
((y.ini && y.ini.idsDiv) || []).forEach(function (L) { B[L] = 1; });
var C = t && isFinite(t.x) && isFinite(t.z) ? { x: t.x, z: t.z } : null;
var D = null;
if (v.sistema !== "esgoto") {
if (!this._sugCache.conectores) { var E = b(), F = []; try { F = E && E.conectoresDoEstado ? E.conectoresDoEstado(z.estado, w.famAval || w.avaliarFam) : []; } catch (L) { F = []; } this._sugCache.conectores = F || []; }
D = this._sugCache.conectores;
}
var G = u.candidatos(z.estado, y.A, { sistema: v.sistema, dn: v.dn, excluir: B, cursor: C, conectores: D, cache: this._sugCache });
var H = u.escolher(G, y.A, C); if (!H) { this.sugestaoLimpar(); return null; }
var I = u.chave(y.A, H.alvo), J = this._sug;
if (J && J.chave === I && J.ver === A) return J;
var K = this._sugCache.rotas[I];
if (K && this._modeloMudou(z, K.foto)) { K = null; this._sugCache = { ver: A, rotas: {} }; }
this._sug = { chave: I, ver: A, ini: y.ini, A: y.A, alvo: H.alvo, rot: H.rot, P: H.P, opcao: K ? K.opcao : null, segs: K ? K.segs : [], erro: K ? K.erro : null, foto: K ? K.foto : null, pendente: !K };
if (!K) this._sugAgendar(); else this._sugAvisar();
this._sugRedesenhar();
return this._sug;
},
_sugAgendar: function () {
var t = this; if (this._sugTimer) { try { clearTimeout(this._sugTimer); } catch (u) {} this._sugTimer = 0; }
if (this.SUG_SINCRONO || typeof setTimeout !== "function") { this.sugestaoCalcular(); return; }
this._sugTimer = setTimeout(function () { t._sugTimer = 0; t.sugestaoCalcular(); }, this.SUG_ESPERA);
},
sugestaoCalcular: function () {
var t = this._sug, u = a.HidSugestao, v = this._ctx ? this._ctx() : null; if (!t || !t.pendente || !u || !v || !v.edit) return t;
var w = this._sugAgora(), x = v.edit, y = this._baseTraco ? this._baseTraco.cota : (x.base || 0), z = null, A = this._modeloFoto(x);
var B = {}; Object.keys(v).forEach(function (D) { B[D] = v[D]; }); B.hint = function () {};
try { z = this._opcoesLigacao(B, t.ini, t.alvo, y, { soPrimeira: true }); } catch (D) { z = { ok: false, erro: D && D.message ? D.message : String(D) }; }
if (this._sug !== t) return this._sug;
var C = z && z.ok && z.opcoes && z.opcoes[0] ? { opcao: z.opcoes[0], segs: u.segmentos(z.opcoes[0].ops), erro: null, foto: A } : { opcao: null, segs: [], erro: z ? String(z.erro || "") : "não é caso de ligação automática", foto: A };
if (this._sugCache && this._sugCache.ver === t.ver) this._sugCache.rotas[t.chave] = C;
t.opcao = C.opcao; t.segs = C.segs; t.erro = C.erro; t.foto = C.foto; t.pendente = false;
this._sugMedir("calc", this._sugAgora() - w);
this._sugAvisar(); this._sugRedesenhar();
return t;
},
_sugAvisar: function () {
var t = this._sug; if (!t || t.pendente || this._sugAvisado === t.chave) return; this._sugAvisado = t.chave;
var u = (t.segs || []).some(function (w) { return w.sistema === "ventilacao"; });
var v = t.opcao ? "Sugestão até " + t.rot + ": " + t.opcao.nome + ", " + e(t.opcao.comprimento, 2) + " m" + this._txtProlong(t.opcao) + " (tracejado)" + (u ? " — com a VENTILAÇÃO da caixa sifonada" + (t.opcao.comprimentoVentilacao > 0 ? " (+ " + e(t.opcao.comprimentoVentilacao, 2) + " m)" : "") + " (subida tracejada em verde)" : "") +
". Espaço ou Enter aceita o caminho inteiro; clique para seguir à mão; leve o cursor a outro destino para trocar."
: "Sem caminho sugerido até " + t.rot + ": " + String(t.erro || "").replace(/^Ligar A → B: /, "").replace(/\. Seguindo ponto a ponto\.$/, "") + ". Siga à mão.";
j(v);
},
sugestaoSegs: function () { var t = this._sug; return t && !t.pendente && t.opcao ? t.segs : []; },
sugestao: function () { return this._sug; },
sugestaoLimpar: function () {
if (this._sugTimer) { try { clearTimeout(this._sugTimer); } catch (t) {} this._sugTimer = 0; }
if (!this._sug) return; this._sug = null; this._sugAvisado = null; this._sugRedesenhar();
},
_sugRedesenhar: function () {
var t = this.sugestaoSegs(), u = c();
try { if (u && u.sugestaoInst) u.sugestaoInst(t.length ? t : null); } catch (v) {}
try { if (a.BimPlantaModelar && a.BimPlantaModelar.redesenharSugestao) a.BimPlantaModelar.redesenharSugestao(); } catch (v) {}
},
_sugVer: function (t) { var u = (t && t.ops) || []; if (t && typeof t.rev === "number") return "r" + t.rev + "|" + u.length; return u.length + "|" + (u.length ? String(u[u.length - 1] && u[u.length - 1].id) : ""); },
sugestaoAceitar: function () {
var t = this._sug, u = a.HidSugestao, v = this._ctx ? this._ctx() : null;
this._sugMotivo = null;
if (!t || t.pendente || !t.opcao || !u || !v || !v.edit || !v.edit.p1) return false;
var w = this._sugPartida(v); if (!w || u.chave(w.A, t.alvo) !== t.chave) return false;
if (this._modeloMudou(v.edit, t.foto)) {
this._sugMotivo = "O modelo mudou depois que a sugestão foi calculada: ela não foi aplicada. Mova o cursor para recalcular a rota.";
this._sugCache = null;
this.sugestaoLimpar(); j(this._sugMotivo); try { v.hint(this._sugMotivo); } catch (y) {}
return false;
}
this._ligacao = { opcoes: [t.opcao], i: 0, nIni: (t.ini && t.ini.nIni) || 0, idsProv: (t.ini && t.ini.idsProv) || [], provs: (t.ini && t.ini.provs) || [], ctx: v, foto: t.foto };
this.sugestaoLimpar();
var x = this.confirmarLigacao();
if (!x) this._sugMotivo = this._ligMotivo || "O editor recusou a ligação.";
return x;
},
_tirarProvisorias: function (t, u) {
var v = u.nIni || 0, w = u.provs || [], x = (t && t.ops) || []; if (!v) return [];
if (w.length !== v || x.length < v) return null;
for (var y = 0; y < v; y++) { if (x[x.length - v + y] !== w[y]) return null; }
return x.splice(x.length - v, v);
},
_modeloFoto: function (t) { var u = (t && t.ops) || []; return { rev: t && typeof t.rev === "number" ? t.rev : null, ops: u.slice() }; },
_modeloMudou: function (t, u) {
if (!u || !u.ops) return true;
var v = (t && t.ops) || [], w = t && typeof t.rev === "number" ? t.rev : null;
if (w !== u.rev || v.length !== u.ops.length) return true;
for (var x = 0; x < v.length; x++) if (v[x] !== u.ops[x]) return true;
return false;
},
_validarLote: function (t, u) {
var v = a.BimEdit; if (!v || !v.sanear || !v.aplicar) return { ok: false, erro: "não foi possível conferir as operações (editor não carregado)" };
function w(H) { var I = []; (function J(K) { (K || []).forEach(function (L) { if (L && L.op === "lote") J(L.ops); else I.push(L); }); })(H); return I; }
var x = v.sanear([u])[0], y = w(u.ops).length, z = x ? w(x.ops).length : 0;
if (!x || z !== y) {
var A = x ? w(x.ops) : [], B = w(u.ops).filter(function (H) { return A.indexOf(H) < 0 && !A.some(function (I) { return I && H && I.id === H.id && I.op === H.op; }); })[0];
return { ok: false, erro: (y - z) + " de " + y + " operações inválidas" + (B ? " (a 1ª: " + B.op + " " + B.id + ")" : "") };
}
var C = (t.ops || []).slice(), D = v.aplicar(C).invalidas || 0;
if ((v.aplicar(C.concat([x])).invalidas || 0) === D) return { ok: true };
var E = C.slice(), F = D, G = null;
w(x.ops).some(function (H) { E.push(H); var I = v.aplicar(E).invalidas || 0; if (I > F) { G = H; return true; } F = I; return false; });
return { ok: false, erro: "uma operação do lote não se aplica ao modelo" + (G ? " (" + G.op + " " + G.id + ")" : "") };
},
_restaurarHistorico: function (t, u, v) {
var w = t.ops || [], x = w.length === u.length && w.every(function (y, z) { return y === u[z]; });
if (x) return;
if (Array.isArray(t.ops)) { t.ops.length = 0; Array.prototype.push.apply(t.ops, u); } else t.ops = u.slice();
if (typeof t.rev === "number") t.rev++;
try { if (v && v.editarReconstruir) v.editarReconstruir(); } catch (y) { try { if (a.console) console.error("Ligar A → B: a cena não foi refeita depois de restaurar o histórico", y); } catch (z) {} }
},
confirmarLigacao: function () {
var t = this._ligacao, u = c(); if (!t || !u) return false;
var v = t.opcoes[t.i], w = t.ctx, x = w.edit;
this.cancelarLigacao(); this._ligMotivo = null;
if (this._modeloMudou(x, t.foto)) {
var y = "Ligar A → B não aplicado: o modelo mudou depois que a prévia foi calculada — nada foi gravado. Refaça a ligação.";
this._ligMotivo = y; j(y); try { w.hint(y); } catch (H) {}
w.fim(); this._inicio = null; this._sobe = false; this._interligar = null; this._planoCota(); this.pintarProps();
return false;
}
var z = (x.ops || []).slice();
var A = this._tirarProvisorias(x, t);
if (!A) {
var B = "Ligar A → B não aplicado: o modelo mudou depois do 1º clique (outra edição entrou por cima) — nada foi apagado. Refaça o traço.";
this._ligMotivo = B; j(B); try { w.hint(B); } catch (H) {}
return false;
}
var C = { op: "lote", id: "hid-ligar-" + Date.now(), origem: "hidligar", ops: JSON.parse(JSON.stringify(v.ops)) };
var D = this._validarLote(x, C), E = false, F = null;
if (!D.ok) F = "Ligar A → B não aplicado: " + D.erro + " — nada foi gravado.";
else {
try { E = !!u.editarLote(C); if (!E) F = "O editor recusou a ligação — nada foi gravado."; }
catch (H) { E = false; F = "Ligar A → B falhou ao gravar (" + (H && H.message ? H.message : String(H)) + "): o modelo voltou a como estava — nada foi gravado."; }
}
if (!E) this._restaurarHistorico(x, z, u);
w.fim(); this._inicio = null; this._sobe = false; this._interligar = null; this._planoCota();
var G = E ? "Ligado: " + v.nome + " (" + e(v.comprimento, 2) + " m" + this._txtProlong(v) + ", " + v.ops.length + " operações — um Ctrl+Z desfaz)" + (v.avisos.length ? ". " + v.avisos.join("; ") : ".") : F;
if (!E) this._ligMotivo = F;
j(G); try { w.hint(G); } catch (H) {}
this.pintarProps();
return E;
},
_teclaLigacao: function (t) {
if (t.key === "Escape" && s._interligar && !(t.target && /^(INPUT|SELECT|TEXTAREA)$/.test(t.target.tagName || ""))) { s._interligar = null; try { j("Interligar cancelado."); } catch (y) {} }
if (t.key === "Escape" && t.target && /^(INPUT|SELECT|TEXTAREA)$/.test(t.target.tagName || "") && s.armada && s.armada()) { try { t.target.blur(); } catch (y) {} return; }
if (!s._ligacao && s._ref && s.cfg && s.cfg.ferramenta === "linha-ref" && !(t.target && /^(INPUT|SELECT|TEXTAREA)$/.test(t.target.tagName || ""))) {
if (t.key === "Enter") { t.preventDefault(); t.stopPropagation(); s.fecharLinhaRef(); return; }
if (t.key === "Escape") { t.preventDefault(); t.stopPropagation(); s.cancelarLinhaRef(); return; }
}
var u = a.HidSugestao;
var v = (t.key === " " || t.code === "Space") && !t.ctrlKey && !t.altKey && !t.metaKey && !t.shiftKey;
var w = s._transp, x = s._sugCursor;
if (v && w && !s._ligacao && !(s._sug && x && Math.abs(x.x - w.fim.x) + Math.abs(x.z - w.fim.z) > 0.30) && u && u.enterLivre && u.enterLivre(t, typeof document !== "undefined" ? document : (a.document || null), true)) {
if (t.repeat || s.girarTransposicao(w)) { t.preventDefault(); if (t.stopImmediatePropagation) t.stopImmediatePropagation(); else t.stopPropagation(); return; }
s._transp = null;
}
if (t.key === "Escape") s._transp = null;
if (v && (s._sug || s._ligacao)) {
if (!u || !u.enterLivre || !u.enterLivre(t, typeof document !== "undefined" ? document : (a.document || null), true)) return;
t.preventDefault(); if (t.stopImmediatePropagation) t.stopImmediatePropagation(); else t.stopPropagation();
if (t.repeat) return;
if (s._ligacao) { s.confirmarLigacao(); return; }
if (s._sug.pendente) { if (s._sugTimer) { try { clearTimeout(s._sugTimer); } catch (y) {} s._sugTimer = 0; } s.sugestaoCalcular(); }
if (!s.sugestaoAceitar() && !s._sugMotivo && s._sug) { s._sugAvisado = null; s._sugAvisar(); }
return;
}
if (!s._ligacao && t.key === "Enter" && s._sug && s._sug.opcao && !t.ctrlKey && !t.altKey && u && u.enterLivre && u.enterLivre(t, typeof document !== "undefined" ? document : (a.document || null))) {
if (s.sugestaoAceitar() || s._sugMotivo) { t.preventDefault(); t.stopPropagation(); return; }
}
if (!s._ligacao) { if (t.key === "Tab" && s.trocarPlanoCorte && s.trocarPlanoCorte()) { t.preventDefault(); t.stopPropagation(); } return; }
if (t.key === "Tab") { t.preventDefault(); t.stopPropagation(); s.trocarLigacao(); }
else if (t.key === "Enter") { t.preventDefault(); t.stopPropagation(); s.confirmarLigacao(); }
else if (t.key === "Escape") s.cancelarLigacao();
},
EMBUTIR: 0.05,
inclinacaoDn: function (t, u) {
var v = b(), w = v.inclinacaoMinima(t, u), x = a.HidNormas;
if (t === "esgoto" && x && x.tabela) {
try {
var y = x.tabela("es.declividade_minima"), z = y && y.linhas ? y.linhas.filter(function (A) { return A.dn_max === "*" || Number(A.dn_max) >= u; })
.sort(function (A, B) { return (A.dn_max === "*" ? Infinity : Number(A.dn_max)) - (B.dn_max === "*" ? Infinity : Number(B.dn_max)); })[0] : null;
if (z && isFinite(Number(z.declividade_pct))) w = Math.max(w, Number(z.declividade_pct));
} catch (A) {}
}
return w;
},
previaPonto: function (t, u, v) { var w = this.cfg; if (!w || !this._previaHidro() || w.ferramenta === "peca" || this.livre(v)) return null; return this.travar(t, u, w.angulo === "orto"); },
_pontaDeCima: function (t, u) {
var v = ((t.instalacoes || {}).trechos || []).filter(function (x) { return x.id === u.trecho; })[0]; if (!v) return false;
var w = Math.abs(v.p1.x - u.x) < 1e-6 && Math.abs(v.p1.z - u.z) < 1e-6 && Math.abs(v.p1.y - u.y) < 1e-6 ? v.p2 : v.p1;
return w.y < u.y - 1e-6;
},
_pontaDeBaixo: function (t, u) {
var v = ((t.instalacoes || {}).trechos || []).filter(function (x) { return x.id === u.trecho; })[0]; if (!v) return false;
var w = Math.abs(v.p1.x - u.x) < 1e-6 && Math.abs(v.p1.z - u.z) < 1e-6 && Math.abs(v.p1.y - u.y) < 1e-6 ? v.p2 : v.p1;
return w.y > u.y + 1e-6;
},
livre: function (t) { var u = this.cfg; return !!((u && u.angulo === "livre") || (t && t.altKey)); },
tolGuia: function (t, u) {
var v = a.BimInstCon, w = v && v._projetor ? v._projetor() : null; if (!w || !t) return 0;
var x = { x: t.x, y: isFinite(u) ? u : 0, z: t.z }, y = w(x); if (!y) return 0;
var z = 0; [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (A) { var B = w({ x: x.x + A[0], y: x.y + A[1], z: x.z + A[2] }); if (B) z = Math.max(z, Math.sqrt(Math.pow(B.x - y.x, 2) + Math.pow(B.y - y.y, 2))); });
return z > 1 ? Math.min(0.6, 10 / z) : 0;
},
_refsGuias: function (t) {
var u = a.HidGuias, v = b(); if (!u || !t || !t.edit) return null;
var w = t.edit.estado || { instalacoes: {}, familias: [] }, x = 0; try { x = c().editarOps().length; } catch (B) {}
var y = this._refs; if (y && y.n === x && y.est === w) return y.r;
var z = []; try { z = v.conectoresDoEstado(w, t.famAval); } catch (B) { z = []; }
var A = u.referencias(w, { conectores: z });
this._refs = { n: x, est: w, r: A }; return A;
},
_guiaViva: function () { var t = this; return function () { var u = t.cfg, v = t._ctx(); return !!(u && u.ferramenta === "tubo" && v && v.edit && v.edit.sub === "inst"); }; },
alinharPonto: function (t, u, v, w) {
var x = a.HidGuias, y = this.cfg; if (!x || !y || y.ferramenta !== "tubo" || !u) return null;
var z = null;
if (!x.suspenso(v) && this._previaHidro()) {
var A = this._ctx(), B = this._refsGuias(A), C = t && isFinite(t.y) ? t.y : (isFinite(u.y) ? u.y : 0), D = null, E = null;
if (t) {
var F = u.x - t.x, G = u.z - t.z, H = Math.sqrt(F * F + G * G), I = Math.atan2(G, F) * 180 / Math.PI;
if (H > 0.02 && Math.abs(I - Math.round(I / 15) * 15) < 0.05) { D = t; E = { x: F / H, z: G / H }; }
}
z = B ? x.encaixar({ x: u.x, z: u.z }, B, { tol: this.tolGuia(u, C), de: D, dir: E }) : null;
if (w && w.desenhar) { if (z) x.desenhar(z.guias, C, this._guiaViva()); else x.limpar(); }
} else if (w && w.desenhar) x.limpar();
return z;
},
alinharCorte: function (t, u, v, w) {
var x = a.HidGuias, y = this.cfg; if (!x || !y || y.ferramenta !== "tubo" || !t || !u || !u.p) return u;
var z = null, A = u;
if (!x.suspenso(v) && !(v && v._trava) && this._previaHidro()) {
var B = this._ctx(), C = this._refsGuias(B), D = this.tolGuia(u.p, u.p.y);
if (C && D > 0 && u.tipo === "vertical") {
var E = x.cota(u.p.y, C, D);
if (E && Math.abs(E.y - t.y) > 0.02) { A = { tipo: u.tipo, p: { x: u.p.x, y: E.y, z: u.p.z } }; z = [{ a: E.anc, b: { x: u.p.x, y: E.y, z: u.p.z }, tipo: "cota", rotulo: E.rotulo }]; }
} else if (C && D > 0 && u.tipo === "horizontal") {
var F = u.p.x - t.x, G = u.p.z - t.z, H = Math.sqrt(F * F + G * G);
var I = H > 0.02 ? x.encaixar(u.p, C, { tol: D, de: t, dir: { x: F / H, z: G / H } }) : null;
if (I) { A = { tipo: u.tipo, p: { x: I.p.x, y: u.p.y, z: I.p.z } }; z = I.guias; }
}
}
if (w && w.desenhar) { if (z) x.desenhar(z, A.p.y, this._guiaViva()); else x.limpar(); }
return A;
},
travar: function (t, u, v) {
var w = u.x - t.x, x = u.z - t.z, y = Math.sqrt(w * w + x * x); if (!(y > 1e-9)) return { x: u.x, z: u.z };
var z = Math.PI / (v ? 2 : 4), A = Math.round(Math.atan2(x, w) / z) * z, B = Math.cos(A), C = Math.sin(A), D = Math.max(0, w * B + x * C);
return { x: h(t.x + B * D), z: h(t.z + C * D) };
},
chegada: function (t) {
var u = this.cfg, v = Math.max(this.EMBUTIR, (u && u.dn ? u.dn : 0) / 2000 + 0.01);
if (t.tipo === "aparelho" && t.parede) { v += Math.max(0, f(t.parede.d, 0)); return { x: h(t.x + t.parede.x * v), z: h(t.z + t.parede.z * v) }; }
return { x: t.x, z: t.z };
},
_fugirSobreposicao: function (t, u, v, w, x) {
var y = b(), z = (y && y.TOL) || 0.02;
var A = (((t || {}).instalacoes || {}).trechos || []).filter(function (D) { return D.sistema === x; }).map(function (D) {
var E = Math.abs(D.p1.x - u.x) + Math.abs(D.p1.z - u.z) <= z && Math.abs(D.p1.y - u.y) <= z, F = Math.abs(D.p2.x - u.x) + Math.abs(D.p2.z - u.z) <= z && Math.abs(D.p2.y - u.y) <= z;
if (!E && !F) return null;
var G = E ? D.p2 : D.p1, H = G.x - u.x, I = G.z - u.z, J = Math.sqrt(H * H + I * I);
return J > 1e-6 && Math.abs(G.y - u.y) < J ? { x: H / J, z: I / J } : null;
}).filter(Boolean);
function B(D) { var E = D.x - u.x, F = D.z - u.z, G = Math.sqrt(E * E + F * F); if (!(G > 0.005)) return true; return A.some(function (H) { return (E * H.x + F * H.z) / G > 0.999; }); }
if (!A.length || !B(v)) return null;
var C = [{ x: h(u.x), z: h(w.z) }, { x: h(w.x), z: h(u.z) }].filter(function (D) { return !B(D); });
if (!C.length) return false;
C.sort(function (D, E) { return (Math.abs(E.x - u.x) + Math.abs(E.z - u.z)) - (Math.abs(D.x - u.x) + Math.abs(D.z - u.z)); });
return C[0];
},
caminhoPlanta: function (t, u, v, w) {
w = w || {};
if (!v) return [w.livre ? { x: h(u.x), z: h(u.z) } : this.travar(t, u, w.so90)];
var x = this.chegada(v);
if (w.livre) return [x];
if (v.tipo === "meio" && w.gravidade && w.estado) { var y = this.juncao45(w.estado, v, t); if (y) x = y; }
var z = { x: 1, z: 0 }, A = { x: 0, z: 1 };
if (v.tipo === "aparelho" && v.parede) { A = { x: v.parede.x, z: v.parede.z }; z = { x: -A.z, z: A.x }; }
var B = x.x - t.x, C = x.z - t.z, D = B * z.x + C * z.z, E = B * A.x + C * A.z, F = 0.005, G = Math.abs(D), H = Math.abs(E);
if (G < F || H < F || Math.abs(G - H) < F) return [x];
var I = D > 0 ? 1 : -1, J = E > 0 ? 1 : -1, K;
if (w.gravidade && !w.so90) {
if (G > H) { K = G - H; return [{ x: h(t.x + z.x * I * K), z: h(t.z + z.z * I * K) }, x]; }
K = H - G; return [{ x: h(t.x + A.x * J * K), z: h(t.z + A.z * J * K) }, x];
}
if (v.tipo === "aparelho" && v.parede) return [{ x: h(t.x + A.x * E), z: h(t.z + A.z * E) }, x];
if (G >= H) return [{ x: h(t.x + z.x * D), z: h(t.z + z.z * D) }, x];
return [{ x: h(t.x + A.x * E), z: h(t.z + A.z * E) }, x];
},
juncao45: function (t, u, v) {
var w = ((t.instalacoes || {}).trechos || []).filter(function (H) { return H.id === u.trecho; })[0]; if (!w) return null;
var x = w.p1.y >= w.p2.y ? w.p1 : w.p2, y = x === w.p1 ? w.p2 : w.p1, z = y.x - x.x, A = y.z - x.z, B = Math.sqrt(z * z + A * A); if (!(B > 1e-6)) return null;
var C = z / B, D = A / B, E = (v.x - x.x) * C + (v.z - x.z) * D, F = Math.abs(-(v.x - x.x) * D + (v.z - x.z) * C), G = E + F;
if (!(F > 0.005) || G < 0.05 || G > B - 0.05) return null;
return { x: h(x.x + C * G), z: h(x.z + D * G) };
},
pernaAparelho: function (t, u, v) {
var w = b(), x = this.cfg, y = w.SISTEMAS[x.sistema], z = [], A = this.chegada(t);
if (t.parede) {
var B = Math.sqrt((A.x - t.x) * (A.x - t.x) + (A.z - t.z) * (A.z - t.z));
var C = y.gravidade ? Math.floor((t.y - f(x.inclinacao, 0) / 100 * B) * 1e6 - 1e-6) / 1e6 : t.y;
if (Math.abs(C - u) <= w.TOL) {
if (v) z.push({ x: A.x, y: i(t.y), z: A.z });
else z.push({ x: h(t.x), y: i(u), z: h(t.z) });
return z;
}
if (v) { z.push({ x: A.x, y: C, z: A.z }); z.push({ x: A.x, y: i(u), z: A.z }); }
else { z.push({ x: A.x, y: C, z: A.z }); z.push({ x: h(t.x), y: h(t.y), z: h(t.z) }); }
return z;
}
if (v) return Math.abs(t.y - u) > w.TOL ? [{ x: h(t.x), y: i(u), z: h(t.z) }] : [];
return Math.abs(t.y - u) > w.TOL ? [{ x: h(t.x), y: h(t.y), z: h(t.z) }] : [];
},
_rotAlvo: function (t) {
if (t.tipo === "vertical") return "tubo vertical " + t.trecho + " (na cota de trabalho)";
if (t.tipo === "aparelho") return "\"" + t.nome + "\"";
if (t.tipo === "peca") return ((b().PECAS[t.peca] || {}).nome || "peça").toLowerCase() + (t.boca ? " (boca " + t.boca + (t.dn ? " DN " + t.dn : "") + ")" : "");
if (t.tipo === "meio") return "meio do trecho " + t.trecho + " (tê)";
if (t.tipo === "tomada") return t.modo === "topo" ? "topo do tubo de queda " + t.trecho + " (ventilação primária)" : "esgoto " + t.trecho + " (tomada da ventilação: a junção nasce nele)";
return "ponta do trecho " + t.trecho;
},
_opTrecho: function (t, u, v) {
var w = this.cfg, x = { op: "trecho", id: this._proxId("t", v), sistema: w.sistema, material: w.material, p1: { x: h(t.x), y: i(t.y), z: h(t.z) }, p2: { x: h(u.x), y: i(u.y), z: h(u.z) } };
if (w.material === "duto_chapa") { x.larg = w.larg; x.alt = w.alt; x.bitola = w.bitola; x.iso = w.iso; }
else if (b().MATERIAIS[w.material] && b().MATERIAIS[w.material].secao === "retangular") { x.larg = w.larg; x.alt = w.alt; }
else x.dn = w.dn;
if (w.material === "ppr") x.pn = w.pn;
if (w.material === "cobre") { x.classe = w.classe; x.iso = w.iso; }
if (w.aplicacao) x.aplicacao = w.aplicacao;
var y = this._tomadaVent;
var z = y && y.idMarcado != null && (v || []).some(function (A) { return A && A.id === y.idMarcado; });
if (y && !z && w.sistema === "ventilacao" && Math.sqrt((t.x - y.x) * (t.x - y.x) + (t.y - y.y) * (t.y - y.y) + (t.z - y.z) * (t.z - y.z)) <= b().TOL + 1e-6) {
x.continua = "p1"; if (y.trecho != null) x.tomada = String(y.trecho); y.idMarcado = x.id;
}
return x;
},
_cfgTubo: function (t, u) { return [t.sistema, t.material, t.dn, t.classe, t.pn, t.iso, u && u.gravidade ? t.inclinacao : ""].join("|"); },
vertical: function (t) {
var u = this._ctx(), v = this.cfg, w = b(); if (!u || !v || !w) return false;
var x = u.edit; t = f(t, 0);
if (!x.p1) { u.hint("Clique primeiro o ponto de onde o trecho vertical sai."); return false; }
if (!(Math.abs(t) > 0.01)) { u.hint("Informe quanto subir (+) ou descer (−), em metros."); return false; }
var y = { x: x.p1.x, y: x.p1.y, z: x.p1.z }, z = { x: y.x, y: h(y.y + t), z: y.z };
var A = this._opTrecho(y, z, x.ops), B = this._contDe, C = B && x.estado ? ((x.estado.instalacoes || {}).trechos || []).filter(function (H) { return String(H.id) === String(B.id); })[0] : null, D = null;
if (C && C.sistema === A.sistema && B.cfg === this._cfgTubo(v, w.SISTEMAS[v.sistema]) && a.HidCanto && a.HidEditar) {
var E = B.naP1 ? C.p1 : C.p2, F = B.naP1 ? C.p2 : C.p1, G = Math.abs(E.x - y.x) + Math.abs(E.y - y.y) + Math.abs(E.z - y.z) <= 3 * w.TOL + 1e-6 ? a.HidCanto.noEixo(F, E, z) : null;
if (G && !G.encurta) D = a.HidEditar._int.opCompleta(C, B.naP1 ? G.P : C.p1, B.naP1 ? C.p2 : G.P);
}
if (D) A = D;
u.op(A);
this._contDe = D ? B : { id: A.id, longe: y, perto: z, naP1: false, i: null, cfg: this._cfgTubo(v, w.SISTEMAS[v.sistema]) };
if (this._traco) this._traco.ids.push(A.id);
u.inicio(z);
u.hint("Trecho vertical de " + e(Math.abs(t), 2) + " m (" + (t > 0 ? "subindo" : "descendo") + "). Continua do topo — clique o próximo ponto, ou Esc.");
u.marcar(); this.pintarProps();
return true;
},
esquemaFerramenta: function () {
var t = this.cfg, u = b(); if (!t || !u) return null;
if (t.ferramenta === "acessorio") return this.esquemaAcessorio();
if (t.ferramenta === "conexao-manual") return this.esquemaConexaoManual();
if (t.ferramenta === "linha-ref") return this.esquemaLinhaRef();
var v = this, w = u.SISTEMAS[t.sistema], x = u.MATERIAIS[t.material];
var y = t.ferramenta === "eletroduto" ? ["eletrica", "ar", "bandeja"] : (t.ferramenta === "eletrocalha" ? ["bandeja"] : (t.ferramenta === "peca" ? null : ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"]));
var z = function (O, P, Q, R) { return { id: O, rotulo: P, leitura: true, valor: Q, motivo: R }; };
var A = [];
if (t.ferramenta === "peca") {
var B = u.PECAS[t.peca];
var C = Object.keys(u.PECAS).filter(function (O) { return (u.PECAS[O].sistemas[0] === "eletrica") === (t.sistema === "eletrica"); });
var D = [
{ id: "i:peca", rotulo: "Peça", tipo: "lista", valor: t.peca, opcoes: C.map(function (O) { return { id: O, rotulo: u.PECAS[O].nome }; }) },
{ id: "i:sistema", rotulo: "Sistema", tipo: "lista", valor: B.sistemas.indexOf(t.sistema) >= 0 ? t.sistema : B.sistemas[0], opcoes: B.sistemas.map(function (O) { return { id: O, rotulo: u.SISTEMAS[O].nome }; }) }
];
if (B.dns.length > 1) D.push({ id: "i:pecaDn", rotulo: "Tamanho (mm)", tipo: "lista", valor: t.pecaDn || B.dn, opcoes: B.dns.map(function (O) { return { id: O, rotulo: O.replace(/x/g, " × ") }; }) });
if (B.materiais) D.push({ id: "i:pecaMat", rotulo: "Material", tipo: "lista", valor: t.pecaMat, opcoes: B.materiais.map(function (O) { return { id: O, rotulo: O === "pvc" ? "PVC" : "Metálica" }; }) });
if (B.sistemas[0] === "eletrica" && t.peca !== "caixa_octogonal") D.push({ id: "i:alturaPiso", rotulo: "Altura do piso", unidade: "m", tipo: "numero", passo: "0.05", valor: t.alturaPiso },
z("i:faixa", "Faixa SINAPI", { baixa: "baixa (0,30 m)", media: "média (1,30 m)", alta: "alta (2,00 m)" }[u.alturaCaixa(t.alturaPiso)], "A SINAPI separa a caixa de parede em baixa, média e alta; vale a mais próxima da altura."));
if (t.peca === "caixa_octogonal") D.push({ id: "i:cota", rotulo: "Cota (laje)", unidade: "m", tipo: "numero", passo: "0.05", valor: t.cota });
A.push({ nome: "Peça", params: D });
if (t.sistema !== "eletrica") A.push({ nome: "Louças e caixa d'água (biblioteca RA, com ponto de ligação)", params: [
{ id: "i:fam-bacia", rotulo: "Bacia sanitária", tipo: "botao", rotuloBotao: "Colocar", fn: function () { v.colocarFamilia("hid-bacia-caixa-acoplada", "t-celite-56355-56570-793"); } },
{ id: "i:fam-lav", rotulo: "Lavatório", tipo: "botao", rotuloBotao: "Colocar", fn: function () { v.colocarFamilia("hid-lavatorio-suspenso", "t-celite-20001-20202-812"); } },
{ id: "i:fam-ch", rotulo: "Chuveiro", tipo: "botao", rotuloBotao: "Colocar", fn: function () { v.colocarFamilia("hid-chuveiro", "t-docol-00118406-1543"); } },
{ id: "i:fam-cx", rotulo: "Caixa d'água", tipo: "botao", rotuloBotao: "Colocar", fn: function () { v.colocarFamilia("hid-caixa-dagua", "t-fortlev-0-201-000-7-1714"); } }] });
if (t.sistema === "eletrica") A.push({ nome: "Traçar", params: [{ id: "i:ir-elet", rotulo: "Eletroduto", tipo: "botao", rotuloBotao: "Traçar eletroduto", fn: function () { v.armar("eletroduto"); } }] });
} else {
var E = t.ferramenta === "tubo" ? this.escolhasTubo() : null;
var F = [
{ id: "i:sistema", rotulo: "Sistema", tipo: "lista", valor: E ? E.sistema.valor : t.sistema, opcoes: E ? E.sistema.opcoes : y.map(function (O) { return { id: O, rotulo: u.SISTEMAS[O].nome }; }) },
{ id: "i:material", rotulo: "Material", tipo: "lista", valor: t.material, opcoes: w.materiais.map(function (O) { return { id: O, rotulo: u.MATERIAIS[O].nome }; }) }
];
if (x.secao === "retangular" && x.larguras) {
F.push({ id: "i:larg", rotulo: "Largura", unidade: "m", tipo: "lista", valor: String(t.larg), opcoes: x.larguras.map(function (O) { return { id: String(O / 1000), rotulo: O + " mm" }; }) },
{ id: "i:alt", rotulo: "Altura", unidade: "m", tipo: "lista", valor: String(t.alt), opcoes: x.alturas.map(function (O) { return { id: String(O / 1000), rotulo: O + " mm" }; }) });
} else if (x.secao === "retangular") {
F.push({ id: "i:larg", rotulo: "Largura", unidade: "m", tipo: "numero", passo: "0.05", valor: t.larg }, { id: "i:alt", rotulo: "Altura", unidade: "m", tipo: "numero", passo: "0.05", valor: t.alt },
{ id: "i:bitola", rotulo: "Chapa (bitola)", tipo: "lista", valor: t.bitola, opcoes: x.bitolas.map(function (O) { return { id: O, rotulo: "#" + O }; }) },
{ id: "i:iso", rotulo: "Isolamento", tipo: "lista", valor: t.iso, opcoes: [{ id: "sem", rotulo: "Sem" }, { id: "colada", rotulo: "Manta colada" }] });
} else F.push({ id: "i:dn", rotulo: "Diâmetro (DN)", unidade: "mm", tipo: "lista", valor: E ? E.dn.valor : String(t.dn), opcoes: E ? E.dn.opcoes : x.dns.map(function (O) { return { id: String(O), rotulo: "DN " + O }; }) });
if (x.pns) F.push({ id: "i:pn", rotulo: "Classe de pressão", tipo: "lista", valor: t.pn, opcoes: x.pns.map(function (O) { return { id: O, rotulo: "PN " + O }; }) });
if (x.classes) F.push({ id: "i:classe", rotulo: "Classe", tipo: "lista", valor: t.classe, opcoes: x.classes.map(function (O) { return { id: O, rotulo: "Classe " + O }; }) },
{ id: "i:iso", rotulo: "Isolamento", tipo: "lista", valor: t.iso, opcoes: [{ id: "sem", rotulo: "Sem" }, { id: "com", rotulo: "Com" }] });
var G = u.APLICACOES[w.grupo] || {};
F.push({ id: "i:aplicacao", rotulo: "Aplicação", tipo: "lista", valor: t.aplicacao, opcoes: [{ id: "", rotulo: "Automática (vertical/horizontal)" }].concat(Object.keys(G).map(function (O) { return { id: O, rotulo: G[O] }; })) });
F.push(z("i:norma", "Norma do produto", x.norma));
if (t.ferramenta === "eletroduto" && t.sistema === "eletrica" && a.EleManual && this._previaHidro()) F.unshift({ id: "i:caminho", rotulo: "Caminho (entre caixas)", tipo: "lista", valor: this.caminhoElet(), opcoes: [{ id: "teto", rotulo: this._nomeCaminho("teto") }, { id: "parede", rotulo: this._nomeCaminho("parede") }],
dica: "Entre duas caixas: por cima sobe na parede até o teto; pela parede corta a parede de vedação de uma à outra. Durante o traço a tecla C troca." });
A.push({ nome: "Traçado", params: F });
var H = [{ id: "i:cota", rotulo: "Altura de trabalho (do nível)" + (t.cotaAuto && w.gravidade ? " — automática" : ""), unidade: "m", tipo: "numero", passo: "0.05", valor: t.ferramenta === "tubo" ? this.cotaMostrada() : (t.cotaAuto && w.gravidade ? this.alturaTrabalho(false) : t.cota) },
{ id: "i:angulo", rotulo: "Ângulo do traço", tipo: "lista", valor: t.angulo || "orto45", opcoes: [{ id: "orto45", rotulo: "90° e 45° (padrão)" }, { id: "orto", rotulo: "Só 90°" }, { id: "livre", rotulo: "Livre (qualquer direção)" }] }];
if (!this._previaHidro()) H = [{ id: "i:cota", rotulo: "Cota inicial (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: t.cota }];
if (w.gravidade) {
var I = u.inclinacaoMinima(t.sistema, t.dn);
H.push({ id: "i:sentido", rotulo: "Sentido do traço", tipo: "lista", valor: t.sentido || "auto", opcoes: [{ id: "auto", rotulo: "Automático" }, { id: "desce", rotulo: "Descendo (a favor do fluxo)" }, { id: "sobe", rotulo: "Subindo (de trás para frente)" }], dica: "Descendo: o traço sai do aparelho e cai até o destino. Subindo: começa no destino (caixa, tubo de queda) e sobe até o aparelho; o fluxo gravado continua descendo." },
{ id: "i:inclinacao", rotulo: "Inclinação", unidade: "%", tipo: "numero", passo: "0.1", valor: t.inclinacao },
z("i:imin", "Mínima da norma", e(I, 2) + "%", t.sistema === "esgoto" ? "ABNT NBR 8160: 2% até DN 75; 1% a partir de DN 100." : "ABNT NBR 10844: condutor horizontal com no mínimo 0,5%."));
}
var J = c(), K = this._ctx(), L = K && K.edit;
if (L && L.p1) H.push(z("i:atual", "Cota do ponto atual", e(L.p1.y - this._baseEmCurso(L), 3) + " m"));
if (this._ultimaSaida != null && w.gravidade) H.push(z("i:saida", "Última cota de saída", e(this._ultimaSaida, 3) + " m"));
A.push({ nome: "Cota e inclinação", params: H });
A.push({ nome: "Trecho vertical (prumada, descida)", params: [
{ id: "i:dh", rotulo: "Subir (+) / descer (−)", unidade: "m", tipo: "numero", passo: "0.1", valor: t.dh },
{ id: "i:vert", rotulo: "A partir do ponto atual", tipo: "botao", rotuloBotao: "Criar trecho vertical", fn: function () { v.vertical(v.cfg.dh); } }] });
if (t.ferramenta === "eletroduto") A.push({ nome: "Caixas", params: [{ id: "i:ir-caixa", rotulo: "Caixa 4×2, 4×4, octogonal", tipo: "botao", rotuloBotao: "Colocar caixa", fn: function () { v.armar("peca", { sistema: "eletrica", peca: "caixa_4x2" }); } }] });
}
if (a.BimInstPartir && t.ferramenta !== "peca") {
var M = this._ctx(), N = M && M.edit && M.edit.estado;
A.push({ nome: "Conexões", params: [
{ id: "i:partir", rotulo: "Partir o tubo nas conexões", tipo: "lista", valor: BimInstPartir.opcaoLigada(N) ? "sim" : "nao", opcoes: [{ id: "sim", rotulo: "Sim (padrão)" }, { id: "nao", rotulo: "Não" }] },
{ id: "i:partirAgora", rotulo: "Modelo já desenhado (tubo inteiro atravessando a peça)", tipo: "botao", rotuloBotao: "Partir tubos nas conexões", fn: function () { v.partirTubos(); } }] });
}
A.push({ nome: "Cores por sistema (convenção RA)", params: Object.keys(u.SISTEMAS).map(function (O) { return z("i:cor-" + O, u.SISTEMAS[O].nome, u.SISTEMAS[O].cor); }).concat([z("i:cor-cx", "Caixa elétrica", u.COR_CAIXA_ELETRICA)]) });
return {
icone: "link", semEditarTipo: true,
titulo: t.ferramenta === "peca" ? "Aparelho / peça" : (t.ferramenta === "eletroduto" ? "Eletroduto e duto" : (t.ferramenta === "eletrocalha" ? "Eletrocalha" : "Tubo")),
secoes: A,
onMudar: function (O, P) { v.mudarCfg(O, P); return v.esquemaFerramenta(); }
};
},
pintarProps: function () { try { if (a.BimShell && BimShell.pintarProps && this.cfg) { this._esqProps = this.esquemaFerramenta(); BimShell.pintarProps(this._esqProps); } } catch (t) {} try { if (this.cfg && a.BimBarraOpcoes && BimBarraOpcoes.pintarInst) BimBarraOpcoes.pintarInst(); } catch (t) {} },
opcaoPartir: function (t) {
var u = this._ctx(), v = a.BimInstPartir; if (!u || !v) return false;
u.op(v.opOpcao(t));
u.hint(t ? "Partir o tubo nas conexões: LIGADO — o tubo se parte onde entra uma conexão ou um ramal." : "Partir o tubo nas conexões: DESLIGADO — o tubo segue inteiro; use o botão para partir à mão.");
return true;
},
partirTubos: function () {
var t = this._ctx(), u = a.BimInstPartir; if (!t || !u || !t.edit || !t.edit.estado) return false;
var v = u.ops(t.edit.estado, t.famAval, { forcar: true });
if (!v.ok || !v.ops.length) { t.hint(v.erro || "Nenhum tubo passa por dentro de uma conexão ou ramal: nada a partir."); return false; }
t.op({ op: "lote", id: "partir-" + Date.now(), ops: u.marcar && t.edit.ops ? u.marcar(t.edit.ops, v.ops) : v.ops });
t.hint(v.n + (v.n === 1 ? " tubo partido" : " tubos partidos") + " em " + v.pedacos + " trechos, nas conexões. Ctrl+Z desfaz tudo de uma vez.");
t.marcar(); this.pintarProps();
return true;
},
mudarCfg: function (t, u) {
var v = this.cfg, w = b(); if (!v) return;
var x = String(t).replace(/^i:/, "");
if (x === "caminho") { this._caminhoElet = u === "parede" ? "parede" : "teto"; j("Caminho do eletroduto entre caixas: " + this._nomeCaminho().toLowerCase() + "."); this._eleRefazerPrevia(); try { if (a.BimBarraOpcoes && BimBarraOpcoes.pintarInst) BimBarraOpcoes.pintarInst(); } catch (D) {} return; }
if (x === "sistema" || x === "material" || x === "dn") this._dnTomada = null;
if (x === "partir") { this.opcaoPartir(u !== "nao"); return; }
var y = this._ctx(), z = v.ferramenta === "tubo" && !(y && y.edit && y.edit.p1);
if (x === "sistema" && u === "auto") { v.sisEsc = false; this.dica(); return; }
if (x === "dn" && u === "auto") { v.dnEsc = 0; this.dica(); return; }
if (x === "sistema" && z && w.SISTEMAS[u]) v.sisEsc = true;
if (x === "dn" && z) {
v.dnEsc = f(u, 0);
if (m(w.MATERIAIS[v.material] && w.MATERIAIS[v.material].dns).indexOf(v.dnEsc) < 0 && this.automatico()) { j("DN " + v.dnEsc + " escolhido: vale quando você clicar num tubo que tem esse DN."); return; }
}
if (x === "sistema") {
var A = w.SISTEMAS[u]; if (!A) return;
v.sistema = u;
if (v.ferramenta !== "peca") {
if (A.materiais.indexOf(v.material) < 0) { v.material = A.material; v.dn = w.MATERIAIS[v.material].dn; }
if (v.dnEsc && m(w.MATERIAIS[v.material].dns).indexOf(v.dnEsc) >= 0) v.dn = v.dnEsc; else v.dnEsc = 0;
v.cota = p[u]; v.aplicacao = ""; v.cotaAuto = !!A.gravidade && this._previaHidro();
v.inclinacao = this.inclinacaoDn(u, v.dn);
} else if (w.PECAS[v.peca].sistemas.indexOf(u) < 0) v.peca = Object.keys(w.PECAS).filter(function (D) { return w.PECAS[D].sistemas.indexOf(u) >= 0; })[0];
} else if (x === "material") {
var B = w.MATERIAIS[u]; if (!B) return;
v.material = u; if (B.dns.length && B.dns.indexOf(v.dn) < 0) v.dn = B.dn;
if (B.larg) { v.larg = B.larg; v.alt = B.alt; }
v.pn = B.pn || ""; v.classe = B.classe || ""; v.iso = B.iso || ""; v.bitola = B.bitola || "";
} else if (x === "famId" || x === "tipoId") { v[x] = String(u); if (x === "famId") v.tipoId = "";
} else if (x === "dn") { v.dn = f(u, v.dn); if (w.SISTEMAS[v.sistema].gravidade) v.inclinacao = Math.max(v.inclinacao, this.inclinacaoDn(v.sistema, v.dn)); }
else if (x === "peca") { v.peca = u; v.pecaDn = ""; }
else if (x === "sentido") { v.sentido = /^(desce|sobe)$/.test(u) ? u : "auto"; this._aplicarSentido(v, w.SISTEMAS[v.sistema]); }
else if (["cota", "inclinacao", "larg", "alt", "alturaPiso", "dh"].indexOf(x) >= 0) { var C = f(u, NaN); if (isFinite(C)) { v[x] = C; if (x === "cota") { v.cotaAuto = false; if (this.mudarAltura(C)) return; } } }
else if (["pn", "classe", "iso", "bitola", "aplicacao", "pecaDn", "pecaMat"].indexOf(x) >= 0) v[x] = String(u);
else if (x === "angulo") v.angulo = u === "livre" || u === "orto" ? u : "orto45";
this._planoCota();
this.dica();
},
NOMES_FAM: { "ra-tomada": "a tomada", "ra-luminaria": "a luminária", "ra-quadro-distribuicao": "o quadro de distribuição", "ele-quadro": "o quadro de distribuição",
"ra-bacia": "a bacia", "ra-lavatorio": "o lavatório", "ra-chuveiro": "o chuveiro", "ra-caixa-dagua": "a caixa d'água",
"hid-bacia-caixa-acoplada": "a bacia", "hid-lavatorio-suspenso": "o lavatório", "hid-chuveiro": "o chuveiro", "hid-caixa-dagua": "a caixa d'água" },
colocarFamilia: function (t, u) {
var v = c(), w = this._G; if (!v || !v.editarArmar) return false;
try { if (w && w._famSync) w._famSync(); } catch (A) {}
var x = this.NOMES_FAM[t] || t, y = "";
try {
var z = a.FamiliaUI && FamiliaUI.obter ? FamiliaUI.obter(t) : null;
if (z && u && z.tipos && z.tipos.length && !z.tipos.some(function (A) { return A.id === u; })) y = "Este modelo (" + u + ") não existe na família " + x + " deste projeto: nada foi colocado. Escolha outro na lista.";
} catch (A) { y = "Não consegui conferir o modelo escolhido (" + u + "): nada foi colocado. Tente de novo."; }
if (y) { j(y); try { if (a.UI && UI.toast) UI.toast(y, "aviso"); } catch (A) {} return false; }
v.editarArmar("familia", { famId: t, tipoId: u, inst: {} });
this._famInst = true;
j("Clique onde colocar " + (this.NOMES_FAM[t] || "a peça") + " (barra de espaço gira 90°). O ponto de ligação aparece como uma bolinha na cor do sistema.");
return true;
},
_previaHidro: function () {
var t = a.BimPrevia; if (!t || typeof t.hidro !== "function") return true;
try { return !!t.hidro(); } catch (u) { return true; }
},
_malhasReferencia: function (t, u) {
var v = [], w = this;
m(t && t.instalacoes && t.instalacoes.referencias).forEach(function (x) {
var y = m(x.pts); if (y.length < 2) return;
var z = [], A = [], B = 0.006, C = 0.20, D = 0.12;
function E(P, Q) {
var R = Q.x - P.x, S = Q.y - P.y, T = Q.z - P.z, U = Math.sqrt(R * R + S * S + T * T); if (!(U > 1e-6)) return;
R /= U; S /= U; T /= U;
var V = T, W = 0, X = -R, Y = Math.sqrt(V * V + X * X); if (Y < 1e-6) { V = 1; X = 0; Y = 1; }
V /= Y; X /= Y;
var Z = S * X - T * W, _ = T * V - R * X, $ = R * W - S * V;
var aa = z.length / 3, ba = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
[P, Q].forEach(function (ea) { ba.forEach(function (fa) { z.push(ea.x + (V * fa[0] + Z * fa[1]) * B, ea.y + (W * fa[0] + _ * fa[1]) * B, ea.z + (X * fa[0] + $ * fa[1]) * B); }); });
A.push(aa, aa + 1, aa + 2, aa, aa + 2, aa + 3, aa + 4, aa + 6, aa + 5, aa + 4, aa + 7, aa + 6);
for (var ca = 0; ca < 4; ca++) { var da = (ca + 1) % 4; A.push(aa + ca, aa + da, aa + 4 + da, aa + ca, aa + 4 + da, aa + 4 + ca); }
}
for (var F = 0; F + 1 < y.length; F++) {
var G = y[F], H = y[F + 1], I = Math.sqrt(Math.pow(H.x - G.x, 2) + Math.pow(H.y - G.y, 2) + Math.pow(H.z - G.z, 2)), J = 0;
while (J < I - 1e-6) { var K = Math.min(I, J + C), L = J / I, M = K / I; E({ x: G.x + (H.x - G.x) * L, y: G.y + (H.y - G.y) * L, z: G.z + (H.z - G.z) * L }, { x: G.x + (H.x - G.x) * M, y: G.y + (H.y - G.y) * M, z: G.z + (H.z - G.z) * M }); J = K + D; }
}
if (!z.length) return;
var N = new u.BufferGeometry(); N.setAttribute("position", new u.Float32BufferAttribute(z, 3)); N.setIndex(A);
if (!w._matRef) w._matRef = new u.MeshBasicMaterial({ color: new u.Color(b().COR_REFERENCIA), side: u.DoubleSide });
var O = new u.Mesh(N, w._matRef); O.userData.marcador = true; O.userData.refLinha = true; O.raycast = function () {};
v.push({ id: x.id, malhas: [O], marcador: true, refLinha: true });
});
return v;
},
_malhasMaster: function (t, u, v) {
var w = b(), x = this, y = []; if (!w || !v || !t || !t.instalacoes) return y;
this._nivelFeito = null; this._segsDe = {};
var z = w.rede(t, u), A = new v.Vector3(0, 1, 0);
var B = function (H) { var I = w.SISTEMAS[H].grupo; return I === "eletrica" || I === "bandeja" ? "eletrica" : (I === "ar" ? "climatizacao" : "hidraulica"); };
var C = function (H) { var I = w.SISTEMAS[H].grupo; return I === "eletrica" || I === "bandeja" ? "IFCCABLECARRIERSEGMENT" : (I === "ar" ? "IFCDUCTSEGMENT" : "IFCPIPESEGMENT"); };
var D = function (H) { var I = w.SISTEMAS[H].grupo; return I === "eletrica" || I === "bandeja" ? "IFCCABLECARRIERFITTING" : (I === "ar" ? "IFCDUCTFITTING" : "IFCPIPEFITTING"); };
z.trechos.forEach(function (H) {
var I = new v.Vector3(H.p1.x, H.p1.y, H.p1.z), J = new v.Vector3(H.p2.x, H.p2.y, H.p2.z), K = J.clone().sub(I), L = K.length(); if (!(L > 0)) return;
K.normalize();
var M = w.MATERIAIS[H.material], N;
if (M.secao === "retangular") {
N = new v.Mesh(new v.BoxGeometry(H.larg, H.alt, L), x._mat(v, w.SISTEMAS[H.sistema].cor));
var O = Math.abs(K.y) > 0.99 ? new v.Vector3(1, 0, 0) : new v.Vector3().crossVectors(A, K).normalize(), P = new v.Vector3().crossVectors(K, O);
N.quaternion.setFromRotationMatrix(new v.Matrix4().makeBasis(O, P, K));
} else {
var Q = Math.max(H.dn / 2000, 0.008);
N = new v.Mesh(new v.CylinderGeometry(Q, Q, L, 14, 1, false), x._mat(v, w.SISTEMAS[H.sistema].cor));
N.quaternion.setFromUnitVectors(A, K);
}
N.position.copy(I).add(J).multiplyScalar(0.5);
var R = w.sinapiDe({ peca: "tubo", sistema: H.sistema, material: H.material, aplicacao: H.aplicacao, dn: H.material === "duto_chapa" ? "-" : H.dn, pn: H.pn, classe: H.classe, iso: H.iso, bitola: H.bitola, larg: H.larg, alt: H.alt });
y.push({ id: H.id, ifc: C(H.sistema), malhas: [N], disciplina: B(H.sistema), codigo: R.codigo || null,
nome: w.SISTEMAS[H.sistema].nome + " · " + (M.secao === "retangular" ? Math.round(H.larg * 100) + "×" + Math.round(H.alt * 100) + " cm" : "DN " + H.dn) + " · " + M.nome + " (" + H.id + ")",
qto: { comprimento: H.comprimento, contagem: 1 } });
});
z.conexoes.forEach(function (H) {
var I = Math.max((H.dn || 40) / 2000, 0.008) * 1.45;
var J = new v.Mesh(new v.SphereGeometry(I, 12, 8), x._mat(v, w.SISTEMAS[H.sistema].cor));
J.position.set(H.x, H.y, H.z);
y.push({ id: H.id, ifc: D(H.sistema), malhas: [J], disciplina: B(H.sistema), nome: H.nome + " DN " + H.dn + (H.dn2 ? " × " + H.dn2 : "") + " (conexão automática)", qto: { contagem: 1 }, derivada: true });
});
z.pecas.forEach(function (H) {
var I = w.PECAS[H.peca], J = I.sistemas[0] === "eletrica" ? w.COR_CAIXA_ELETRICA : w.SISTEMAS[H.sistema].cor, K;
if (I.forma === "caixa") { K = new v.Mesh(new v.BoxGeometry(I.w, I.hh, I.d), x._mat(v, J)); K.position.set(H.x, H.y, H.z); K.rotation.y = H.rotY || 0; }
else { K = new v.Mesh(new v.CylinderGeometry(I.r, I.r, I.h, 18), x._mat(v, J)); K.position.set(H.x, H.peca === "caixa_octogonal" ? H.y + I.h / 2 : H.y - I.h / 2, H.z); }
y.push({ id: H.id, ifc: I.ifc, malhas: [K], disciplina: I.sistemas[0] === "eletrica" ? "eletrica" : "hidraulica", nome: (H.peca === "caixa_inspecao" && w.itemPeca ? (w.itemPeca(H).nome || I.nome) : I.nome + (H.dn && H.dn !== "-" ? " " + H.dn.replace(/x/g, "×") : "")) + " (" + H.id + ")", qto: { contagem: 1 } });
});
z.conectores.forEach(function (H) {
var I = new v.Mesh(new v.SphereGeometry(0.025, 10, 6), x._mat(v, w.SISTEMAS[H.sistema].cor));
I.position.set(H.x, H.y, H.z); I.userData.marcador = true;
y.push({ id: H.famInst, malhas: [I], marcador: true });
});
try { this._malhasP12Master(z, u, v).forEach(function (H) { y.push(H); }); } catch (H) {}
var E = { IFCVALVE: "acessorio" };
var F = {}; ["trechos", "conexoes", "pecas", "acessorios"].forEach(function (H) { (z && z[H] || []).forEach(function (I) { if (I && I.id != null && I.sistema) F[String(I.id)] = I.sistema; }); });
var G = {}; ((z && z.pecas) || []).forEach(function (H) { if (H && H.id != null) G[String(H.id)] = String(H.peca || ""); });
y.forEach(function (H) { if (H.marcador) return; var I = E[H.ifc] || (/SEGMENT$/.test(H.ifc || "") ? "tubo" : (/FITTING$/.test(H.ifc || "") ? "conexao" : "peca")), J = F[String(H.id)] || null; H.malhas.forEach(function (K) { K.userData.instPapel = I; K.userData.instTr = String(H.id); if (J) K.userData.instSis = J; if (G[String(H.id)]) K.userData.instPeca = G[String(H.id)]; }); });
try { this._malhasReferencia(t, v).forEach(function (H) { y.push(H); }); } catch (H) {}
this._ultimaRede = z;
return y;
},
_cliqueMaster: function (t, u) {
var v = this.cfg, w = b(); if (!v || !t || !w) return;
if (!u) { t.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
var x = t.edit, y = x.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] }, z = x.base || 0;
if (v.ferramenta === "acessorio") { this.cliqueAcessorio(t, u); return; }
if (v.ferramenta === "peca") {
var A = w.PECAS[v.peca], B = A.sistemas[0] === "eletrica" ? z + f(v.alturaPiso, 0.30) : z;
if (v.peca === "caixa_octogonal") B = z + f(v.cota, 2.75);
var C = { op: "peca", id: this._proxId("k", x.ops), peca: v.peca, sistema: A.sistemas.indexOf(v.sistema) >= 0 ? v.sistema : A.sistemas[0],
x: h(u.x), y: h(B), z: h(u.z), rotY: 0 };
if (v.pecaDn) C.dn = v.pecaDn;
if (A.materiais) C.material = v.pecaMat;
if (A.sistemas[0] === "eletrica") C.alturaPiso = h(B - z);
t.op(C);
t.hint(A.nome + " colocada" + (A.sistemas[0] === "eletrica" && v.peca !== "caixa_octogonal" ? " a " + e(B - z, 2) + " m do piso" : "") + ". Clique para outra, ou Esc.");
t.marcar(); return;
}
var D = this.agarrar(y, t.famAval, u, v.sistema, null, null, x.p1 || null);
var E = w.SISTEMAS[v.sistema];
if (!x.p1) {
if (D && D.tipo === "aparelho" && D.dn > 0 && D.famInst != null && D.dn !== v.dn) {
var F = (y.familias || []).filter(function (W) { return String(W.id) === String(D.famInst); })[0], G = F && t.famAval ? t.famAval(F.famId, F.tipoId, F.inst) : null, H = w.MATERIAIS[v.material];
if (G && G.importada) {
if (H && (H.dns || []).indexOf(D.dn) >= 0) { v.dn = D.dn; this.pintarProps(); }
else t.hint("O conector pede DN " + D.dn + ", que " + (H ? H.nome : v.material) + " não tem na lista comercial: o tubo segue DN " + v.dn + " e a redução entra no nó.");
}
}
var I = D ? { x: D.x, y: D.y, z: D.z } : { x: h(u.x), y: h(z + f(v.cota, 0)), z: h(u.z) };
t.inicio(I);
t.hint((D ? "Ligado em " + this._rotAlvo(D) + ". " : "") + "Início a " + e(I.y - z, 2) + " m do nível. Clique o próximo ponto (Shift trava na horizontal/vertical; dá para digitar a distância).");
this.pintarProps();
return;
}
var J = { x: x.p1.x, y: x.p1.y, z: x.p1.z };
var K = D ? { x: h(D.x), z: h(D.z) } : { x: h(u.x), z: h(u.z) };
var L = Math.sqrt((K.x - J.x) * (K.x - J.x) + (K.z - J.z) * (K.z - J.z));
var M = E.gravidade ? J.y - f(v.inclinacao, 0) / 100 * L : J.y;
var N = [];
if (L > 0.005) N.push({ x: h(K.x), y: i(M), z: h(K.z) });
if (D && Math.abs(D.y - M) > w.TOL) N.push({ x: h(D.x), y: h(D.y), z: h(D.z) });
if (!N.length) { t.hint("Pontos muito próximos — clique um ponto distinto."); return; }
var O = J, P = [];
for (var Q = 0; Q < N.length; Q++) {
var R = this._opTrecho(O, N[Q], x.ops);
if (!w.normTrecho(R)) { t.hint("Trecho inválido (comprimento zero?)."); return; }
P.push(R); O = N[Q];
}
var S = this;
P.forEach(function (W, X) { if (X < P.length - 1) x.ops.push(W); });
t.op(P[P.length - 1]);
var T = N[N.length - 1];
var U = P.reduce(function (W, X) { var Y = w.geometria(X.p1, X.p2); return W + Y.comprimento; }, 0);
var V = P.length + (P.length > 1 ? " trechos" : " trecho") + " (" + e(U, 2) + " m)";
if (E.gravidade) V += ", cota de saída " + e(T.y - z, 3) + " m (desnível " + e(J.y - T.y, 3) + " m)";
if (D) { t.fim(); this._planoCota(); t.hint(V + " — ligado em " + S._rotAlvo(D) + ". Clique o início do próximo, ou Esc."); }
else { t.inicio(T); t.hint(V + ". Continuando do fim — clique o próximo ponto, ou Esc."); }
this._ultimaSaida = T.y - z;
t.marcar();
this.pintarProps();
},
_malhasP12Master: function (t, u, v) {
var w = b(), x = [], y = this, z = "#E0262B";
(t.acessorios || []).forEach(function (B) {
var C = typeof u === "function" ? u(B.famId, B.variante, { DN: B.dn }) : null, D = w.SISTEMAS[B.sistema].cor, E = [];
var F = new v.Vector3(B.dir.x, B.dir.y, B.dir.z).normalize(), G = Math.abs(F.y) > 0.95 ? new v.Vector3(1, 0, 0) : new v.Vector3(0, 1, 0);
var H = G.clone().sub(F.clone().multiplyScalar(F.dot(G))).normalize(), I = new v.Vector3().crossVectors(F, H);
var J = new v.Matrix4().makeBasis(F, H, I).setPosition(B.centro.x, B.centro.y, B.centro.z);
((C && C.solidos) || []).forEach(function (M) {
var N;
if (M.forma === "caixa") { N = new v.Mesh(new v.BoxGeometry(M.dx, M.dy, M.dz), y._mat(v, D)); N.position.set(M.x, M.y + M.dy / 2, M.z); }
else if (M.forma === "cilindro") {
N = new v.Mesh(new v.CylinderGeometry(M.raio, M.raio, M.altura, 18), y._mat(v, D));
if (M.eixo === "x") { N.rotation.z = -Math.PI / 2; N.position.set(M.x + M.altura / 2, M.y, M.z); }
else if (M.eixo === "z") { N.rotation.x = Math.PI / 2; N.position.set(M.x, M.y, M.z + M.altura / 2); }
else N.position.set(M.x, M.y + M.altura / 2, M.z);
} else return;
N.updateMatrix(); N.applyMatrix4(J); E.push(N);
});
if (!E.length) {
var K = new v.Mesh(new v.CylinderGeometry(Math.max(B.dn / 1000, 0.015), Math.max(B.dn / 1000, 0.015), B.comprimento, 16), y._mat(v, D));
K.quaternion.setFromUnitVectors(new v.Vector3(0, 1, 0), F); K.position.set(B.centro.x, B.centro.y, B.centro.z); E.push(K);
}
var L = w.sinapiDe(w.itemAcessorio(B));
x.push({ id: B.id, ifc: "IFCVALVE", malhas: E, disciplina: "hidraulica", codigo: L.codigo || null, nome: B.nome + " · DN " + B.dn + " (" + B.id + ")", qto: { contagem: 1 } });
});
if (this._desc) {
var A = function (B, C) { var D = new v.Mesh(new v.SphereGeometry(0.06, 12, 8), y._mat(v, z)); D.position.set(B.x, B.y, B.z); D.userData.desconexao = true; x.push({ id: C, malhas: [D], marcador: true, desconexao: true }); };
t.pontasLivres.forEach(function (B) { A(B, B.trecho); });
t.conectoresLivres.forEach(function (B) { A(B, B.famInst); });
}
(this._marcasPressao || []).forEach(function (B) {
var C = y._geoCache && y._geoCache.THREE === v ? y._geoCache : null, D = C ? C.m.get("esfera-pressao") : null;
if (!D) { var E = new v.SphereGeometry(0.08, 16, 10); E.userData.instGeoCache = true; D = { g: E, ger: C ? C.ger : 0 }; if (C) C.m.set("esfera-pressao", D); }
else D.ger = C.ger;
var F = new v.Mesh(D.g, y._mat(v, B.cor));
F.position.set(B.x, B.y + 0.15, B.z); F.userData.semIfc = true; F.userData.marcador = true; F.userData.pressao = B.cor;
x.push({ id: "pressao-" + B.id, malhas: [F], marcador: true, nome: "Pressão: " + B.id + " — " + (B.texto || "") });
});
return x;
},
_mats: {},
_caixaFam: function (t, u, v) {
var w = typeof window !== "undefined" ? window : null;
var x = w && w.BimFamMalhas, y = { caixa_4x2: "ele-caixa-4x2", caixa_4x4: "ele-caixa-4x4", caixa_octogonal: "ele-caixa-octogonal" }[t.peca], z = y && b().PECAS[t.peca];
if (!x || !w.EleFamilias || typeof u !== "function" || !z) return null;
try {
var A = u(y, t.material === "metalica" ? "metal" : "pvc", { Altura_montagem: 0 }), B = t.rotY || 0, C = z.forma === "caixa" ? z.d / 2 : 0;
if (!(A && A.solidos && A.solidos.length)) return null;
var D = x(A, { x: t.x + Math.sin(B) * C, y: t.y, z: t.z + Math.cos(B) * C, rotY: B, inst: {} }, null);
return D;
} catch (E) { return null; }
},
_bocaCaixa: function (t, u, v, w, x, y) {
if (!u || !(u.x1 > u.x0) || !(u.y1 > u.y0)) return [];
var z = t.material === "metalica", A = this._mat(y, z ? "#aeb4ba" : "#e0a800"), B = this._mat(y, z ? "#5d646b" : "#8a6a0c");
var C = Math.cos(x), D = Math.sin(x), E = 0.006, F = u.x1 - u.x0, G = u.y1 - u.y0, H = (u.x0 + u.x1) / 2, I = (u.y0 + u.y1) / 2;
function J(K, L, M, N, O, P, Q) {
var R = N + "|" + O + "|" + P, S = k[R]; if (!S) { S = k[R] = new y.BoxGeometry(N, O, P); S.userData.instGeoCache = true; }
var T = new y.Mesh(S, Q); T.position.set(v + K * C + M * D, t.y + L, w - K * D + M * C); T.rotation.y = x;
T.userData.semIfc = true; T.userData.bocaCaixa = true; return T;
}
return [J(H, I, 0.0006, F - E, G - E, 0.0004, B),
J(H, u.y1 - E / 2, 0.0015, F, E, 0.003, A), J(H, u.y0 + E / 2, 0.0015, F, E, 0.003, A),
J(u.x0 + E / 2, I, 0.0015, E, G - 2 * E, 0.003, A), J(u.x1 - E / 2, I, 0.0015, E, G - 2 * E, 0.003, A),
J(H, u.y1 - E - 0.004, 0.0012, 0.014, 0.008, 0.0016, A), J(H, u.y0 + E + 0.004, 0.0012, 0.014, 0.008, 0.0016, A)];
},
_mat: function (t, u) {
if (this._mats[u]) return this._mats[u];
var v = new t.Color(u);
this._mats[u] = new t.MeshStandardMaterial({ color: v, emissive: v.clone().multiplyScalar(0.2), metalness: 0.1, roughness: 0.6, side: t.DoubleSide });
return this._mats[u];
},
modoCor: "material",
_matAp: function (t, u, v) {
var w = "ap|" + u.chave + "|" + (v || "");
if (this._mats[w]) return this._mats[w];
var x = new t.Color(v || u.cor), y = { color: x, roughness: u.rug, metalness: u.met, side: t.DoubleSide };
if (u.emissivo) y.emissive = x.clone().multiplyScalar(u.emissivo);
var z = t.MeshPhysicalMaterial && u.verniz ? new t.MeshPhysicalMaterial(y) : new t.MeshStandardMaterial(y);
if (u.verniz && z.isMeshPhysicalMaterial) { z.clearcoat = u.verniz; z.clearcoatRoughness = 0.42; }
if (u.env != null) z.envMapIntensity = u.env;
if (u.acabamento && !v && a.HidAcabamento) a.HidAcabamento.aplicar(z, u.acabamento);
z.name = "inst:" + u.chave + (v ? ":" + v : "");
this._mats[w] = z;
return z;
},
_matPeca: function (t, u, v, w, x, y) {
var z = a.HidGeo, A = b(); if (!z) return this._mat(t, x || A.SISTEMAS[v].cor);
var B = z.aparencia(u, v, w), C = !w || w === "corpo" || w === "azul" || w === "corpoCreme";
var D = C ? (x || (this.modoCor === "sistema" && !y && A.SISTEMAS[v] ? A.SISTEMAS[v].cor : null)) : null;
return this._matAp(t, B, D);
},
_matProduto: function (t, u, v) {
var w = "prod|" + String(u || "").toLowerCase(); if (this._mats[w]) return this._mats[w];
var x = u && a.HidAcabamento ? a.HidAcabamento.material(t, u) : null;
return x ? (this._mats[w] = x) : this._mat(t, v);
},
_matRegistro: function (t, u, v, w) { return this._matPeca(t, u, v, w, null, true); },
alternarModoCor: function (t) {
this.modoCor = t === "sistema" ? "sistema" : "material";
var u = c(), v = null;
try { v = u && u.instNivelRefazer && this._previaHidro() ? u.instNivelRefazer() : null; } catch (w) { v = null; }
if (v && v.ok) this._corNasPlantas(); else try { if (u && u.editarReconstruir) u.editarReconstruir(); } catch (w) {}
j(this.modoCor === "sistema" ? "Cores por sistema do padrão de apresentação (água fria azul, esgoto verde…): modo de vista." : "Cores do material (como a peça é na obra).");
return this.modoCor;
},
_corNasPlantas: function () {
var t = a.Bim2D, u = t && t._cache; if (!u) return;
Object.keys(u).forEach(function (v) {
var w = u[v], x = w && w.dados; if (!x || !(x.instImagens && x.instImagens.length)) return;
try { if (w.el && t.visivel && t.visivel(v)) t.atualizar(v); else if (t.sujar) t.sujar(v); else w.sujo = true; } catch (y) {}
});
},
_matLinha: function (t, u) {
var v = "linha|" + u; if (this._mats[v]) return this._mats[v];
var w = new t.Color(u);
var x = new t.MeshStandardMaterial({ color: w, emissive: w.clone().multiplyScalar(0.55), roughness: 1, metalness: 0, side: t.DoubleSide });
x.name = "inst-linha:" + u;
this._mats[v] = x; return x;
},
_linhaMalhas: function (t, u, v) {
var w = a.BimInstNivel, x = (this._segsDe || {})[u] || [], y = this, z = {}, A = [], B = [];
if (!w || !x.length) return B;
x.forEach(function (C) { if (!z[C.k]) { z[C.k] = []; A.push(C.k); } z[C.k].push(C); });
A.forEach(function (C) {
var D = w.estiloSeg(z[C][0]), E = w.malhaLinhas(z[C], w.raioPena(D.mm, w.ESCALA_PADRAO));
if (!E.idx.length) return;
var F = y._malhaG(t, E, y._matLinha(t, (z[C][0].papel === "tubo" && v) || D.cor));
F.userData.instUnif = true; B.push(F);
});
return B;
},
_geoGeracao: function (t) {
var u = this._geoCache;
if (!u || u.THREE !== t) { if (u) u.m.forEach(function (w) { try { w.g.dispose(); } catch (x) {} }); u = this._geoCache = { THREE: t, m: new Map(), ger: 0, reusos: 0, novas: 0 }; }
u.ger++;
var v = u.ger - 2;
u.m.forEach(function (w, x) { if (w.ger < v) { try { w.g.dispose(); } catch (y) {} u.m.delete(x); } });
return u;
},
_chaveMalha: function (t, u) {
var v = -2128831035, w = -1640531527, x, y, z, A = t.pos, B = A.length, C = u ? u[0] : 0, D = u ? u[1] : 0, E = u ? u[2] : 0;
for (x = 0; x < B; x += 3) {
z = (A[x] - C) * 100000; y = (z >= 0 ? z + 0.5 : z - 0.5) | 0; v = Math.imul(v ^ y, 16777619); w = Math.imul(w + y, -2048144789) ^ (w >>> 13);
z = (A[x + 1] - D) * 100000; y = (z >= 0 ? z + 0.5 : z - 0.5) | 0; v = Math.imul(v ^ y, 16777619); w = Math.imul(w + y, -2048144789) ^ (w >>> 13);
z = (A[x + 2] - E) * 100000; y = (z >= 0 ? z + 0.5 : z - 0.5) | 0; v = Math.imul(v ^ y, 16777619); w = Math.imul(w + y, -2048144789) ^ (w >>> 13);
}
A = t.nrm; B = A.length;
for (x = 0; x < B; x++) { z = A[x] * 1000; y = (z >= 0 ? z + 0.5 : z - 0.5) | 0; v = Math.imul(v ^ y, 16777619); w = Math.imul(w + y, -2048144789) ^ (w >>> 13); }
A = t.idx; B = A.length;
for (x = 0; x < B; x++) { y = A[x] | 0; v = Math.imul(v ^ y, 16777619); w = Math.imul(w + y, -2048144789) ^ (w >>> 13); }
return t.pos.length + (t.esc ? "e" : ":") + t.idx.length + ":" + (v >>> 0).toString(36) + ":" + (w >>> 0).toString(36);
},
_malhaDecal: function (t, u) { var v = a.HidGeoRealAgua; return v && v.malhaDecal ? v.malhaDecal(t, u) : null; },
_chaveDaBase: function (t, u, v, w) {
var x = t._base, y = this._basesW || (this._basesW = typeof WeakMap === "function" ? new WeakMap() : null), z, A, B, C, D, E; if (!x || !y) return null;
var F = y.get(x.ml), G = x.T, H = x.ml.pos;
if (!F) {
var I = [Infinity, Infinity, Infinity], J = [-Infinity, -Infinity, -Infinity];
for (z = 0; z < H.length; z += 3) for (A = 0; A < 3; A++) { B = H[z + A]; if (B < I[A]) I[A] = B; if (B > J[A]) J[A] = B; }
F = { a: I, z: J, chave: this._chaveMalha(x.ml, [(I[0] + J[0]) / 2, (I[1] + J[1]) / 2, (I[2] + J[2]) / 2]) }; y.set(x.ml, F);
}
if (t.pos.length !== H.length || t.nrm.length !== x.ml.nrm.length || t.idx.length !== x.ml.idx.length || !!t.esc !== !!x.ml.esc || !!t.uv !== !!x.ml.uv) return null;
for (A = 0; A < 3; A++) if (Math.abs(v[A] - G[A] - F.a[A]) > 1e-7 || Math.abs(w[A] - G[A] - F.z[A]) > 1e-7) return null;
D = H.length / 3; E = Math.max(1, Math.floor(D / 16));
for (z = 0; z < D; z += E) for (A = 0; A < 3; A++) { C = z * 3 + A; if (Math.abs(t.pos[C] - G[A] - H[C]) > 1e-7 || t.nrm[C] !== x.ml.nrm[C]) return null; }
D = t.idx.length; E = Math.max(1, Math.floor(D / 16));
for (z = 0; z < D; z += E) if (t.idx[z] !== x.ml.idx[z]) return null;
return F.chave;
},
_malhaG: function (t, u, v) {
var w = this._geoCache && this._geoCache.THREE === t ? this._geoCache : null, x = null;
var y = this._vistas || (this._vistas = typeof WeakMap === "function" ? new WeakMap() : null), z = w && y ? y.get(u) : null;
if (z && z.n === u.pos.length && w.m.get(z.chave) === z.e) {
z.e.ger = w.ger; w.reusos++;
var A = new t.Mesh(z.e.g, v); A.position.set(z.c[0], z.c[1], z.c[2]);
if (v && (v.metalness > 0.5 || v.map || v.userData.hidAcabamento)) A.userData.instPorMat = true;
return A;
}
var B = u.pos.length / 3, C = [Infinity, Infinity, Infinity], D = [-Infinity, -Infinity, -Infinity], E, F;
for (E = 0; E < B; E++) for (F = 0; F < 3; F++) { var G = u.pos[E * 3 + F]; if (G < C[F]) C[F] = G; if (G > D[F]) D[F] = G; }
var H = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2, (C[2] + D[2]) / 2];
if (w && u.pos && u.nrm && u.idx) {
x = this._chaveDaBase(u, H, C, D) || this._chaveMalha(u, H);
var I = w.m.get(x);
if (I) {
I.ger = w.ger; w.reusos++; if (y) y.set(u, { n: u.pos.length, chave: x, e: I, c: H });
var J = new t.Mesh(I.g, v); J.position.set(H[0], H[1], H[2]);
if (v && (v.metalness > 0.5 || v.map || v.userData.hidAcabamento)) J.userData.instPorMat = true;
return J;
}
}
var K = new Float32Array(B * 3);
for (E = 0; E < B; E++) for (F = 0; F < 3; F++) K[E * 3 + F] = u.pos[E * 3 + F] - H[F];
var L = new t.BufferGeometry();
L.setAttribute("position", new t.BufferAttribute(K, 3));
L.setAttribute("normal", new t.BufferAttribute(new Float32Array(u.nrm), 3));
if (u.uv && u.uv.length === B * 2) L.setAttribute("uv", new t.BufferAttribute(new Float32Array(u.uv), 2));
if (u.esc && u.esc.length === B) L.setAttribute("hidEsc", new t.BufferAttribute(new Float32Array(u.esc), 1));
L.setIndex(u.idx);
L.computeBoundingBox(); L.computeBoundingSphere();
if (x) { L.userData.instGeoCache = true; var M = { g: L, c: H, ger: w.ger }; w.m.set(x, M); w.novas++; if (y) y.set(u, { n: u.pos.length, chave: x, e: M, c: H }); }
var N = new t.Mesh(L, v); N.position.set(H[0], H[1], H[2]);
if (v && (v.metalness > 0.5 || v.map || v.userData.hidAcabamento)) N.userData.instPorMat = true;
return N;
},
_matMarca: function (t, u) {
var v = a.HidGeoReal, w = "marca|" + u.texto + "|" + u.cor + "|" + Math.round((u.aspecto || 4) * 10) + (u.impressa ? "|i" : "");
if (this._mats[w]) return this._mats[w];
var x = v && v.canvasMarca ? v.canvasMarca(u.texto, u.cor, u.aspecto || 4, u.impressa) : null; if (!x) return null;
var y = new t.CanvasTexture(x); y.anisotropy = 4; if (t.sRGBEncoding) y.encoding = t.sRGBEncoding;
var z = new t.MeshStandardMaterial({ map: y, transparent: true, alphaTest: 0.04, depthWrite: false, roughness: 0.42, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
z.envMapIntensity = 0.5; z.name = "inst:marca";
this._mats[w] = z; return z;
},
malhas: function (t, u, v) {
try { if (a.HidKitUI && a.HidKitUI.aoReconstruir) a.HidKitUI.aoReconstruir(t, u); } catch (aa) {}
try { if (a.HidPontasUI) a.HidPontasUI.aoReconstruir(); } catch (aa) {}
try { if (a.HidPiscinaUI && a.HidPiscinaUI.aoReconstruir) a.HidPiscinaUI.aoReconstruir(t, u); } catch (aa) {}
if (!this._previaHidro()) return this._malhasMaster(t, u, v);
var w = b(), x = this, y = []; if (!w || !v || !t || !t.instalacoes) return y;
var z = a.BIM, A = (w.redeDesenho && z && z.familiaVersao) ? w.redeDesenho(t, u, z.familiaVersao()) : w.rede(t, u);
var B = this._malhasChave(t, A, v), C = this._malhasProntas(B, v); if (C) { this._ultimaRede = A; return C; }
try { this._geoGeracao(v); } catch (aa) { this._geoCache = null; }
this._lembraVirar();
var D = new v.Vector3(0, 1, 0), E = a.HidGeo;
var F = function (aa) { var ba = w.SISTEMAS[aa].grupo; return ba === "eletrica" || ba === "bandeja" ? "eletrica" : (ba === "ar" ? "climatizacao" : "hidraulica"); };
var G = function (aa) { var ba = w.SISTEMAS[aa].grupo; return ba === "eletrica" || ba === "bandeja" ? "IFCCABLECARRIERSEGMENT" : (ba === "ar" ? "IFCDUCTSEGMENT" : "IFCPIPESEGMENT"); };
var H = function (aa) { var ba = w.SISTEMAS[aa].grupo; return ba === "eletrica" || ba === "bandeja" ? "IFCCABLECARRIERFITTING" : (ba === "ar" ? "IFCDUCTFITTING" : "IFCPIPEFITTING"); };
var I = a.BimInstNivel, J = I && this.nivelCena ? I.norm(this.nivelCena(), "alto") : "alto";
var K = I && J !== "alto" ? I.unifilar(A, J, { escala: I.ESCALA_PADRAO }) : null, L = {};
if (K) K.segs.forEach(function (aa) { (L[aa.id] = L[aa.id] || []).push(aa); });
this._nivelFeito = J; this._segsDe = L;
this._lod = J === "medio" ? "longe" : "perto";
var M = J !== "alto" ? "longe" : "perto";
var N = this._lod, O = {}, P = {}, Q = {}, R = {}, S = {};
this.semPecaCx = [];
var T = J === "baixo";
var U = function (aa, ba) { (aa || []).forEach(function (ca) { ca.userData.instPapel = ba; ca.userData.instNivel = J; }); return aa; };
A.trechos.forEach(function (aa) { O[aa.id] = aa; });
if (E && !T) {
var V = {}, W = [];
A.conexoes.forEach(function (aa) { var ba = aa.x + "," + aa.y + "," + aa.z + "|" + aa.sistema; if (!V[ba]) { V[ba] = []; W.push(ba); } V[ba].push(aa); });
W.forEach(function (aa) {
var ba = V[aa], ca = w.MATERIAIS[ba[0].material] || {}, da = null;
if (ca.secao) return;
try { da = x._noLembrado(ba, O, N, function () { return E.no(ba, O, { lod: N, tol: w.TOL, marcacao: N === "perto" }); }); } catch (ea) { da = null; }
if (!da) return;
da.pecas.forEach(function (ea) { Q[ea.id] = ea; });
Object.keys(da.recuos).forEach(function (ea) { P[ea] = Math.max(P[ea] || 0, da.recuos[ea]); });
Object.keys(da.bolsas || {}).forEach(function (ea) { R[ea] = da.bolsas[ea]; });
Object.keys(da.deslocs || {}).forEach(function (ea) { S[ea] = da.deslocs[ea]; });
});
}
var X = {};
if (E && !T) A.pecas.forEach(function (aa) {
var ba = w.PECAS[aa.peca]; if (!ba || ba.sistemas[0] === "eletrica" || !/^(ralo_|caixa_sifonada|caixa_inspecao|terminal_ventilacao)/.test(aa.peca)) return;
var ca = A.ligacoes.filter(function (ea) { return ea.tipo === "peca" && ea.alvo === aa.id; }).map(function (ea) {
var fa = O[ea.trecho]; if (!fa) return null;
var ga = Math.hypot(fa.p1.x - ea.x, fa.p1.y - ea.y, fa.p1.z - ea.z), ha = Math.hypot(fa.p2.x - ea.x, fa.p2.y - ea.y, fa.p2.z - ea.z), ia = ga <= ha ? 0 : 1;
var ja = ia ? fa.p2 : fa.p1, ka = ia ? fa.p1 : fa.p2;
return { trecho: fa.id, lado: ia, dn: fa.dn, ponto: ja, dir: [ka.x - ja.x, ka.y - ja.y, ka.z - ja.z], saida: ka.y < ja.y - 1e-4 && Math.abs(ka.y - ja.y) < Math.hypot(ka.x - ja.x, ka.z - ja.z) };
}).filter(Boolean);
var da = null; try { da = x._lembrar('peca', [aa, ca, N], function () { return aa.peca === "caixa_inspecao" ? (a.HidCI ? a.HidCI.geo(aa, ca, { lod: N }) : null) : aa.peca === "terminal_ventilacao" ? (a.HidVentGeo ? a.HidVentGeo.terminal(aa, { lod: N }) : null) : E.peca(aa, ca, { lod: N }); }); } catch (ea) { da = null; }
if (!da) return;
X[aa.id] = da;
da.portas.forEach(function (ea) {
var fa = O[ea.trecho]; if (!fa) return;
var ga = ea.lado ? fa.p2 : fa.p1, ha = ea.lado ? fa.p1 : fa.p2, ia = [ha.x - ga.x, ha.y - ga.y, ha.z - ga.z], ja = Math.hypot(ia[0], ia[1], ia[2]); if (!(ja > 0)) return;
ia = [ia[0] / ja, ia[1] / ja, ia[2] / ja];
var ka = null;
if (ea.raio != null) {
var la = ga.x - ea.centro[0], ma = ga.z - ea.centro[2], na = ia[0] * ia[0] + ia[2] * ia[2], oa = la * ia[0] + ma * ia[2], pa = la * la + ma * ma - ea.raio * ea.raio;
if (na > 1e-9 && oa * oa - na * pa >= 0) ka = (-oa + Math.sqrt(oa * oa - na * pa)) / na;
} else if (ea.recuoAbs && Math.abs(ia[1]) > 1e-6) ka = (ea.recuoAbs[1] - ga.y) / ia[1];
if (ka != null && ka > 0 && ka < ja - 0.01) { var qa = ea.trecho + ":" + ea.lado; P[qa] = Math.max(P[qa] || 0, ka); }
});
});
var Y = [];
if (E && !T) A.ligacoes.forEach(function (aa) {
var ba = aa.pontoAgua; if (aa.tipo !== "aparelho" || !ba || ba.material !== "pvc_soldavel") return;
var ca = O[aa.trecho]; if (!ca || ca.material !== "pvc_soldavel" || !/^agua_/.test(ca.sistema)) return;
var da = Math.hypot(ca.p1.x - aa.x, ca.p1.y - aa.y, ca.p1.z - aa.z), ea = Math.hypot(ca.p2.x - aa.x, ca.p2.y - aa.y, ca.p2.z - aa.z), fa = da <= ea ? 0 : 1;
var ga = fa ? ca.p2 : ca.p1, ha = fa ? ca.p1 : ca.p2, ia = [ha.x - ga.x, ha.y - ga.y, ha.z - ga.z], ja = Math.hypot(ia[0], ia[1], ia[2]); if (!(ja > 0.05)) return;
ia = [ia[0] / ja, ia[1] / ja, ia[2] / ja];
var ka = E.cotasConexao("pvc_soldavel", "luva", ca.dn), la = (((a.HidGeoDados || {}).conexoes || {}).pvc_soldavel || {})[ba.tipo] || {}, ma = ba.chave && la[ba.chave] ? ba.chave : null;
var na = ca.id + ":" + fa;
var oa = a.HidGeoRealAgua && a.HidGeoRealAgua.pontoAgua ? a.HidGeoRealAgua.pontoAgua(ba.tipo, ca.dn) : null;
if (ba.tipo === "adaptador" || ba.tipo === "luva_bucha") {
var pa = oa && oa.L ? oa.L : ma ? la[ma].L : (ba.tipo === "luva_bucha" ? ka.pb * 2 + 6 : E.PROP.z90(ka.de, ka.pb) * 2), qa = [ga.x + ia[0] * pa / 1000, ga.y + ia[1] * pa / 1000, ga.z + ia[2] * pa / 1000], ra = null;
try { ra = E.pecaSimples(ba.tipo, "pvc_soldavel", ca.dn, qa, [-ia[0], -ia[1], -ia[2]], { lod: N, marcacao: N === "perto" }); } catch (ya) { ra = null; }
if (!ra) return;
P[na] = Math.max(P[na] || 0, (pa - (oa && oa.pb ? oa.pb : ka.pb)) / 1000);
Y.push({ id: "pa:" + aa.alvo, g: ra, sistema: ca.sistema, rot: (ba.tipo === "luva_bucha" ? "Luva soldável com bucha de latão " : "Adaptador soldável curto ") + (ma ? ma.replace("x", " × ") + "\"" : "DN " + ca.dn + " (cota a conferir)") });
return;
}
var sa = ba.saida ? [ba.saida[0], ba.saida[1], ba.saida[2]] : null; if (!sa) return;
var ta = sa[0] * ia[0] + sa[1] * ia[1] + sa[2] * ia[2]; sa = [sa[0] - ia[0] * ta, sa[1] - ia[1] * ta, sa[2] - ia[2] * ta];
var ua = Math.hypot(sa[0], sa[1], sa[2]); if (!(ua > 1e-3)) return; sa = [sa[0] / ua, sa[1] / ua, sa[2] / ua];
var va = oa && oa.z ? oa.z : ma ? la[ma].z : E.PROP.z90(ka.de, ka.pb), wa = [ga.x + ia[0] * va / 1000, ga.y + ia[1] * va / 1000, ga.z + ia[2] * va / 1000];
var xa = null; try { xa = E.pecaSimples("joelho_bucha", "pvc_soldavel", ca.dn, wa, [-ia[0], -ia[1], -ia[2]], { saida: sa, lod: N, marcacao: N === "perto" }); } catch (ya) { xa = null; }
if (!xa) return;
P[na] = Math.max(P[na] || 0, (va - (oa && oa.pb ? oa.pb : ka.pb)) / 1000);
Y.push({ id: "pa:" + aa.alvo, g: xa, sistema: ca.sistema, rot: ma ? "Joelho 90° soldável com bucha de latão " + ma.replace("x", " × ") + "\"" : "Joelho 90° soldável com bucha de latão DN " + ca.dn + " (cota a conferir)" });
});
if (E && !T) (A.juntas || []).forEach(function (aa) {
if (!aa || aa.junta !== "direta") return; var ba = O[aa.trecho]; if (!ba) return;
var ca = Math.hypot(ba.p2.x - ba.p1.x, ba.p2.y - ba.p1.y, ba.p2.z - ba.p1.z), da = aa.trecho + ":" + aa.lado, ea = aa.trecho + ":" + (aa.lado ? 0 : 1);
P[da] = Math.max(P[da] || 0, ca - (P[ea] || 0));
});
var Z = {};
A.pontasLivres.forEach(function (aa) { var ba = O[aa.trecho]; if (!ba) return; Z[aa.trecho + ":" + (Math.hypot(ba.p1.x - aa.x, ba.p1.y - aa.y, ba.p1.z - aa.z) < 0.03 ? 0 : 1)] = true; });
var _ = null; if (x.modoCor === "sistema" && a.HidCores) { try { _ = a.HidCores.mapa(A, t); } catch (aa) { _ = null; } }
A.trechos.forEach(function (aa) {
var ba = new v.Vector3(aa.p1.x, aa.p1.y, aa.p1.z), ca = new v.Vector3(aa.p2.x, aa.p2.y, aa.p2.z), da = ca.clone().sub(ba), ea = da.length(); if (!(ea > 0)) return;
da.normalize();
var fa = w.MATERIAIS[aa.material], ga, ha = (x._corVerif && x._corVerif[aa.id]) || (_ && _[aa.id]) || null, ia = [];
var ja = K ? I.representacao({ classe: fa.secao === "retangular" ? "duto" : "tubo" }, J) : null;
if (ja && ja.modo === "linha") {
var ka = x._linhaMalhas(v, aa.id, ha);
ga = ka[0] || null; ia = ka.slice(1);
} else if (fa.secao === "retangular") {
ga = new v.Mesh(new v.BoxGeometry(aa.larg, aa.alt, ea), E ? x._matPeca(v, aa.material, aa.sistema, "corpo", ha) : x._mat(v, w.SISTEMAS[aa.sistema].cor));
var la = Math.abs(da.y) > 0.99 ? new v.Vector3(1, 0, 0) : new v.Vector3().crossVectors(D, da).normalize(), ma = new v.Vector3().crossVectors(da, la);
ga.quaternion.setFromRotationMatrix(new v.Matrix4().makeBasis(la, ma, da));
ga.position.copy(ba).add(ca).multiplyScalar(0.5);
} else if (E) {
var na = { recuo1: P[aa.id + ":0"] || 0, recuo2: P[aa.id + ":1"] || 0, livre1: !!Z[aa.id + ":0"], livre2: !!Z[aa.id + ":1"], bolsaAtras1: R[aa.id + ":0"], bolsaAtras2: R[aa.id + ":1"], desloc1: S[aa.id + ":0"], desloc2: S[aa.id + ":1"], lod: /^elet_/.test(String(aa.material || "")) ? M : N, marcacao: N === "perto" }, oa = x._lembrarTubo('tubo', aa.material, function () { return [aa, na]; }, function () { return E.tubo(aa, na); });
ga = x._malhaG(v, oa.partes[0].malha, x._matPeca(v, aa.material, aa.sistema, "corpo", ha));
oa.partes.slice(1).forEach(function (ra) {
if (ra.decal) { var sa = x.modoCor === "sistema" || ha ? null : x._malhaDecal(v, ra); if (sa) ia.push(sa); return; }
if (ra.papel === "marca") { var ta = x.modoCor === "sistema" || ha ? null : x._matMarca(v, ra); if (ta) { var ua = x._malhaG(v, ra.malha, ta); ua.userData.semIfc = true; ia.push(ua); } return; }
ia.push(x._malhaG(v, ra.malha, x._matPeca(v, aa.material, aa.sistema, ra.papel, null)));
});
} else {
var pa = Math.max(aa.dn / 2000, 0.008);
ga = new v.Mesh(new v.CylinderGeometry(pa, pa, ea, 14, 1, false), x._mat(v, ha || w.SISTEMAS[aa.sistema].cor));
ga.quaternion.setFromUnitVectors(D, da);
ga.position.copy(ba).add(ca).multiplyScalar(0.5);
}
var qa = w.sinapiDe({ peca: "tubo", sistema: aa.sistema, material: aa.material, aplicacao: aa.aplicacao, dn: aa.material === "duto_chapa" ? "-" : aa.dn, pn: aa.pn, classe: aa.classe, iso: aa.iso, bitola: aa.bitola, larg: aa.larg, alt: aa.alt });
y.push({ id: aa.id, ifc: G(aa.sistema), malhas: U((ga ? [ga] : []).concat(ia), "tubo"), disciplina: F(aa.sistema), codigo: qa.codigo || null,
nome: w.SISTEMAS[aa.sistema].nome + " · " + (fa.secao === "retangular" ? Math.round(aa.larg * 100) + "×" + Math.round(aa.alt * 100) + " cm" : "DN " + aa.dn) + " · " + fa.nome + " (" + aa.id + ")",
qto: { comprimento: aa.comprimento, contagem: 1 } });
});
A.conexoes.forEach(function (aa) {
var ba = Q[aa.id], ca;
if (T) ca = x._linhaMalhas(v, aa.id, null);
else if (ba) ca = ba.partes.map(function (ia) {
if (ia.decal) return x.modoCor === "sistema" ? null : x._malhaDecal(v, ia);
if (ia.papel === "marca") { var ja = x.modoCor === "sistema" ? null : x._matMarca(v, ia); if (!ja) return null; var ka = x._malhaG(v, ia.malha, ja); ka.userData.semIfc = true; return ka; }
return x._malhaG(v, ia.malha, x._matPeca(v, aa.material, aa.sistema, ia.papel, null, /^agua/.test(String(aa.sistema))));
}).filter(Boolean);
else if (E && E.JUNTA && E.JUNTA[aa.material] && !(w.MATERIAIS[aa.material] || {}).secao) {
var da = Math.max((aa.dn || 40) / 2000, 0.012) * 1.25, ea = new v.Mesh(new v.CylinderGeometry(da, da, da * 3, 16, 1, true), x._mat(v, 0xe03131));
ea.position.set(aa.x, aa.y, aa.z); ca = [ea]; (x.semPecaCx = x.semPecaCx || []).push({ id: aa.id, nome: aa.nome, dn: aa.dn });
}
else {
var fa = (aa.ramos || []).map(function (ia) { return O[ia]; }).filter(Boolean)[0], ga = fa && fa.larg ? Math.max(fa.larg, fa.alt) * 1.08 : Math.max((aa.dn || 40) / 1000, 0.016) * 1.3;
var ha = new v.Mesh(new v.BoxGeometry(ga, fa && fa.alt ? fa.alt * 1.08 : ga, ga), E ? x._matPeca(v, aa.material, aa.sistema, "corpo", null, /^agua/.test(String(aa.sistema))) : x._mat(v, w.SISTEMAS[aa.sistema].cor));
ha.position.set(aa.x, aa.y, aa.z); ca = [ha];
}
y.push({ id: aa.id, ifc: H(aa.sistema), malhas: U(ca, "conexao"), disciplina: F(aa.sistema), nome: aa.nome + " DN " + aa.dn + (aa.dn2 ? " × " + aa.dn2 : "") + (aa.forcada ? " (conexão escolhida" : " (conexão automática") + (!ba && !T && E && E.JUNTA && E.JUNTA[aa.material] && !(w.MATERIAIS[aa.material] || {}).secao ? "; CONEXÃO SEM PEÇA DE CATÁLOGO NESTE NÓ — reveja o traçado" : "") + (ba && ba.aConferir ? "; forma com cota a conferir" : "") + ")", qto: { contagem: 1 }, derivada: true });
});
A.pecas.forEach(function (aa) {
var ba = w.PECAS[aa.peca], ca = ba.sistemas[0] === "eletrica" ? w.COR_CAIXA_ELETRICA : w.SISTEMAS[aa.sistema].cor, da, ea = X[aa.id];
if (T) da = x._linhaMalhas(v, aa.id, null);
else if (ea) {
var fa = ea.tipoCaixa === "alvenaria" ? "alvenaria" : (ea.tipoCaixa === "premoldado" ? "concreto" : "pvc_esgoto");
if (ea.tipoCaixa === "tigre" || ea.tipoCaixa === "pvc300" && ea.partes[0] && ea.partes[0].cor != null) da = ea.partes.map(function (ia) { var ja = x._malhaG(v, ia.malha, x._matProduto(v, ia.mat, ia.cor != null ? ia.cor : ia.papel === "grelha" ? 0x2b2d30 : 0x5a687a)); ja.userData.corProduto = true; return ja; });
else da = ea.partes.map(function (ia) { var ja = x._malhaG(v, ia.malha, x._matPeca(v, fa, aa.sistema, ia.papel === "puxador" ? "ferro" : (ia.papel === "grelha" || ia.papel === "ferro" || ia.papel === "tampaConcreto" || ia.papel === "tijolo" ? ia.papel : "corpo"), null, true)); if (/^(tijolo|tampaConcreto|ferro|puxador)$/.test(ia.papel)) ja.userData.corProduto = true; if (ia.semArestas) ja.userData.semArestas = 1; return ja; });
}
else if (ba.sistemas[0] === "eletrica" && (da = x._caixaFam(aa, u, v))) { }
else {
var ga;
if (ba.forma === "caixa") { ga = new v.Mesh(new v.BoxGeometry(ba.w, ba.hh, ba.d), x._mat(v, ca)); ga.position.set(aa.x, aa.y, aa.z); ga.rotation.y = aa.rotY || 0; }
else { var ha = ba.profVariavel && aa.prof ? aa.prof : ba.h; ga = new v.Mesh(new v.CylinderGeometry(ba.r, ba.r, ha, 18), x._mat(v, ca)); ga.position.set(aa.x, aa.peca === "caixa_octogonal" ? aa.y + ha / 2 : aa.y - ha / 2, aa.z); }
da = [ga];
}
y.push({ id: aa.id, ifc: ba.ifc, malhas: U(da, "peca"), disciplina: ba.sistemas[0] === "eletrica" ? "eletrica" : "hidraulica", nome: ba.nome + (aa.dn && aa.dn !== "-" ? " " + aa.dn.replace(/x/g, "×") : "") + " (" + aa.id + ")", qto: { contagem: 1 } });
if (ea && ea.extras && !T) ea.extras.forEach(function (ia) { y.push({ id: aa.id + "-" + ia.suf, ifc: "IFCPIPEFITTING", malhas: U([x._malhaG(v, ia.malha, ia.cor != null ? x._matProduto(v, ia.mat, ia.cor) : x._matPeca(v, "pvc_esgoto", aa.sistema, "corpo", null, true))], "peca"), disciplina: "hidraulica", nome: ia.nome, qto: { contagem: 1, comprimento: ia.comprimento_mm / 1000 }, derivada: true }); });
});
Y.forEach(function (aa) {
y.push({ id: aa.id, ifc: "IFCPIPEFITTING", malhas: U(aa.g.partes.map(function (ba) { return ba.decal ? x._malhaDecal(v, ba) : x._malhaG(v, ba.malha, x._matPeca(v, "pvc_soldavel", aa.sistema, ba.papel, null)); }).filter(Boolean), "pontoAgua"), disciplina: "hidraulica",
nome: aa.rot + " — ponto de água (acabamento da ligação; ainda fora do quantitativo)", qto: { contagem: 1 }, derivada: true });
});
if (this.cfg) A.conectores.forEach(function (aa) {
var ba;
if (E) ba = x._malhaG(v, E.marcador([aa.x, aa.y, aa.z], [0, 1, 0], Math.max(0.006, (aa.dn || 20) / 2600), { lod: N }).partes[0].malha, x._matAp(v, E.aparencia(null, null, "ligacao"), w.SISTEMAS[aa.sistema].cor));
else { ba = new v.Mesh(new v.SphereGeometry(0.025, 10, 6), x._mat(v, w.SISTEMAS[aa.sistema].cor)); ba.position.set(aa.x, aa.y, aa.z); }
ba.userData.marcador = true;
y.push({ id: aa.famInst, malhas: [ba], marcador: true });
});
try { this.malhasP12(A, u, v).forEach(function (aa) { y.push(aa); }); } catch (aa) {}
try { this._malhasReferencia(t, v).forEach(function (aa) { y.push(aa); }); } catch (aa) {}
try {
var $ = {}; ["trechos", "conexoes", "pecas", "acessorios"].forEach(function (aa) { (A && A[aa] || []).forEach(function (ba) { if (ba && ba.id != null && ba.sistema) $[String(ba.id)] = ba.sistema; }); });
y.forEach(function (aa) { if (!aa || aa.marcador) return; var ba = String(aa.id), ca = $[ba]; if (!ca && ba.lastIndexOf("-") > 0) ca = $[ba.slice(0, ba.lastIndexOf("-"))];
if (ca) (aa.malhas || []).forEach(function (da) { if (da && da.userData) { if (!da.userData.instSis) da.userData.instSis = ca; da.userData.instTr = $[ba] ? ba : ba.slice(0, ba.lastIndexOf("-")); } }); });
} catch (aa) {}
this._ultimaRede = A;
if (J === "alto") { try { this._avisoPeso(y); } catch (aa) {} }
this._malhasGuardar(B, y);
return y;
},
_malhasChave: function (t, u, v) {
var w, x, y = t.instalacoes, z = [], A = {};
try {
for (w in this) { if (this.hasOwnProperty(w)) { x = this[w]; if (!/^_t$|timer/i.test(w) && (typeof x === "boolean" || typeof x === "number" || typeof x === "string")) z.push(w + "=" + x); } }
for (w in y) if (y.hasOwnProperty(w) && w !== "trechos" && w !== "pecas" && w !== "acessorios") A[w] = y[w];
var B = a.BimInstNivel;
return { R: u, T: v, mats: this._mats, cor: this._corVerif || null, cfg: !!this.cfg, painel: z.sort().join("|"), txt: (B && this.nivelCena ? B.norm(this.nivelCena(), "alto") : "alto") + "#" + JSON.stringify(A) };
} catch (C) { return null; }
},
malhasEsquecer: function () { this._malhasMemo = null; this._lembra = null; },
_lembrar: function (t, u, v) {
var w = this._lembra || (this._lembra = { m: {}, v: {} }), x; try { x = t + JSON.stringify(u); } catch (A) { return v(); }
if (w.m[x] !== undefined) return w.m[x];
var y = w.v[x] !== undefined ? w.v[x] : v(); w.m[x] = y;
if (w.v[x] === undefined && y && y.partes) for (var z = 0; z < y.partes.length; z++) if (y.partes[z] && y.partes[z].malha && !y.partes[z].malha._base) Object.defineProperty(y.partes[z].malha, "_base", { value: { ml: y.partes[z].malha, T: [0, 0, 0] } });
return y;
},
_lembrarTubo: function (t, u, v, w) { return /^elet_/.test(String(u || "")) ? w() : this._lembrar(t, v(), w); },
_noLembrado: function (t, u, v, w) {
var x = {}, y = t.map(function (B) { return B.id; });
t.forEach(function (B) { (B.ramos || []).forEach(function (C) { x[C] = u[C]; }); });
var z = this._lembrarTubo("no", t[0].material, function () { return [t.map(function (B, C) { var D = l(B); D.id = C; return D; }), x, v]; }, function () {
var B = w(); return { r: B, lug: B ? B.pecas.map(function (C) { return y.indexOf(C.id); }) : [], ids: y };
});
if (!z.r || z.ids === y) return z.r;
if (z.lug.indexOf(-1) >= 0) return z.ids.join("|") === y.join("|") ? z.r : w();
var A = l(z.r); A.pecas = z.r.pecas.map(function (B, C) { var D = l(B); D.id = y[z.lug[C]]; return D; });
return A;
},
_lembraVirar: function () { var t = this._lembra; if (t) this._lembra = { m: {}, v: t.m }; },
_malhasProntas: function (t, u) {
var v = this._malhasMemo; if (!t || !v || this._malhasSemMemo) return null;
var w = v.c; if (w.R !== t.R || w.T !== t.T || w.mats !== t.mats || w.cor !== t.cor || w.cfg !== t.cfg || w.txt !== t.txt || w.painel !== t.painel) return null;
v.usos++; this.semPecaCx = v.semPeca.slice(); this._segsDe = v.segs;
return v.els.map(function (x) {
var y = l(x.el); if (y.qto) y.qto = l(y.qto);
y.malhas = x.ms.map(function (z) {
var A = new u.Mesh(z.g, z.mat);
A.position.copy(z.p); A.quaternion.copy(z.q); A.scale.copy(z.s); A.renderOrder = z.ro; A.visible = z.v; A.userData = l(z.u); if (z.r) A.raycast = z.r;
return A;
});
return y;
});
},
_malhasGuardar: function (t, u) {
this._malhasMemo = null; if (!t) return;
var v = this._malhasChave({ instalacoes: {} }, t.R, t.T); if (!v) return; t.painel = v.painel;
var w = t.T, x = [], y = u.every(function (z) {
x.push({ el: (function () { var A = l(z); if (A.qto) A.qto = l(A.qto); A.malhas = null; return A; })(), ms: (z.malhas || []).map(function (A) {
if (!A || A.constructor !== w.Mesh || A.children.length || A.hasOwnProperty("onBeforeRender") || A.hasOwnProperty("customDepthMaterial") || !A.matrixAutoUpdate || A.layers.mask !== 1) return null;
return { g: A.geometry, mat: A.material, p: A.position.clone(), q: A.quaternion.clone(), s: A.scale.clone(), ro: A.renderOrder, v: A.visible, u: l(A.userData), r: A.hasOwnProperty("raycast") ? A.raycast : null };
}) });
return x[x.length - 1].ms.indexOf(null) < 0;
});
if (y) this._malhasMemo = { c: t, els: x, semPeca: (this.semPecaCx || []).slice(), segs: this._segsDe, usos: 0 };
},
AVISO_TRI: 4e6,
AVISO_TRI_FRACO: 3e5,
_aparelho: function () {
var t = { memoria: 0, toque: false, telaMax: 0 };
try { t.memoria = +a.navigator.deviceMemory || 0; } catch (u) {}
try { t.toque = !!(a.matchMedia && a.matchMedia("(pointer: coarse)").matches); } catch (u) {}
try { t.telaMax = Math.max(a.screen.width || 0, a.screen.height || 0); } catch (u) {}
return t;
},
avisoPesoDecidir: function (t, u) {
var v = a.BimTextura, w = false;
try { w = v && v.aparelhoFraco ? !!v.aparelhoFraco(u) : false; } catch (x) { w = false; }
if (w && t > this.AVISO_TRI_FRACO) return "fraco";
if (t > this.AVISO_TRI) return "teto";
return null;
},
_avisoPeso: function (t) {
if (this._avisoPesoFeito) return;
var u = 0;
t.forEach(function (y) { (y.malhas || []).forEach(function (z) { var A = z && z.geometry; if (!A || !z.isMesh) return; u += (A.index ? A.index.count : (A.attributes.position ? A.attributes.position.count : 0)) / 3; }); });
var v = this.avisoPesoDecidir(u, this._aparelho());
if (!v) return;
this._avisoPesoFeito = { porque: v, tri: Math.round(u) };
var w = this, x = a.document; if (!x || !a.setTimeout) return;
a.setTimeout(function () { try { w._avisoPesoMostrar(v, u); } catch (y) {} }, 0);
},
_avisoPesoMostrar: function (t, u) {
var v = a.document, w = v.getElementById("toasts"); if (!w) return;
var x = v.createElement("div"); x.className = "toast aviso"; x.setAttribute("data-hid-aviso-peso", t);
var y = Math.round(u / 1000).toLocaleString("pt-BR") + " mil triângulos";
var z = v.createElement("div");
z.textContent = (t === "fraco" ? "Este aparelho tem pouca memória para as instalações no nível Alto (" + y + ")." : "As instalações deste modelo estão pesadas no nível Alto (" + y + ").") +
" Se a tela ficar lenta ou o navegador fechar a página, use o nível Médio nesta vista — o orçamento e o IFC não mudam.";
x.appendChild(z);
var A = this, B = function () { try { x.remove(); } catch (F) {} };
var C = v.createElement("button"); C.type = "button"; C.className = "btn btn-sm"; C.textContent = "Usar nível Médio"; C.setAttribute("data-hid-aviso-peso-acao", "medio");
C.onclick = function () { B(); try { A.definirNivel3d(A._vistaAtiva().id, "medio"); } catch (F) {} };
var D = v.createElement("button"); D.type = "button"; D.className = "btn btn-sm btn-ghost"; D.textContent = "Manter Alto"; D.onclick = B;
var E = v.createElement("div"); E.style.cssText = "display:flex;gap:8px;margin-top:8px"; E.appendChild(C); E.appendChild(D); x.appendChild(E);
w.appendChild(x);
a.setTimeout(B, 30000);
},
ehInst: function (t) {
var u = String(t || "");
if (/^edit:([tk]|ac)\d+$/.test(u) || /^edit:cx\d/.test(u)) return true;
return u.indexOf("edit:") === 0 && !!this._idsInst()[u.slice(5)];
},
_idsInst: function () {
var t = c(), u = null; try { u = t && t.editarEstado ? t.editarEstado() : null; } catch (A) { u = null; }
var v = u && u.estado, w = this._ultimaRede || null; if (!v) return {};
var x = this._idsCache; if (x && x.st === v && x.R === w) return x.m;
var y = {}, z = v.instalacoes || {};
(z.trechos || []).forEach(function (A) { y[A.id] = 1; }); (z.pecas || []).forEach(function (A) { y[A.id] = 1; }); (z.acessorios || []).forEach(function (A) { y[A.id] = 1; });
if (w && w.conexoes) w.conexoes.forEach(function (A) { y[A.id] = 1; });
this._idsCache = { st: v, R: w, m: y };
return y;
},
props: function (t) {
var u = b(), v = c(); if (!u || !v || !v.editarEstado) return null;
var w = String(t).replace(/^edit:/, ""), x = v.editarEstado(); if (!x) return null;
var y = x.estado, z = y.instalacoes || { trechos: [], pecas: [] }, A = this;
var B = function (ha, ia, ja, ka) { return { id: ha, rotulo: ia, leitura: true, valor: ja == null || ja === "" ? "—" : ja, motivo: ka }; };
var C = z.trechos.filter(function (ha) { return ha.id === w; })[0], D = z.pecas.filter(function (ha) { return ha.id === w; })[0];
var E = (z.acessorios || []).filter(function (ha) { return ha.id === w; })[0];
if (E) return this.propsAcessorio(t, E);
var F = [], G = "", H = null;
if (C) {
var I = u.SISTEMAS[C.sistema], J = u.MATERIAIS[C.material], K = u.APLICACOES[I.grupo] || {};
H = u.sinapiDe({ peca: "tubo", sistema: C.sistema, material: C.material, aplicacao: C.aplicacao, dn: C.material === "duto_chapa" ? "-" : C.dn, pn: C.pn, classe: C.classe, iso: C.iso, bitola: C.bitola, larg: C.larg, alt: C.alt });
G = I.nome + " — " + J.nome;
var L = [B("it:sis", "Sistema", I.nome),
{ id: "it:material", rotulo: "Material", tipo: "lista", valor: C.material, opcoes: I.materiais.map(function (ha) { return { id: ha, rotulo: u.MATERIAIS[ha].nome }; }) }];
if (J.secao !== "retangular") L.push({ id: "it:dn", rotulo: "Diâmetro (DN)", unidade: "mm", tipo: "lista", valor: String(C.dn), opcoes: J.dns.map(function (ha) { return { id: String(ha), rotulo: "DN " + ha }; }) });
else L.push(B("it:sec", "Seção", Math.round(C.larg * 100) + " × " + Math.round(C.alt * 100) + " cm"));
L.push({ id: "it:aplicacao", rotulo: "Aplicação", tipo: "lista", valor: C.aplicacaoAuto ? "" : C.aplicacao, opcoes: [{ id: "", rotulo: "Automática (" + (K[C.aplicacao] || C.aplicacao) + ")" }].concat(Object.keys(K).map(function (ha) { return { id: ha, rotulo: K[ha] }; })) });
if (C.sistema === "eletrica") L.push({ id: "it:cabo", rotulo: "Cabo", tipo: "lista", valor: C.cabo ? "1kv" : "", opcoes: [{ id: "", rotulo: "Condutor isolado 450/750 V" }, { id: "1kv", rotulo: u.CABO_1KV }] });
var M = function (ha, ia) { return C.vertical ? (ha.y > ia.y ? "de cima" : "de baixo") : (ha === C.p1 ? "inicial" : "final"); };
L.push({ id: "it:continua", rotulo: "Continua fora do modelo", tipo: "lista", valor: C.continua || "", opcoes: [{ id: "", rotulo: "Não (ponta livre = desconexão)" }, { id: "p1", rotulo: "Na ponta " + M(C.p1, C.p2) }, { id: "p2", rotulo: "Na ponta " + M(C.p2, C.p1) }, { id: "ambos", rotulo: "Nas duas pontas" }] });
var N = C.sistema === "eletrica" ? this.infoCaminho(w) : null;
var O = null;
if (N && N.ok) L.unshift({ id: "it:caminho", rotulo: "Caminho", tipo: "lista", valor: N.onde === "parede" ? "parede" : "teto", opcoes: [{ id: "teto", rotulo: this._nomeCaminho("teto") }, { id: "parede", rotulo: this._nomeCaminho("parede") }],
dica: "Refaz o eletroduto entre as duas caixas (" + N.trechos.length + (N.trechos.length > 1 ? " trechos" : " trecho") + "), mantendo o diâmetro e os circuitos. Ctrl+Z volta." });
if (C.sistema === "eletrica") {
O = L.filter(function (ha) { return ha.id === "it:caminho" || ha.id === "it:material" || ha.id === "it:dn"; });
L = L.filter(function (ha) { return O.indexOf(ha) < 0; });
F.push({ nome: "Eletroduto", topo: true, params: O });
}
F.push({ nome: "Identidade", params: L });
F.push({ nome: "Geometria", params: [B("it:L", "Comprimento (eixo)", e(C.comprimento, 3) + " m"), B("it:Lh", "Em planta", e(C.comprimentoH, 3) + " m"),
B("it:dy", "Desnível", e(C.desnivel, 3) + " m"), B("it:i", "Inclinação", C.inclinacao == null ? "vertical" : e(C.inclinacao, 2) + "%"),
B("it:y1", "Cota do início", e(C.p1.y, 3) + " m"), B("it:y2", "Cota do fim (saída)", e(C.p2.y, 3) + " m")] });
} else if (D) {
var P = u.PECAS[D.peca];
G = P.nome;
H = u.sinapiDe({ peca: D.peca, sistema: D.sistema, material: D.material, aplicacao: D.aplicacao, dn: D.dn });
var Q = [B("ik:sis", "Sistema", u.SISTEMAS[D.sistema].nome)];
if (P.tipos) {
var R = u.itemPeca(D);
G = R.nome || P.nome;
Q.push({ id: "ik:tipoCaixa", rotulo: "Tipo da caixa", tipo: "lista", valor: D.tipoCaixa, opcoes: Object.keys(P.tipos).map(function (ha) { return { id: ha, rotulo: P.tipos[ha] }; }) });
if (D.tipoCaixa !== "pvc300" && D.tipoCaixa !== "tigre") Q.push({ id: "ik:tampa", rotulo: "Tampa", tipo: "lista", valor: D.tampa, opcoes: Object.keys(P.tampas).map(function (ha) { return { id: ha, rotulo: P.tampas[ha] }; }) });
Q.push(B("ik:prof", "Profundidade (tampa → fundo)", e(D.prof, 2) + " m"));
if (R.composicoes) H = R.composicoes.length > 1 ? { status: "ok", codigo: R.composicoes.map(function (ha) { return ha.codigo + (ha.qtd != null && ha.unidadeQto === "m" ? " (" + e(ha.qtd, 2) + " m)" : ""); }).join(" + "), unidade: "UN", descricao: R.composicoes.map(function (ha) { return ha.descricao; }).join(" + "), alternativas: 0 } : R.composicoes[0];
else { var S = u.refMercado(R); H = { status: "pendente", motivo: R.semTabela + (S ? " — " + S.texto + ": R$ " + e(S.valor, 2) : "") }; }
}
else if (P.dns.length > 1) Q.push({ id: "ik:dn", rotulo: "Tamanho (mm)", tipo: "lista", valor: D.dn, opcoes: P.dns.map(function (ha) { return { id: ha, rotulo: ha.replace(/x/g, " × ") }; }) });
if (P.materiais) Q.push({ id: "ik:material", rotulo: "Material", tipo: "lista", valor: D.material, opcoes: P.materiais.map(function (ha) { return { id: ha, rotulo: ha === "pvc" ? "PVC" : "Metálica" }; }) });
if (D.alturaPiso != null) Q.push(B("ik:h", "Altura do piso", e(D.alturaPiso, 2) + " m"), B("ik:faixa", "Faixa SINAPI", D.aplicacao));
var T = (this._ultimaRede && this._ultimaRede.ligacoesPeca[D.id]) || 0;
Q.push(B("ik:lig", "Tubos ligados", String(T)));
F.push({ nome: "Identidade", params: Q });
} else {
var U = this._ultimaRede ? this._ultimaRede.conexoes.filter(function (ha) { return ha.id === w; })[0] : null;
if (!U) return null;
G = U.nome + (U.forcada ? " (escolhida)" : " (automática)");
H = U.material && /^duto_/.test(U.material) ? { status: "pendente", motivo: "conexão de duto é orçada em m² de chapa" } : u.sinapiConexao(U);
F.push({ nome: "Identidade", params: [B("ic:tipo", "Conexão", U.nome), B("ic:dn", "DN", U.dn + (U.dn2 ? " × " + U.dn2 : "")), B("ic:mat", "Material", (u.MATERIAIS[U.material] || {}).nome),
B("ic:ramos", "Trechos", U.ramos.join(", "), "A conexão é deduzida da geometria: mude os trechos, ela muda junto. Não se apaga à parte.")] });
var V = a.HidSelecao, W = null, X = [];
try { W = V ? V.propsConexao(x.estado, v.familiaAvaliar, U) : null; X = V ? V.compativeis(x.estado, function (ha, ia, ja) { return v.familiaAvaliar(ha, ia, ja); }, U) : []; } catch (ha) { W = null; X = []; }
if (W) {
var Y = [B("ic:fam", "Família / tipo", W.familia + " / " + W.nome), B("ic:ang", "Ângulo", W.angulo == null ? "—" : W.angulo + "°", "Medido entre os tubos ligados no nó.")];
W.bocas.forEach(function (ha) { Y.push(B("ic:b:" + ha.id, "Boca " + ha.id + " (" + ha.papel + ")", "DN " + (ha.dn == null ? "?" : ha.dn) + (ha.junta && ha.junta !== "indefinida" ? " · " + ha.junta.replace("_", " ") : ""))); });
Y.push(B("ic:fab", "Fabricante / código", W.codigo ? W.fabricante + " " + W.codigo : "—", W.codigo ? W.descricao + " (" + W.fonte + ")" : W.fonte));
F.push({ nome: "Conexão (catálogo)", params: Y });
var Z = X.filter(function (ha) { return !ha.atual; });
if (Z.length) F.push({ nome: "Trocar a conexão", params: (a.HidSubstituirUI && a.HidSubstituirUI.serve("edit:" + U.id) ? [{ id: "ic:fotos", rotulo: "Peças que servem", tipo: "botao", rotuloBotao: "Ver por foto", fn: function () { a.HidSubstituirUI.abrir("edit:" + U.id); } }] : []).concat(Z.map(function (ha) {
return ha.ok ? { id: "ic:tr:" + ha.tipo, rotulo: "Trocar por", tipo: "botao", rotuloBotao: ha.nome, fn: function () { if (a.HidSelecaoUI) a.HidSelecaoUI.trocar(U.id, ha.tipo); } }
: B("ic:tr:" + ha.tipo, ha.nome, "não cabe aqui", ha.motivo);
})) });
}
var _ = a.HidComponentes && U.sistema ? a.HidComponentes.escolhaDoNo(y, U) : null;
F.push({ nome: "Escolha da conexão", params: [B("ic:escolha", "Conexão", U.forcada ? U.nome + " (escolhida)" : (_ ? U.nome + " (automática — a escolha \"" + _ + "\" não serve a este nó; veja os avisos)" : U.nome + " (automática)"),
"Escolha outra conexão no painel Componentes (grupo Conexões) e clique neste nó. O motor só honra a peça que serve ao nó."),
{ id: "ic:auto", rotulo: "Escolha", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { A.voltarAoAutomatico(U.id); } },
{ id: "ic:outra", rotulo: "Outra conexão", tipo: "botao", rotuloBotao: "Escolher no painel Componentes", fn: function () { if (a.HidComponentesUI) HidComponentesUI.abrir(A._G, { grupo: "Conexões" }); } }] });
}
if ((!C && !D && a.HidKitUI && a.HidKitUI.saidaDoNo) || (C && !D && a.HidKitUI && a.HidKitUI.saidaDoTubo)) {
var $ = null; try { $ = C ? a.HidKitUI.saidaDoTubo(w) : a.HidKitUI.saidaDoNo(w); } catch (ha) { $ = null; }
if ($) F.push({ nome: "Saída do esgoto", params: [B("is:atual", C ? "No pé desta descida" : "Neste nó", ($.opcoes.filter(function (ha) { return ha.id === $.atual; })[0] || {}).rotulo, $.aparelho ? "Escolha gravada no aparelho " + $.aparelho + "; o Traçar automaticamente a mantém." : "Nó sem aparelho dono (pluvial ou tubo à mão): a peça fica forçada neste nó.")]
.concat($.opcoes.filter(function (ha) { return ha.id !== $.atual; }).map(function (ha) { return { id: "is:" + ha.id, rotulo: "Trocar para", tipo: "botao", rotuloBotao: ha.rotulo, fn: function () { a.HidKitUI.escolherSaidaNo($.cx.id, ha.id); } }; })) });
}
if (C && a.HidKitUI && a.HidKitUI.transpDoTubo) {
var aa = null; try { aa = a.HidKitUI.transpDoTubo(w); } catch (ha) { aa = null; }
if (aa) {
var ba = [];
aa.candidatos.forEach(function (ha) {
ba.push(B("tp:" + ha.outro, "Cruza o tubo " + ha.outro, ha.ok ? "cabe a curva de transposição" : "não cabe: " + ha.motivo, "Água " + (ha.sistema === "agua_quente" ? "quente" : "fria") + " DN " + ha.dn + " em (" + e(ha.x, 2) + "; " + e(ha.z, 2) + ")."));
ba.push({ id: "tp:i:" + ha.outro, rotulo: "Curva de transposição", tipo: "botao", rotuloBotao: "Inserir sobre o tubo " + ha.outro, fn: function () { a.HidKitUI.inserirTransposicao(aa.trecho, ha.outro); } });
});
F.push({ nome: "Curva de transposição", params: ba });
}
}
var ca = this.juntaDoUid(w);
if (ca) F.push(this.secaoJunta(ca));
if (C && /^(pvc_esgoto|pvc_serie_r|pvc_soldavel)$/.test(String(C.material))) F.push({ nome: "Emenda da barra", params: [{ id: "ie:emenda", rotulo: "Emenda: bolsa do tubo | luva", tipo: "lista", valor: C.emenda === "luva" ? "luva" : "bolsa", opcoes: [{ id: "bolsa", rotulo: "Bolsa do tubo (catálogo)" }, { id: "luva", rotulo: "Luva de emenda" }] }] });
F.push({ nome: "Orçamento (SINAPI pelo mapa)", params: H && H.status === "ok"
? [B("io:cod", "Composição", H.codigo + " (" + H.unidade + ")"), B("io:desc", "Descrição", H.descricao, H.descricao), B("io:alt", "Alternativas na base", String(H.alternativas || 0), "O desempate é declarado em js/biminst.js (PN/classe, luva antes da bucha, menor código).")]
: [B("io:pend", "Situação", "pendente", H ? H.motivo : "")] });
var da = C ? C.avisos : [];
if (C) F = F.concat(this.secoesTrechoP12(C));
var ea = C || D;
if (C) { var fa = this.secaoTipoTrecho(C, z); if (fa) F.unshift(fa); }
if (C || D) { var ga = this.secaoHidraulica(w); if (ga) F.push(ga); }
if (ea) F.push(this.secaoObra(ea, y));
return {
daPeca: true, uid: t, semEditarTipo: true, icone: "link", titulo: G, secoes: F,
motivoLeitura: da.length ? da.join(" ") : "",
onMudar: function (ha, ia) {
var ja = { op: "instAlterar", id: w };
if (ha === "it:material") { ja.material = ia; var ka = u.MATERIAIS[ia]; if (ka.dns.length && C && ka.dns.indexOf(C.dn) < 0) ja.dn = ka.dn; }
else if (ha === "it:dn") ja.dn = f(ia, C ? C.dn : 0);
else if (ha === "it:aplicacao") ja.aplicacao = String(ia);
else if (ha === "it:continua") ja.continua = String(ia);
else if (ha === "it:cabo") ja.cabo = String(ia) === "1kv" ? u.CABO_1KV : "";
else if (ha === "it:caminho") { A.trocarCaminho(t, String(ia)); return A.props(t); }
else if (ha === "ik:dn") ja.dn = String(ia);
else if (ha === "ik:material") ja.material = String(ia);
else if (ha === "ik:tipoCaixa") ja.tipoCaixa = String(ia);
else if (ha === "ik:tampa") ja.tampa = String(ia);
else if (ha === "iob:fase") ja.faseCriada = String(ia);
else if (ha === "iob:demolida") ja.faseDemolida = String(ia) === "Nenhum" ? "" : String(ia);
else if (ha === "iob:coment") ja.comentarios = String(ia == null ? "" : ia).slice(0, 300);
else if (ha === "iob:nome") {
var la = a.HidCaixas, ma = String(ia == null ? "" : ia).trim();
if (la && ma) { var na = la.renomear(y, w, ma); if (!na.ok) return A.props(t); }
ja.nome = ma.slice(0, 40);
}
else if (ha === "itp:material" && C) { A.mudarTipo(C, String(ia)); return A.props(t); }
else if (String(ha).indexOf("p12:") === 0) { A.mudarP12(t, ha, ia); return A.props(t); }
else if (ha === "ie:emenda" && C) { var oa = c(); if (oa && oa.instOp) oa.instOp({ op: "instAlterar", id: C.id, emenda: String(ia) === "luva" ? "luva" : "bolsa" }); return A.props(t); }
else if (ha === "ij:junta" || ha === "ij:motivo") { if (ca) A.mudarJunta(ca, ha === "ij:junta" ? String(ia) : null, ha === "ij:motivo" ? String(ia) : null); return A.props(t); }
else return A.props(t);
if (v.instOp) v.instOp(ja);
return A.props(t);
}
};
},
_instanciasDoTipo: function (t, u) {
return ((u && u.trechos) || []).filter(function (v) { return v.sistema === t.sistema && v.material === t.material && String(v.pn || "") === String(t.pn || ""); });
},
secaoTipoTrecho: function (t, u) {
var v = b(), w = a.BimInstTipos, x = v.SISTEMAS[t.sistema], y = null;
if (!x) return null;
try { y = w && w.tipoDoTrecho ? w.tipoDoTrecho(t) : null; } catch (B) { y = null; }
var z = this._instanciasDoTipo(t, u).length, A = function (B, C, D, E) { return { id: B, rotulo: C, leitura: true, valor: D == null || D === "" ? "—" : D, motivo: E }; };
return { nome: "Tipo (afeta as " + z + " instância" + (z === 1 ? "" : "s") + " deste tipo)", params: [
A("itp:fam", "Família", "Tubulação — " + x.nome),
A("itp:nome", "Tipo", y ? y.nome : (v.MATERIAIS[t.material] || {}).nome),
A("itp:fab", "Fabricante e código", y && (y.fabricante || y.codigo) ? [y.fabricante, y.codigo].filter(Boolean).join(" · ") : "genérico (o tipo não tem fabricante)", "O tipo do OrçaPRO não leva nome de produto de terceiro; o fabricante entra pelo catálogo."),
{ id: "itp:material", rotulo: "Material do tipo", tipo: "lista", valor: t.material, opcoes: x.materiais.map(function (B) { return { id: B, rotulo: v.MATERIAIS[B].nome }; }),
title: "Troca o material de TODAS as " + z + " instâncias deste tipo (um Ctrl+Z desfaz)" },
A("itp:aviso", "Atenção", "mudar o tipo afeta as " + z + " instância" + (z === 1 ? "" : "s"), "Para mudar só esta peça, use Material na seção Identidade.")
] };
},
mudarTipo: function (t, u) {
var v = c(), w = b(); if (!v || !w || !w.MATERIAIS[u]) return false;
var x = v.editarEstado(), y = x && x.estado ? x.estado.instalacoes : null; if (!y) return false;
var z = w.MATERIAIS[u], A = this._instanciasDoTipo(t, y).map(function (B) {
var C = { op: "instAlterar", id: B.id, material: u };
if (z.dns && z.dns.length && z.dns.indexOf(B.dn) < 0) C.dn = z.dns.filter(function (D) { return D >= B.dn; })[0] || z.dn;
return C;
});
if (!A.length) return false;
if (A.length === 1) v.instOp(A[0]);
else if (v.editarLote) v.editarLote({ op: "lote", id: "tipo-" + Date.now().toString(36), origem: "propriedades", pedido: "Tipo do tubo: " + z.nome + " em " + A.length + " instâncias", ops: A });
else A.forEach(function (B) { v.instOp(B); });
j("Tipo trocado em " + A.length + " instância(s) (um Ctrl+Z desfaz).");
return true;
},
secaoHidraulica: function (t) {
var u = a.HidCalcUI, v = u && u.estado, w = v && v.resultado;
var x = function (E, F, G, H) { return { id: E, rotulo: F, leitura: true, valor: G == null || G === "" ? "—" : G, motivo: H }; };
if (!u) return null;
if (!w || !w.sistemas) return { nome: "Hidráulica (do Dimensionar)", params: [x("ih:sem", "Situação", "sem cálculo", "Painel Instalações › Dimensionar: vazão, velocidade, perda e UHC aparecem aqui.")] };
var y = function (E, F) { var G = w.sistemas[E], H = G && G.trechos ? G.trechos.filter(function (I) { return String(I.id) === String(t); }) : [];
return H.length ? H.reduce(function (I, J) { return (+J[F] || 0) > (+I[F] || 0) ? J : I; }) : null; };
var z = y("agua_fria", "vazao_ls") || y("agua_quente", "vazao_ls"), A = y("esgoto", "uhc"), B = [];
var C = function (E, F) { return E == null || !isFinite(E) ? null : e(E, F); };
var D = function (E) { return E.dn != null ? "DN " + E.dn + (E.dnModelo != null && E.dnModelo !== E.dn ? " (modelo: DN " + E.dnModelo + ")" : "") : null; };
if (z) {
B.push(x("ih:q", "Vazão", C(z.vazao_ls, 3) != null ? C(z.vazao_ls, 3) + " L/s" : null), x("ih:v", "Velocidade", C(z.velocidade_ms, 2) != null ? C(z.velocidade_ms, 2) + " m/s" : null),
x("ih:hf", "Perda de carga", C(z.perda_m, 3) != null ? C(z.perda_m, 3) + " m" : null), x("ih:pj", "Pressão a jusante", C(z.pressaoJusante_kpa, 1) != null ? C(z.pressaoJusante_kpa, 1) + " kPa" : null),
x("ih:dn", "DN calculado", D(z)), x("ih:st", "Situação", z.status));
} else if (A) {
B.push(x("ih:uhc", "UHC", A.uhc != null ? String(A.uhc) : null), x("ih:i", "Declividade", A.declividade_pct == null ? "vertical" : C(A.declividade_pct, 2) + "%" + (A.declividadeMin_pct != null ? " (mín. " + C(A.declividadeMin_pct, 1) + "%)" : "")),
x("ih:dn", "DN calculado", D(A)), x("ih:st", "Situação", A.status));
} else B.push(x("ih:fora", "Situação", "fora do cálculo", "Este trecho não entrou no último Dimensionar (sistema sem cálculo ou desligado da rede)."));
return { nome: "Hidráulica (do Dimensionar)", params: B };
},
secoesFamilia: function (t) {
var u = a.HidPecas, v = c(); if (!u || !u.familia || !v || !v.editarEstado) return [];
var w = v.editarEstado(), x = w && w.estado ? (w.estado.familias || []).filter(function (H) { return H.id === t; })[0] : null; if (!x) return [];
var y = null; try { y = u.familia(x.famId); } catch (H) { y = null; }
if (!y || !y.hidraulica) return [];
var z = function (H, I, J, K) { return { id: H, rotulo: I, leitura: true, valor: J == null || J === "" ? "—" : J, motivo: K }; };
var A = []; try { A = u.coeficientes(y) || []; } catch (H) { A = []; }
var B = [];
A.forEach(function (H, I) { if (/^(UHC|DN mín|vazão|peso|pressão mín)/.test(H.rotulo)) B.push(z("ifh:" + I, H.rotulo.charAt(0).toUpperCase() + H.rotulo.slice(1), H.texto, H.fonte ? "Fonte: " + H.fonte : "")); });
if (!B.some(function (H) { return H.rotulo === "UHC"; })) {
var C = y.hidraulica, D = C.uhc;
B.unshift(z("ifh:uhc", "UHC", D && D.naoSeAplica ? "não se aplica" : (D && D.verPeca ? "pela peça que recebe (ralo/caixa)" : "pendente"), D && D.motivo ? D.motivo : "A ficha da peça não traz o UHC com fonte."));
}
var E = a.HidCalcUI && HidCalcUI.estado ? HidCalcUI.estado.resultado : null, F = E && E.sistemas && E.sistemas.esgoto ? (E.sistemas.esgoto.pontos || []) : [];
var G = F.filter(function (H) { return H.famInst === t; })[0];
if (G) B.push(z("ifh:calc", "UHC no cálculo", G.uhc != null ? String(G.uhc) + (G.aparelho ? " (" + String(G.aparelho).replace(/_/g, " ") + ")" : "") : "pendente", "O que o último Dimensionar usou neste ponto de esgoto."));
return B.length ? [{ nome: "Hidráulica do aparelho (ficha da peça)", params: B }] : [];
},
secaoObra: function (t, u) {
var v = a.BimFases, w = null, x = null;
try { w = v && v.opcoesProps ? v.opcoesProps(u, "PHASE_CREATED") : null; x = v && v.opcoesProps ? v.opcoesProps(u, "PHASE_DEMOLISHED") : null; } catch (y) { w = null; }
if (!w || !w.length) w = [{ id: "Existente", rotulo: "Existente" }, { id: "Construção nova", rotulo: "Construção nova" }];
if (!x || !x.length) x = [{ id: "Nenhum", rotulo: "Nenhum" }].concat(w);
return { nome: "Obra", params: [
{ id: "iob:fase", rotulo: "Fase criada", tipo: "lista", valor: t.faseCriada || "Construção nova", opcoes: w },
{ id: "iob:demolida", rotulo: "Fase demolida", tipo: "lista", valor: t.faseDemolida || "Nenhum", opcoes: x },
{ id: "iob:coment", rotulo: "Comentários", tipo: "texto", valor: t.comentarios || "" }
].concat(t.peca ? [{ id: "iob:nome", rotulo: "Nome (renomeie)", tipo: "texto", valor: t.nome || "" }] : []) };
},
juntaDoUid: function (t) {
var u = this._ultimaRede, v = b(); if (!u || !u.juntas || !v) return null;
var w = u.conexoes.filter(function (A) { return A.id === t && A.juntaDe != null; })[0], x = w ? w.juntaDe : t;
var y = u.juntas.filter(function (A) { return String(A.trecho) === String(x); })[0]; if (!y) return null;
var z = u.trechos.filter(function (A) { return A.id === y.trecho; })[0];
return { trecho: y.trecho, lado: y.lado, junta: y.junta, motivo: (z && z.juntaMotivo) || "", principal: y.principal };
},
secaoJunta: function (t) {
var u = b(), v = [{ id: "ij:junta", rotulo: "Tipo de junta", tipo: "lista", valor: t.junta, opcoes: Object.keys(u.JUNTAS).map(function (w) { return { id: w, rotulo: u.JUNTAS[w] }; }) }];
if (t.junta === "invertida") v.push({ id: "ij:motivo", rotulo: "Motivo (contra o fluxo)", tipo: "texto", valor: t.motivo || "" });
return { nome: "Tipo de junta (saída da conexão para o trecho " + t.trecho + ")", params: v };
},
excentricaDoUid: function (t) {
var u = this._ultimaRede; if (!u) return null; t = String(t || "").replace(/^edit:/, "");
var v = (u.conexoes || []).filter(function (x) { return x.id === t && x.tipo === "reducao" && x.material === "pvc_esgoto"; })[0];
var w = null;
if (v) (v.ramos || []).forEach(function (x) { var y = (u.trechos || []).filter(function (z) { return z.id === x; })[0]; if (y && Math.abs((+y.dn || 0) - (+v.dn || 0)) < 0.5) w = y; });
else (u.conexoes || []).forEach(function (x) { if (x.tipo === "reducao" && x.material === "pvc_esgoto" && (x.ramos || []).indexOf(t) >= 0) { var y = (u.trechos || []).filter(function (z) { return z.id === t; })[0]; if (y && Math.abs((+y.dn || 0) - (+x.dn || 0)) < 0.5) w = y; } });
return w;
},
girarExcentrica: function (t) {
var u = c(), v = this.excentricaDoUid(t); if (!u || !u.instOp || !v) return false;
var w = v.excentrica === "inferior" ? "superior" : "inferior";
u.instOp({ op: "instAlterar", id: v.id, excentrica: w });
j("Redução excêntrica: geratriz " + w + " reta" + (w === "superior" ? " (padrão do esgoto por gravidade)." : ". Espaço volta para a superior."));
return true;
},
_teclaEspaco: function (t) {
if (t.key !== " " || t.ctrlKey || t.altKey || t.metaKey || !s._previaHidro()) return;
var u = typeof document !== "undefined" ? document.activeElement : null; if (u && /^(INPUT|TEXTAREA|SELECT)$/.test(u.tagName)) return;
var v = c(), w = []; try { w = (v && v.selecao ? v.selecao().uids : []) || []; } catch (z) { w = []; }
if (w.length === 1 && s.girarExcentrica(w[0])) { t.preventDefault(); t.stopPropagation(); return; }
var x = w.length === 1 && s._ultimaRede ? g(s._ultimaRede.conexoes).filter(function (z) { return "edit:" + z.id === String(w[0]) && z.tipo === "curva_transposicao"; })[0] : null;
if (x && !(s.armada && s.armada())) {
var y = { P: { x: x.x, y: x.y, z: x.z } }; t.preventDefault(); t.stopPropagation(); if (t.repeat) return;
if (s.girarTransposicao(y) && a.HidSelecaoUI && a.HidSelecaoUI.reselecionar) a.HidSelecaoUI.reselecionar(w[0], y.P);
}
},
mudarJunta: function (t, u, v) {
var w = c(); if (!w || !w.instOp) return false;
var x = { op: "instAlterar", id: t.trecho };
if (u) x[t.lado === 1 ? "juntaFim" : "juntaIni"] = u;
if (v != null) x.juntaMotivo = v;
w.instOp(x);
j(u === "invertida" ? "Luva invertida (contra o fluxo): registre o motivo em Propriedades." : (u === "bolsa" ? "Junta pela bolsa do próprio tubo (a luva saiu do quantitativo)." : "Junta com luva."));
return true;
},
itensMenu: function (t) {
var u = b(), v = this, w = t && t.uid ? String(t.uid).replace(/^edit:/, "") : ""; if (!u || !w) return [];
var x = this.infoCaminho(w);
if (x && x.ok) return ["teto", "parede"].map(function (z) { return { id: "ele-caminho-" + z, rotulo: ((x.onde === "parede" ? "parede" : "teto") === z ? "✓ " : "") + "Caminho: " + v._nomeCaminho(z), fn: function () { v.trocarCaminho(w, z); } }; });
var y = this.juntaDoUid(w); if (!y) return [];
return Object.keys(u.JUNTAS).map(function (z) { return { id: "inst-junta-" + z, rotulo: (z === y.junta ? "✓ " : "") + "Junta: " + u.JUNTAS[z], fn: function () { v.mudarJunta(y, z, null); } }; });
},
abrirPainel: function () {
var t = this._G; if (t && t._bimAbrirPainel) t._bimAbrirPainel("inst");
this.renderPainel();
},
renderPainel: function () {
var t = document.getElementById("bim-inst-corpo"); if (!t) return;
var u = b(), v = c(), w = v && v.editarEstado ? v.editarEstado() : null;
if (!u || !w) { t.innerHTML = '<p class="muted">Abra o BIM para ver as instalações.</p>'; return; }
var x = u.qto(w.estado, v.familiaAvaliar), y = "";
function z(E) {
if (E.sinapi.status === "ok" && E.sinapi.insumo) return '<span title="' + d(E.sinapi.descricao + " — " + (E.sinapi.observacao || "")) + '">' + d(E.sinapi.codigo) + " (insumo" + (E.moFalta ? "; instalação pendente" : " + MO análoga") + ")</span>";
if (E.sinapi.status !== "ok" && E.mercado && E.mercado.valor > 0) return '<span title="' + d((E.mercado.textoLongo || E.mercado.texto || "") + (E.moDe ? "; instalação: mão de obra da composição " + E.moDe.codigo + " (" + E.moDe.observacao + ")" : (E.moFalta ? "; PENDÊNCIA: " + E.moFalta : ""))) + '">ref. de mercado' + (E.mercado.nFontes === 1 ? " (1 fonte — conferir)" : "") + (E.moFalta ? " (instalação pendente)" : "") + "</span>";
return E.sinapi.status === "ok" ? '<span title="' + d(E.sinapi.descricao) + '">' + d(E.sinapi.codigo) + "</span>" : '<span class="muted" title="' + d(E.sinapi.motivo) + '">pendente</span>'; }
function A(E) { return '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' + u.SISTEMAS[E].cor + ';margin-right:5px"></span>'; }
y += '<div data-inst="resumo" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
x.porSistema.forEach(function (E) { y += '<div style="border:1px solid rgba(127,127,127,.35);border-radius:9px;padding:6px 9px;font-size:12px">' + A(E.sistema) + "<b>" + d(E.nome) + "</b><br>" + e(E.metros, 2) + " m · " + E.conexoes + " conexões" + (E.pecas ? " · " + E.pecas + " peças" : "") + "</div>"; });
if (!x.porSistema.length) y += '<p class="muted" style="font-size:12.5px">Nada modelado ainda. Use Tubo, Aparelho ou Eletroduto na aba Instalações.</p>';
y += "</div>";
if (x.tubos.length) {
y += '<b>Tubos por sistema, material e DN</b><table class="tbl" data-inst="tubos" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Sistema</th><th>Material</th><th>DN</th><th>Aplicação</th><th>Metros</th><th>SINAPI</th></tr></thead><tbody>';
x.tubos.forEach(function (E) {
var F = u.MATERIAIS[E.material], G = (u.APLICACOES[u.SISTEMAS[E.sistema].grupo] || {})[E.aplicacao] || E.aplicacao;
y += "<tr><td>" + A(E.sistema) + d(u.SISTEMAS[E.sistema].abrev) + "</td><td>" + d(F.nome) + (E.pn ? " PN" + d(E.pn) : "") + "</td><td>" + (F.secao === "retangular" ? Math.round(E.larg * 100) + "×" + Math.round(E.alt * 100) : E.dn) +
"</td><td>" + d(G) + "</td><td>" + e(E.metros, 2) + (E.unidade === "m2" ? " (" + e(E.quantidade, 2) + " m²)" : "") + "</td><td>" + z(E) + "</td></tr>";
});
y += "</tbody></table>";
}
if (x.conexoes.length) {
y += '<b>Conexões (automáticas)</b><table class="tbl" data-inst="conexoes" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Conexão</th><th>Material</th><th>DN</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
x.conexoes.forEach(function (E) { y += "<tr><td>" + A(E.sistema) + d(E.nome) + "</td><td>" + d((u.MATERIAIS[E.material] || {}).nome || E.material) + "</td><td>" + E.dn + (E.dn2 ? " × " + E.dn2 : "") + "</td><td>" + E.n + "</td><td>" + z(E) + "</td></tr>"; });
y += "</tbody></table>";
}
if (x.pecas.length) {
y += '<b>Peças</b><table class="tbl" data-inst="pecas" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Peça</th><th>Sistema</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
x.pecas.forEach(function (E) { y += "<tr><td>" + d(E.nome) + (E.dn && E.dn !== "-" ? " " + d(E.dn.replace(/x/g, "×")) : "") + "</td><td>" + A(E.sistema) + d(u.SISTEMAS[E.sistema].abrev) + "</td><td>" + E.n + "</td><td>" + z(E) + "</td></tr>"; });
y += "</tbody></table>";
}
y += '<p style="font-size:12px;margin:4px 0">' + x.ligacoes + " ligação(ões) em aparelho ou peça · " + x.pontasLivres + " ponta(s) livre(s)" + (x.conectoresLivres ? " · " + x.conectoresLivres + " ponto(s) de aparelho sem tubo" : "") + "</p>";
if (x.avisos.length) y += '<div data-inst="avisos" style="font-size:12px;color:var(--amarelo,#b45309)"><b>Avisos (' + x.avisos.length + ")</b><ul style=\"margin:4px 0;padding-left:18px\">" + x.avisos.slice(0, 30).map(function (E) { return "<li>" + d(E) + "</li>"; }).join("") + "</ul></div>";
y += '<p class="muted" style="font-size:11.5px">Sem composição SINAPI, a peça fica pendente e entra em "Fora do orçamento" no Orçamento do modelo. Cores: água fria azul, água quente vermelha, esgoto verde, ventilação cinza, pluvial lilás, eletroduto amarelo, caixa elétrica laranja, duto cinza-azulado.</p>' +
'<div style="display:flex;gap:6px;justify-content:flex-end"><button class="btn sm" data-inst="atualizar">Atualizar</button><button class="btn sm primary" data-inst="orc">Orçamento do modelo</button></div>';
y += this.htmlP12(w, x);
t.innerHTML = y;
var B = !!(a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro());
if (B && !a.HidCalcUI && a.Carregar && Carregar.temGrupo && Carregar.temGrupo("hidro")) {
var C = this;
Carregar.grupo("hidro").then(function () { if (a.HidCalcUI) C.renderPainel(); }, function () {});
}
try { if (B && a.HidCalcUI && HidCalcUI.montar) HidCalcUI.montar(t); } catch (E) {}
try { if (B && a.ClimCalcUI && ClimCalcUI.montar) ClimCalcUI.montar(t); } catch (E) {}
var D = this;
t.onclick = function (E) {
var F = E.target.closest ? E.target.closest("[data-inst]") : null; if (!F) return;
var G = F.getAttribute("data-inst");
if (D.cliquePainelP12(G, F)) return;
if (G === "atualizar") D.renderPainel();
else if (G === "orc") { var H = D._G; if (H && H._bimAbrirPainel) { H._bimAbrirPainel("orcmod"); if (a.OrcModeloUI) OrcModeloUI.renderPainel(); } }
};
this._ultimoQto = x;
},
aoMudarModelo: function () {
var t = document.getElementById("bim-inst"), u = this;
clearTimeout(this._t);
this._t = setTimeout(function () {
if (t && t.style.display !== "none") u.renderPainel();
try {
var v = a.BimShell && BimShell._estado ? BimShell._estado.props : null;
if (v && v.uid && !v.bp1 && u.ehInst(v.uid)) { var w = u.props(v.uid); BimShell.pintarProps(w); }
} catch (x) {}
}, 150);
}
};
q(s);
r(s);
s.registrarFita();
try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", s._teclaLigacao, true); } catch (t) {}
try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", s._teclaEspaco, true); } catch (t) {}
if (typeof window !== "undefined" && window.addEventListener && typeof document !== "undefined") window.addEventListener("keydown", s._teclaCaminho, true);
if (typeof window !== "undefined" && window.addEventListener && typeof document !== "undefined") window.addEventListener("keydown", s._teclaCorte, true);
a.BimInstUI = s;
s.aliviarCache = function () {
var t = this._geoCache, u = 0; if (!t || !t.m) return 0;
t.m.forEach(function (v, w) { if (v.ger < t.ger) { try { v.g.dispose(); } catch (x) {} t.m.delete(w); u++; } });
return u;
};
try { if (a.addEventListener) a.addEventListener("orcapro:memoria-alta", function () { try { s.aliviarCache(); } catch (t) {} }); } catch (t) {}
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
