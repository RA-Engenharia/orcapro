/*RA:3f2f9ae4e199d0a0ee23225275b95e10:a96cc64a91ac63625b4468b86a1b1a03*/
(function (a) {
"use strict";
var b = 1;
var c = 2400000;
function d(F) { var G = {}; F.split(" ").forEach(function (H) { if (H) G[H] = 1; }); return G; }
var e = d("criar mover apagar familia instancia volume volBool volEmpurrar volProps cobertura apagarIfc eixo renomear furo ajustar ajustarTipo marcar " +
"unirGeometria desunirGeometria alternarUniao vinculoPonta vinculoDesatualizar elevar forro fases grupo opcoes topossolido subregiao plataforma divisa " +
"implantacao compTerreno rotuloCurvas telhado borda fundacao ambiente ajustarAmbiente separador delimitar ambienteRegra trecho peca instAlterar instOpcao " +
"instPrumada instRef instSistema ligEletrica acessorio armadura graute grupomovel hidNivel metal metalcriar metalLigBiblio metalLigConfig pintar " +
"removerPintura piscinaDeriv precisao rodape travaAlinhar vinculos dividir dividirFace escala esticar fixar matriz transformar rufo calha condutor platibanda lote");
var f = d("op id ids tipo tipoId famId caixa b2 rotulo funcao servico kit kitParte kitAss kitTipo amb ambParte ambInfo deFamilia prof x y z x0 y0 z0 x1 y1 z1 cx cy cz a b c d e k t u v i j m n p q s w h H L A E " +
"dx dy dz bx bz sistema material dn dn2 nome nomeSistema comprimento altura largura espessura profundidade diametro raio secao contorno ponto pontos pos furo furos " +
"p1 p2 area volume rotX rotY rotZ giro inclinacao inclinacaoMinPct inclinacaoPartidaPct inclinacoes declividade declividadePct declividade_pct caimento " +
"categoria cat ifc ifcPre forma modo perfil perfilTerca topo base nivel nivelId nivelBase nivelSup deslocBase deslocSuperior deslocTopo deslocNivel deslocNivelEf " +
"restricaoSuperior alturaNaoConectada elevacao cota cotaTopo cotaTerreno cotaFundo cotaInicial cotaPontaEstacas terreno lado lados face faces linha linhas " +
"ang angulo eixo dir normal offset sobrepor recuo balanco beiral beirais cumeeira espigao rincao agua aguas nAguas telhado pacote borda tipoBorda tipoForro tipoFundacao tipoParede tipoLaje tipoPiso " +
"tipoTelhado tipoFrio tipoCaixa tipoComp tipoNomeado tipoDado escopo grupo unidade fechada arco arcos curva vertices aresta arestas camada camadas segs segmentos " +
"regiao area1 areaFuros perimetro inicio fim ate de motivo aplicacao forroId topoId ambiente ambienteId delimita delimitaAmbiente separador rodape pintar pinturas cor cores " +
"revests revest juntaCanto juntaIni juntaFim juntaDe linhaLoc virar uniao unir anexarTopo anexarTelhado anexarParedes inverterFaces divFaces fixo fixos travado trava " +
"estrut rampa escada guarda corte calc medidas blocosPlanta blocos fiada fiadas amarracao graute armadura arm bitola recobrimento " +
"host inst params campos valores parametros formula valor padrao opcoes campo chave ref novo novoId acessorio peca pecaIni pecaFim paredeId ferramenta " +
"trecho trechos ramo ramos prumada prumadas shaft bar barParte rede redeParte saidaLivre continua transpLado sec faseCriada faseDemolida demolicao reforma fases lista renomear " +
"pisoManter opcaoProjeto conjunto acao principal membros dx0 copia novos itens vinculos vinculoSolto solto ponta ligacao ligEletrica condutores luz interruptor tomada " +
"nichos abertura peitoril partidoIni partidoFim entrada saida bocais modelo variante serie fabricante produto linhaProduto acabamento louca metal " +
"isolamento sifao grelha tampa prolongador aplicacaoAuto cotaAuto nivelAuto alturaAuto anexarTopoAuto ajuste origem ops " +
"kg pesoKg massa calcMadeira calcMadeiraV1 wfEspac wfPregoBorda wfOsbE wfCanto apoios apoio espApoio espTerca vao rufoCapa rufoCapaAtivo contraRufo contraRufoAtivo " +
"contraFeito calhas passantes livre seq ordem faixas largurasCalha folga folgaCalha nEstacas comprimentoEstaca espacamento lastro taxaAco taxaAcoEstaca fck base2 " +
"alturaBase larguraTopo comprimentoTopo diametroEf estacas receita talude aterro contorno3 passoCurvas curvas cotas divisa sub subregioes plataforma");
var g = d("inst params campos valores restricoes renomear demolicao cores pinturas parametrosInst mapa vals porFace faces");
var h = /(preco|custo|bdi|venda|lucro|desconto|imposto|cliente|contrat|orcament|orcar|cotac|fornecedor|sinapi|sicro|composic|insumo|servicos|codorc|codigo|quantitativo|telefone|^fone|celular|e_?mail|cpf|cnpj|endereco|^cep$|autor|usuario|responsavel|licenca|senha|token|comentario|observac|^obs|descricao|pedido|^texto|^nota|notas|assinatura|^dono|proprietario|^valor(total|unit|venda|custo|r)|dataurl|^foto|^logo)/;
function i(F) { return String(F).normalize ? String(F).normalize("NFD").replace(/[\u0300-\u036f]/g, "") : String(F); }
function j(F) { return h.test(i(F).toLowerCase()); }
function k(F) { return /R\$\s*\d/.test(F) || /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(F) || /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/.test(F) || /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/.test(F) || /^data:/i.test(F); }
function l(F, G, H, I) {
if (F === null || typeof F === "boolean") return F;
if (typeof F === "number") return isFinite(F) ? F : null;
if (typeof F === "string") { if (k(F)) { H.textos = (H.textos || 0) + 1; return undefined; } return F.length > 60000 ? undefined : F; }
if (I > 12 || typeof F !== "object") return undefined;
if (Array.isArray(F)) { var J = []; for (var K = 0; K < F.length; K++) { var L = l(F[K], G, H, I + 1); J.push(L === undefined ? null : L); } return J; }
if ((typeof F.campo === "string" && j(F.campo)) || (typeof F.param === "string" && j(F.param))) { H.objetos = (H.objetos || 0) + 1; return undefined; }
var M = {};
Object.keys(F).forEach(function (N) {
if (j(N)) { H[N] = (H[N] || 0) + 1; return; }
if (!G && !f[N] && !g[N] && !/^\d+$/.test(N)) { H[N] = (H[N] || 0) + 1; return; }
var O = l(F[N], G || !!g[N], H, I + 1);
if (O !== undefined) M[N] = O;
});
return M;
}
function m(F, G) {
var H = [];
(Array.isArray(F) ? F : []).forEach(function (I) {
if (!I || !e[I.op]) { if (I && I.op) G["op:" + I.op] = (G["op:" + I.op] || 0) + 1; return; }
if (I.op === "lote") {
var J = m(I.ops, G);
if (J.length) { var K = { op: "lote", id: I.id, ops: J }; if (typeof I.origem === "string") K.origem = I.origem.slice(0, 20); H.push(K); }
return;
}
var L = l(I, false, G, 0);
if (L) H.push(L);
});
return H;
}
var n = d("id nome categoria hospedagem sistemas tipos parametros abertura solidos conectores partesMoveis geometria cortaPiso faceParede mep mob previa versao unidade");
function o(F, G, H) {
if (typeof F === "string") { G[F] = 1; return G; }
if (!F || typeof F !== "object" || H > 12) return G;
Object.keys(F).forEach(function (I) { o(F[I], G, H + 1); });
return G;
}
function p(F, G) {
var H = {};
Object.keys(F).forEach(function (I) {
if (!n[I]) return;
var J = l(F[I], true, G, 1);
if (J !== undefined) H[I] = J;
});
if (Array.isArray(H.parametros)) H.parametros = H.parametros.filter(function (I) { return I && typeof I.nome === "string" && !j(I.nome); });
return H;
}
function q(F, G, H) {
var I = o(F, {}, 0), J = [], K = true, L = {}, M = [];
var N = (Array.isArray(G) ? G : []).filter(function (O) { return O && typeof O.id === "string"; });
while (K) {
K = false;
N.forEach(function (O) {
if (L[O.id] || !I[O.id]) return;
L[O.id] = 1; K = true;
if (O.importada) { M.push(O.nome || O.id); return; }
var P = p(O, H); J.push(P); o(P, I, 0);
});
}
return { lista: J, importadas: M };
}
var r = ["id", "nome", "classe", "cor", "transparencia", "padraoSup", "corSup", "padraoCorte", "corCorte", "apBase", "apCor", "apRugosidade", "apMetalicidade", "apTransmissao", "apIor", "apClearcoat", "apClearcoatRug", "apRelevo", "apEscala", "massa"];
function s(F) {
return (Array.isArray(F) ? F : []).filter(Boolean).map(function (G) {
var H = {}; r.forEach(function (I) { var J = G[I]; if (typeof J === "number" && isFinite(J)) H[I] = J; else if (typeof J === "string" && !k(J)) H[I] = J.slice(0, 80); }); return H;
});
}
function t(F) {
return (Array.isArray(F) ? F : []).filter(function (G) { return G && G.id != null && isFinite(Number(G.elevacao)); }).map(function (G) { return { id: String(G.id), nome: String(G.nome == null ? "" : G.nome).slice(0, 60), elevacao: Number(G.elevacao) }; });
}
var u = ["agua_fria", "agua_quente", "esgoto", "pluvial", "gas", "incendio", "ventilacao", "outros"];
function v(F) { var G = {}; u.forEach(function (H) { if (F && /^#[0-9a-f]{6}$/i.test(F[H])) G[H] = F[H]; }); return G; }
function w(F) {
F = F || {};
var G = {}, H = m(F.ops, G);
if (!H.length) return { ok: false, motivo: "sem peça modelada no sistema", cortes: G, importadas: [] };
var I = q(H, F.familias, G);
if (I.importadas.length) return { ok: false, motivo: "usa família importada de arquivo (" + I.importadas.slice(0, 3).join(", ") + ")", cortes: G, importadas: I.importadas };
var J = { v: b, ops: H, fam: I.lista, niv: t(F.niveis), mat: s(F.materiais), cores: v(F.cores) };
if (typeof F.modeloId === "string" && F.modeloId) J.modeloId = F.modeloId.slice(0, 300);
var K = x(J);
if (K.length) return { ok: false, motivo: "o modelo tem campo que não pode sair (" + K.slice(0, 3).join(", ") + ")", cortes: G, importadas: [] };
return { ok: true, pacote: J, cortes: G, importadas: [] };
}
function x(F) {
var G = [];
(function H(I, J) {
if (typeof I === "string") { if (k(I)) G.push(J + " (texto)"); return; }
if (!I || typeof I !== "object") return;
Object.keys(I).forEach(function (K) {
if (!Array.isArray(I) && j(K)) G.push(J + "." + K);
H(I[K], J + "." + K);
});
})(F, "$");
return G;
}
function y(F) { return !!(F && F.v === b && Array.isArray(F.ops) && F.ops.length && Array.isArray(F.fam) && Array.isArray(F.niv)); }
function z(F) { var G = "", H; for (H = 0; H < F.length; H += 0x8000) G += String.fromCharCode.apply(null, F.subarray(H, H + 0x8000)); return a.btoa(G); }
function A(F) { var G = a.atob(F), H = new Uint8Array(G.length), I; for (I = 0; I < G.length; I++) H[I] = G.charCodeAt(I); return H; }
function B(F, G) {
var H = new G("gzip");
return new a.Response(new a.Blob([F]).stream().pipeThrough(H)).arrayBuffer().then(function (I) { return new Uint8Array(I); });
}
function C(F, G) {
var H = JSON.stringify(F);
if (H.length < 200000 || !a.CompressionStream) { G(H.length <= c ? { v: b, pacote: F, n: H.length } : null); return; }
B(new a.TextEncoder().encode(H), a.CompressionStream).then(function (I) {
var J = z(I); G(J.length <= c ? { v: b, gz: J, n: H.length } : null);
}, function () { G(null); });
}
function D(F, G) {
if (!F || F.v !== b) { G(null, "versão do modelo nativo desconhecida"); return; }
if (F.pacote) { G(y(F.pacote) ? F.pacote : null, y(F.pacote) ? "" : "pacote incompleto"); return; }
if (!F.gz || !a.DecompressionStream) { G(null, "este navegador não abre o modelo completo"); return; }
var H; try { H = A(F.gz); } catch (I) { G(null, "pacote corrompido"); return; }
B(H, a.DecompressionStream).then(function (I) {
var J = null; try { J = JSON.parse(new a.TextDecoder().decode(I)); } catch (K) {}
G(y(J) ? J : null, y(J) ? "" : "pacote corrompido");
}, function () { G(null, "pacote corrompido"); });
}
var E = { VERSAO: b, MAX_PACOTE: c, montar: w, dinheiro: x, campoProibido: j, limpar: l, forma: y, compactar: C, abrir: D };
a.RvNativo = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
