/*RA:726f87b2b1f77ea66d1d757a10b836b6:418bc6205d6651278162a28f063dd118*/
(function (a) {
"use strict";
function b(x, y) {
if (a[x]) return a[x];
if (typeof require === "function") { try { return require(y); } catch (z) {} }
return null;
}
function c(x) { return Array.isArray(x) ? x : []; }
function d(x) { var y = Number(x); return x !== null && x !== "" && x !== undefined && isFinite(y) ? y : null; }
function e(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
function f(x) { return Math.round(x * 10000) / 10000; }
function g(x, y) { return x == null || !isFinite(x) ? "—" : x.toFixed(y == null ? 1 : y).replace(".", ","); }
var h = 1e-6;
function i(x, y) {
var z = false, A = c(y).length;
for (var B = 0, C = A - 1; B < A; C = B++) {
var D = y[B], E = y[C];
if (((D.z > x.z) !== (E.z > x.z)) && (x.x < (E.x - D.x) * (x.z - D.z) / (E.z - D.z) + D.x)) z = !z;
}
return z;
}
function j(x) {
var y = 0, z = 0, A = 0, B = c(x).length;
for (var C = 0, D = B - 1; C < B; D = C++) { var E = x[D].x * x[C].z - x[C].x * x[D].z; y += E; z += (x[D].x + x[C].x) * E; A += (x[D].z + x[C].z) * E; }
if (Math.abs(y) < h) { var F = 0, G = 0; x.forEach(function (H) { F += H.x; G += H.z; }); return { x: F / (B || 1), z: G / (B || 1) }; }
return { x: z / (3 * y), z: A / (3 * y) };
}
function k(x, y) {
if (c(x.contorno).length >= 3) return i(y, x.contorno);
var z = y.x - d(x.cx), A = y.z - d(x.cz), B = d(x.rotY) || 0;
var C = z * Math.cos(B) - A * Math.sin(B), D = z * Math.sin(B) + A * Math.cos(B);
return Math.abs(C) <= (d(x.comprimento) || 0) / 2 && Math.abs(D) <= (d(x.espessura) || 0) / 2;
}
var l = [["banheiro", /banh|wc|lavabo|sanit/i], ["dormitorio", /quarto|dormit|su[ií]te/i], ["cozinha", /cozinha|copa/i],
["servico", /servi[cç]o|lavand|[áa]rea t[ée]c/i], ["circulacao", /circula|corredor|hall|escada/i], ["reuniao", /reuni[ãa]o/i],
["escritorio", /escrit|office|consult|est[uú]dio/i], ["loja", /loja|venda/i], ["garagem", /garag/i], ["sala", /sala|estar|jantar|living|tv/i]];
var m = 30;
var n = 50;
var o = "divergencia_carga:";
function p(x) { for (var y = 0; y < l.length; y++) if (l[y][1].test(x || "")) return l[y][0]; return "outro"; }
function q(x, y, z) {
x = x || {}; z = z || {};
var A = b("ClimCarga", "./climcarga.js"), B = b("FamiliasRA", "./familiasra.js");
var C = c(x.ambientes).filter(function (I) { return I.calc && d(I.calc.area) > 0 && c(I.calc.contorno).length >= 3; });
var D = {}, E = [];
c(x.caixas).forEach(function (I) { if (I.tipo === "parede") D[I.id] = I; else if (I.tipo === "laje") E.push(I); });
var F = d(z.anguloNorte) != null ? d(z.anguloNorte) : d(x.terreno && x.terreno.implantacao && x.terreno.implantacao.anguloNorte) || 0;
var G = {};
C.forEach(function (I) { c(I.calc.lados).forEach(function (J) { if (J.fonte && J.fonte.tipo === "parede") { (G[J.fonte.id] = G[J.fonte.id] || {})[I.id] = 1; } }); });
var H = {};
c(x.familias).forEach(function (I) {
if (!I.host || I.host.id == null) return;
var J = null; try { J = typeof y === "function" ? y(I.famId, I.tipoId, I.inst || {}) : null; } catch (L) { J = null; }
var K = (J && J.categoria) || (B && B.obter && (B.obter(I.famId) || {}).categoria) || (/janela/i.test(I.famId || "") ? "janela" : "");
if (K !== "janela" || !J || !J.abertura) return;
(H[I.host.id] = H[I.host.id] || []).push({ id: I.id, largura: d(J.abertura.largura), altura: d(J.abertura.altura), vidro: (I.inst || {}).Material_vidro || "" });
});
return C.map(function (I) {
var J = I.calc, K = j(J.contorno), L = d(J.altura), M = d(J.base) || 0;
var N = {};
c(J.lados).forEach(function (X) {
if (!X.fonte || X.fonte.tipo !== "parede") return;
var Y = X.x1 - X.x0, Z = X.z1 - X.z0, _ = Math.sqrt(Y * Y + Z * Z); if (_ < h) return;
var $ = N[X.fonte.id] = N[X.fonte.id] || { id: X.fonte.id, comprimento_m: 0, maior: null };
$.comprimento_m += _; if (!$.maior || _ > $.maior.L) $.maior = { L: _, l: X };
});
var O = [], P = [];
Object.keys(N).forEach(function (X) {
var Y = N[X], Z = Y.maior.l, _ = Z.x1 - Z.x0, $ = Z.z1 - Z.z0, aa = Y.maior.L;
var ba = { x: $ / aa, z: -_ / aa }, ca = (Z.x0 + Z.x1) / 2, da = (Z.z0 + Z.z1) / 2;
if (ba.x * (ca - K.x) + ba.z * (da - K.z) < 0) ba = { x: -ba.x, z: -ba.z };
var ea = A.azimute(ba.x, ba.z, F), fa = Object.keys(G[X] || {}).length === 1, ga = D[X] || {};
var ha = L != null ? Y.comprimento_m * L : null, ia = 0;
if (fa) c(H[X]).forEach(function (ja) {
if (ja.largura == null || ja.altura == null) return;
var ka = ja.largura * ja.altura; ia += ka;
P.push({ id: ja.id, parede: X, orientacao: A.setor(ea), azimute: f(ea), area_m2: f(ka), altura_m: f(ja.altura), tipo: null, fatorSolar: null, U: null });
});
O.push({ id: X, externa: fa, azimute: f(ea), orientacao: A.setor(ea), comprimento_m: f(Y.comprimento_m), area_m2: ha == null ? null : f(ha),
areaLiquida_m2: ha == null ? null : f(Math.max(0, ha - ia)), espessura_m: d(ga.espessura), tipo: null, U: null,
p0: { x: Z.x0, z: Z.z0 }, p1: { x: Z.x1, z: Z.z1 }, normal: { x: f(ba.x), z: f(ba.z) } });
});
var Q = c(x.forros).filter(function (X) { return X.ambienteId === I.id; })[0], R = { existe: false, cota_m: null, plenum_m: null };
if (Q) {
var S = d(Q.cota) + (d(Q.espessura) || 0), T = null;
E.forEach(function (X) { var Y = d(X.cy) - (d(X.altura) || 0) / 2; if (Y > S + h && k(X, K) && (T == null || Y < T)) T = Y; });
R = { existe: true, id: Q.id, cota_m: d(Q.cota), espessura_m: d(Q.espessura), plenum_m: T == null ? null : f(T - S) };
}
var U = d(J.topo), V = C.some(function (X) { return X !== I && d(X.calc.base) >= (U == null ? M : U) - h && i(K, X.calc.contorno); });
var W = E.some(function (X) { return d(X.cy) - (d(X.altura) || 0) / 2 >= (U == null ? M : U) - h && k(X, K); });
return { id: I.id, nome: I.nome || ("Ambiente " + I.id), uso: p(I.nome || I.ocupacao), pavimento: I.nivelId || J.nivelNome || "", cota_m: M, peDireito_m: L,
area_m2: f(d(J.area)), volume_m3: d(J.volume), centro: { x: f(K.x), y: M, z: f(K.z) }, contorno: J.contorno,
paredes: O, vidros: P, cobertura: V ? null : { area_m2: f(d(J.area)), tipo: W ? "laje" : "telhado" }, forro: R,
pessoas: null, atividade: null, aparelhos: null, iluminacao_W: null, equipamentos_W: null, climatizar: null, solForte: null, camas: [], sofas: [] };
});
}
function r(x, y) {
if (!y) return x;
return x.map(function (z) {
var A = y[z.id]; if (!A) return z;
var B = e(z);
["uso", "pessoas", "atividade", "aparelhos", "iluminacao_W", "equipamentos_W", "climatizar", "solForte", "camas", "sofas", "nome"].forEach(function (C) { if (A[C] !== undefined) B[C] = A[C]; });
if (A.paredes) B.paredes.forEach(function (C) { var D = A.paredes[C.id]; if (D) ["tipo", "U", "superficie", "alfa", "eps", "amortecimento"].forEach(function (E) { if (D[E] !== undefined) C[E] = D[E]; }); });
if (A.vidros) B.vidros.forEach(function (C) { var D = A.vidros[C.id]; if (D) ["tipo", "fatorSolar", "U", "beiral", "altura_m"].forEach(function (E) { if (D[E] !== undefined) C[E] = D[E]; }); });
if (A.cobertura && B.cobertura) ["tipo", "U", "superficie", "alfa", "eps", "amortecimento", "inclinacao_graus", "azimute"].forEach(function (C) { if (A.cobertura[C] !== undefined) B.cobertura[C] = A.cobertura[C]; });
return B;
});
}
function s(x) {
return c(x && x.instalacoes && x.instalacoes.pecas).filter(function (y) { return y.sistema === "esgoto" || y.sistema === "pluvial"; })
.map(function (y) { return { id: y.id, tipo: y.sistema, x: d(y.x), y: d(y.y), z: d(y.z) }; });
}
var t = { hiwall: "ra-clim-evap-hiwall", pisoteto: "ra-clim-evap-pisoteto", cassete: "ra-clim-evap-cassete", duto: "ra-clim-evap-duto", janela: "ra-clim-janela",
condensadora: "ra-clim-condensadora", condensadora_multi: "ra-clim-condensadora-multi", suporte: "ra-clim-suporte-condensadora",
bomba: "ra-clim-bomba-dreno", sifao: "ra-clim-sifao-dreno" };
function u(x) { return { x: f(x.x), y: f(x.y), z: f(x.z) }; }
function v(x) {
var y = b("HidNormas", "./hidnormas.js"), z = b("ClimCarga", "./climcarga.js"), A = b("ClimSistema", "./climsistema.js");
var B = b("ClimEquip", "./climequip.js"), C = b("ClimLocal", "./climlocal.js"), D = b("ClimRede", "./climrede.js"), E = b("BimInst", "./biminst.js"), F = b("FamiliasRA", "./familiasra.js"), G = b("ClimFamilias", "./climfamilias.js");
x = x || {};
var H = x.modelo || {}, I = H.estado || {}, J = x.preferencias || {}, K = x.opcoes || {};
var L = y.contexto();
var M = { versao: 1, ok: false, fixture: !!L.fixture, aplicavel: false, normas: [], premissas: [], condicoes: null, ambientes: [], centrais: [],
verificacoes: [], avisos: [], pendencias: [], ops: [], opsDesfazer: [], opsJaAceitas: [], requisitos: [], resumo: null };
function N(Ea, Fa, Ga, Ha) { M.avisos.push({ id: "cl-" + M.avisos.length, sistema: "clim", gravidade: Ea, texto: Fa, elementos: Ga || [], corrigir: Ha || null }); }
function O(Ea) { Ea.id = "clv-" + M.verificacoes.length; Ea.sistema = "clim"; M.verificacoes.push(Ea); }
function P(Ea) {
var Fa = c(x.confirmacoesRT).filter(function (Ja) { return Ja && String(Ja.item || "").split(/\s+/)[0] === Ea; })[0];
if (!Fa) return null;
var Ga = String(Fa.justificativa == null ? "" : Fa.justificativa).trim(), Ha = String(Fa.responsavel == null ? "" : Fa.responsavel).trim();
if (!Ga || !Ha) { N("aviso", "confirmação " + Ea + " incompleta (" + (!Ha ? "sem responsável" : "sem justificativa") + "): continua pendente", [], { texto: "preencher justificativa e responsável (nome / CREA) em confirmacoesRT" }); return null; }
var Ia = Ea + " confirmado pelo RT " + Ha;
if (!M.premissas.some(function (Ja) { return Ja.item === Ia; })) M.premissas.push({ item: Ia, valor: Ia + ": " + Ga, origem: "confirmacao_rt" });
return { justificativa: Ga, responsavel: Ha };
}
var Q = Array.isArray(x.ambientes) ? e(x.ambientes) : q(I, H.avaliarFam, { anguloNorte: x.local && x.local.anguloNorte });
if (!Array.isArray(x.ambientes)) Q = r(Q, x.ambientes);
if (!Q.length) N("erro", "nenhum ambiente delimitado no modelo: a climatização é calculada por ambiente", [], { texto: "criar os ambientes (Arquitetura › Ambiente) e conferir que estão delimitados" });
var R = z.condicoes(x.local, x.interno, L, { edificacao: x.edificacao });
M.condicoes = { externa: R.externa, interna: R.interna };
R.premissas.forEach(function (Ea) { M.premissas.push(Ea); });
c(R.verificacoes).forEach(function (Ea) { O(e(Ea)); if (Ea.status === "reprovado") N("erro", Ea.nome + ": " + Ea.passos.join("; "), [], { texto: "usar o percentil 0,4 % (entrada.local.percentil = \"04\") ou desmarcar 'projeto crítico'" }); });
if (R.externa) M.premissas.push({ item: "condições externas", valor: R.externa.declaracao + " — " + (R.externa.cidade || R.externa.estacao) + ": TBS " + g(R.externa.tbs_C) + " °C / TBU " + g(R.externa.tbu_C) + " °C (" + R.externa.percentil + " %)", origem: "norma", fonte: R.externa.fonte });
else N("aviso", "cidade/estação climática não informada ou fora da tabela: a carga por componentes fica pendente", [], { texto: "escolher a estação mais próxima em Clima › Local (" + ((y.tabela("cl.condicoes_externas_mg_ashrae_tmyx") || { linhas: [] }).linhas.map(function (Ea) { return Ea.estacao; }).join(", ")) + ")" });
M.premissas.push({ item: "paredes internas", valor: "sem troca de calor entre ambientes (mesma temperatura); parede externa = parede que delimita um só ambiente", origem: "padrao_motor" });
M.premissas.push({ item: "janelas", valor: "área de vidro = vão inteiro (largura × altura), sem descontar caixilho; portas tratadas como parede", origem: "padrao_motor" });
var S = B.catalogo(x.catalogo), T = B.conjuntos(S);
if (!T.length) { N("aviso", "catálogo de climatização não carregado: nenhum equipamento a escolher", [], { texto: "gerar o catálogo com tools/gerar-hid-catalogo.js --clima (ou passar entrada.catalogo)" }); L.pendencia("catalogo.clim", "catálogo de climatização não carregado", "equipamentos"); }
var U = {}, V = {}, W = {};
var X = { arExterno: K.arExterno === true ? true : (K.arExterno === false ? false : "auto"), edificacao: x.edificacao, tipoResidencia: K.tipoResidencia,
repetitivo: K.repetitivo, metodoResidencial: K.metodoResidencial, renovacao_m3h_m2: K.renovacao_m3h_m2 };
Q.forEach(function (Ea) {
var Fa = { id: Ea.id, nome: Ea.nome, uso: Ea.uso, area_m2: Ea.area_m2, climatizar: A.climatiza(Ea), carga: null, solucoes: [], escolha: null };
if (Fa.climatizar) {
var Ga = z.calcular(Ea, R, L, X); U[Ea.id] = Ga; Fa.carga = Ga;
c(Ga.rapida.naoUsadas).forEach(function (Qa) { W[Qa.chave] = Qa; });
c(Ga.premissas).forEach(function (Qa) { if (!M.premissas.some(function (Ra) { return Ra.item === Qa.item; })) M.premissas.push(Qa); });
c(Ga.alertas).forEach(function (Qa) { N("aviso", Ea.nome + ": " + Qa.texto, [Ea.id], { texto: "informar a fonte do amortecimento (cálculo pela NBR 15220-2 ou ficha do sistema construtivo) em ambientes." + Ea.id + ".paredes/cobertura.amortecimento.fonte" }); });
var Ha = Ga.metodo === "nbr16655_3", Ia = Ha ? Ga.nbr16655.total_BTUh : Ga.total_BTUh, Ja = Ha ? Ga.nbr16655.status : Ga.status;
var Ka = Ja === "ok" && Ga.rapida.maior_BTUh > 0 && Ia < Ga.rapida.maior_BTUh * n / 100;
var La = Ka ? P(o + Ea.id) : null;
var Ma = Ka && !La && !Ha ? "pendente" : Ga.status, Na = Ha && Ka && !La ? "pendente" : (Ga.nbr16655 ? Ga.nbr16655.status : null);
if (Ga.nbr16655) {
var Oa = Ga.nbr16655;
O({ alvo: Ea.id, nome: "carga térmica pela NBR 16655-3 (" + Ea.nome + ")" + (Ga.metodo === "nbr16655_3" ? "" : " — conferência"), valor: Oa.total_BTUh, limite: null, unidade: "BTU/h", eta: null,
ok: Na === "ok" ? true : null, status: Na, motivo: Ha && Ka ? (La ? "divergência alta confirmada pelo RT " + La.responsavel : "pendente de confirmação do RT (divergência alta × regra de fabricante)") : null, passos: Oa.componentes.map(function (Qa) { return Qa.tipo + ": " + Qa.passos.join("; "); }).concat(Oa.premissas), fonte: null });
c(Oa.alertas).forEach(function (Qa) { N("aviso", Ea.nome + ": " + Qa, [Ea.id], { texto: "confirmar a cidade de referência com o RT (entrada.local.cidade)" }); });
if (Oa.status !== "ok") N("aviso", Ea.nome + ": método da NBR 16655-3 PENDENTE (" + Oa.componentes.filter(function (Qa) { return Qa.status !== "ok"; }).map(function (Qa) { return Qa.pendencias.join(", "); }).join("; ") + ") — capacidade pelo método de conferência", [Ea.id],
{ texto: "informar no ambiente o que falta (pessoas, iluminacao_W, equipamentos16655 ou equipamentos_W)" });
}
O({ alvo: Ea.id, nome: "carga térmica por componentes (" + Ea.nome + ")" + (Ga.metodo === "nbr16655_3" ? " — conferência" : ""), valor: Ga.total_BTUh, limite: null, unidade: "BTU/h", eta: null,
ok: Ma === "ok" ? true : null, status: Ma, motivo: Ka && !Ha ? (La ? "divergência alta confirmada pelo RT " + La.responsavel : "pendente de confirmação do RT (divergência alta × regra de fabricante)") : null,
passos: Ga.componentes.map(function (Qa) { return Qa.tipo + ": " + Qa.passos.join("; "); }), fonte: null });
if (Ka) N(La ? "info" : "aviso", Ea.nome + ": divergência alta: " + (Ha ? "NBR 16655-3 " : "componentes ") + Ia + " BTU/h × regra " + Ga.rapida.maior_BTUh + " BTU/h (" + g(Ia / Ga.rapida.maior_BTUh * 100, 0) + " % da regra) — conferir ocupação (" + (Ga.pessoas == null ? "não informada" : Ga.pessoas + " pessoa(s)" + (Ga.pessoasOrigem === "fonte" ? ", estimada" : "")) + "), equipamentos e cargas internas" + (La ? " — confirmada pelo RT " + La.responsavel : ""), [Ea.id],
La ? null : { texto: "revisar a entrada do ambiente (pessoas, equipamentos_W, iluminacao_W) ou, se a carga está certa, confirmar em confirmacoesRT { item: \"" + o + Ea.id + "\", justificativa, responsavel }" });
else if (Ga.status === "ok" && Ga.rapida.divergencia_pct != null) N("info", Ea.nome + ": componentes " + Ga.total_BTUh + " BTU/h × regra de fabricante " + Ga.rapida.maior_BTUh + " BTU/h (" + (Ga.rapida.divergencia_pct > 0 ? "+" : "") + g(Ga.rapida.divergencia_pct) + " %)", [Ea.id], null);
if (Ga.parcial) N("aviso", Ea.nome + ": carga por componentes PENDENTE (" + Ga.pendencias.join(", ") + "); capacidade pela " + (Ga.base === "nbr16655_3" ? "NBR 16655-3" : (Ga.base === "regra_fabricante" ? "regra de fabricante" : "maior das duas")) + ": " + (Ga.requerida_BTUh == null ? "—" : Ga.requerida_BTUh + " BTU/h"), [Ea.id],
{ texto: Ga.metodoEnvoltoria === "dte" && Ga.pendencias.some(function (Qa) { return Qa === "cl.componentes.dte" || Qa === "cl.vidro.ganho_solar"; })
? "escolher em Clima › Local uma cidade com dado climático (" + ((b("ClimClima", "./climclima.js") || { estacoes: function () { return []; } }).estacoes().join(", ")) + ") — paredes, cobertura e vidros saem pela sol-ar; ou informar os U/fatores do RT"
: "informar ocupação/cargas do ambiente e completar os coeficientes (dados-fonte/hidro/normas — NBR 16655-3) ou os U/fatores do RT" });
if (Ga.solar) N("info", Ea.nome + ": pico da envoltória às " + Ga.solar.pico.hora + " h de " + Ga.solar.dia + "/" + Ga.solar.pico.mes + " (" + g(Ga.solar.pico.envoltoria_W, 0) + " W em paredes, cobertura e vidros, céu claro, " + Ga.solar.estacao + ")", [Ea.id], null);
}
var Pa = A.porAmbiente(Ea, U[Ea.id], T, { prioridade: J.prioridade, edificacao: x.edificacao }, L);
Fa.solucoes = Pa.solucoes; Fa.todas = Pa.todas;
if (Fa.climatizar && !Pa.solucoes.length) N("erro", Ea.nome + ": nenhuma solução viável (" + Pa.todas.map(function (Qa) { return Qa.nome + ": " + Qa.impedimentos.join("; "); }).join(" | ") + ")", [Ea.id],
{ texto: "solução central (multi-split/VRF) ou dividir a carga em duas evaporadoras" });
M.ambientes.push(Fa); V[Ea.id] = { amb: Ea, item: Fa };
});
Object.keys(W).forEach(function (Ea) { N("info", "fonte existente não usada na verificação rápida: " + W[Ea].motivo, [], { texto: "gerente: gravar a tabela Daikin como chave própria ou expor sub-tabela no leitor (CONTRATO-CLIMA §1.1)" }); });
M.centrais = A.centrais(Q, U, J, L, { simultaneidade: K.simultaneidade, edificacao: x.edificacao });
var Y = (J.central === "sim" || J.reduzirFachada === true) && M.centrais.length > 0;
var Z = c(x.destinosDreno).length ? x.destinosDreno : s(I);
var _ = Q.map(function (Ea) { return d(Ea.cota_m) || 0; }), $ = _.length ? Math.min.apply(null, _) : 0;
var aa = c(x.locaisCondensadora);
var ba = M.ops, ca = [];
function da(Ea) { ba.push(Ea); if (Ea.id != null) ca.push(Ea.id); }
function ea(Ea, Fa, Ga, Ha, Ia, Ja) {
Fa.forEach(function (Ka, La) { var Ma = { op: "trecho", id: Ea + "-" + La, sistema: Ga, material: Ha, p1: u(Ka.p1), p2: u(Ka.p2), aplicacao: Ka.aplicacao }; if (Ia != null) Ma.dn = Ia; else Ma.dnPendente = true;
Object.keys(Ja || {}).forEach(function (Na) { Ma[Na] = Ja[Na]; }); da(Ma); });
}
function fa(Ea, Fa) { return Ea.map(function (Ga) { return { p1: { x: Ga.p1.x + Fa.x, y: Ga.p1.y, z: Ga.p1.z + Fa.z }, p2: { x: Ga.p2.x + Fa.x, y: Ga.p2.y, z: Ga.p2.z + Fa.z }, aplicacao: Ga.aplicacao }; }); }
if (d(J.folga_pct) > 0) {
var ga = L.consulta(x.edificacao === "comercial" ? "cl.nbr16401_1.regras" : "cl.nbr16655_3.regras", { parametro: "sem_fator_seguranca" }, "texto", "folga sobre a carga");
O({ alvo: "preferencias", nome: "folga sobre a carga térmica", valor: d(J.folga_pct), limite: 0, unidade: "%", eta: null, ok: false, status: "reprovado",
passos: ["folga declarada de " + J.folga_pct + " %" + (ga.ok ? " — " + ga.valor + " (" + ga.linha.item + ")" : "")], fonte: ga.ok ? ga.fonte : null });
N("erro", "folga de " + J.folga_pct + " % sobre a carga: a norma manda escolher sem fator de segurança nem folga", [], { texto: "zerar preferencias.folga_pct" });
}
var ha = L.consulta("cl.nbr16655_1.requisitos", { parametro: "escopo_capacidade_max" }, "valor", "escopo da NBR 16655");
var ia = L.consulta("cl.nbr16655_1.requisitos", { parametro: "afastamento_parede_min" }, "valor", "afastamento da condensadora"), ja = ia.ok ? d(ia.valor) / 1000 : null;
var ka = [];
M.ambientes.forEach(function (Ea) {
if (!Ea.climatizar || !Ea.solucoes.length) return;
var Fa = V[Ea.id].amb, Ga = U[Fa.id];
var Ha = x.escolhas && x.escolhas[Ea.id], Ia = Ea.solucoes.some(function (Pa) { return Pa.tipo === Ha; }) ? Ha : Ea.solucoes[0].tipo;
var Ja = B.escolher(Ia, Ga.requerida_BTUh, null, J, L, T), Ka = Ja.conjunto, La = Ka;
if (Y) {
if (Ka) Ja = { status: "pendente", conjunto: null, necessaria_BTUh: Ja.necessaria_BTUh, passos: Ja.passos.concat(["evaporadora de " + M.centrais[0].nome + ": catálogo não extraído — dimensões de referência do " + Ka.id]) };
Ka = null;
L.pendencia("catalogo.clim.evaporadora_" + M.centrais[0].tipo, "evaporadoras de " + M.centrais[0].nome + " sem catálogo extraído", "equipamento de " + Fa.nome);
}
O({ alvo: Fa.id, nome: "capacidade do equipamento (" + Fa.nome + ")", valor: Ka ? Ka.capacidade_BTUh : null, limite: Ja.necessaria_BTUh, unidade: "BTU/h",
eta: Ka && Ja.necessaria_BTUh ? Ja.necessaria_BTUh / Ka.capacidade_BTUh : null, ok: Ja.status === "ok" ? (Ga.status === "ok" ? true : null) : (Ja.status === "reprovado" ? false : null),
status: Ja.status === "ok" ? (Ga.status === "ok" ? "ok" : "pendente") : Ja.status, passos: Ja.passos, fonte: null });
if (Ja.status === "reprovado") N("erro", Fa.nome + ": carga de " + Ga.requerida_BTUh + " BTU/h acima do maior " + Ia + " do catálogo (" + Ja.maiorDoCatalogo_BTUh + " BTU/h)", [Fa.id],
{ texto: "usar a 2ª solução (" + (Ea.solucoes[1] ? Ea.solucoes[1].nome : "piso-teto/cassete") + ") ou duas evaporadoras" });
if (Ka && ha.ok && Ka.capacidade_W > d(ha.valor) * 1000) N("info", Fa.nome + ": " + Ka.id + " (" + g(Ka.capacidade_W / 1000, 1) + " kW) acima do escopo da NBR 16655 (até " + ha.valor + " kW): instalação pela NBR 16401-1", [Fa.id], null);
var Ma = C.evaporadora(Fa, Ia, La, null);
if (!Ma.ok) { N("erro", Fa.nome + ": " + Ma.motivo, [Fa.id], { texto: "escolher outra solução do ambiente" }); return; }
Ea.escolha = { tipo: Ia, equipamento: Ka ? { id: Ka.id, fabricante: Ka.fabricante, capacidade_BTUh: Ka.capacidade_BTUh, evaporadora: Ka.evaporadora.codigo, condensadora: Ka.condensadora.codigo } : null,
equipamentoStatus: Ja.status, evaporadora: Ma, condensadora: null, rede: null, dreno: null, duto: null, eletrica: Ka ? Ka.eletrica : null, suporte: null };
if (Ka && Ga.requerida_BTUh > 0) {
var Na = d(J.limiteExcedente_pct) != null ? d(J.limiteExcedente_pct) : m;
var Oa = (Ka.capacidade_BTUh - Ga.requerida_BTUh) / Ga.requerida_BTUh * 100;
Ea.escolha.excedente_pct = Math.round(Oa * 10) / 10;
Ea.escolha.excedente = { pct: Ea.escolha.excedente_pct, limiteAviso_pct: Na, criterio: d(J.limiteExcedente_pct) != null ? "entrada" : "critério do projetista (padrão do motor)",
texto: Ka.capacidade_BTUh + " BTU/h para " + Ga.requerida_BTUh + " BTU/h: +" + g(Oa) + " % (menor modelo do catálogo que atende — não é fator de segurança)" };
if (Oa > Na) N("aviso", Fa.nome + ": equipamento " + Ka.id + " " + g(Oa) + " % acima da carga (limite de aviso " + Na + " %, critério do projetista)", [Fa.id],
{ texto: "conferir um modelo menor de outro fabricante/linha ou um inverter (modula a capacidade) — não é reprovação" });
}
if (!Ma.jatoLivre) N("aviso", Fa.nome + ": o jato da evaporadora atinge a cama/sofá em todas as paredes possíveis", [Fa.id], { texto: "mudar a cama/sofá de lugar ou escolher cassete/duto" });
ka.push({ id: Fa.id, amb: Fa, item: Ea, pos: Ma, conj: Ka, conjDim: La, forro: Fa.forro && Fa.forro.existe, tipo: Ia });
});
function la(Ea, Fa, Ga, Ha, Ia) {
var Ja = Ea.amb, Ka = Ea.item, La = "clim-" + Ja.id, Ma = Ia.rota;
Ka.escolha.condensadora = { id: Ha, x: Fa.x, y: Fa.y, z: Fa.z, tipo: Ga };
if (Ea.conj) {
var Na = D.frigorigena(Ea.conj, Ma, L); Ka.escolha.rede = Na;
Na.verificacoes.forEach(function (Xa) { var Ya = e(Xa); Ya.alvo = Ja.id; O(Ya); });
var Oa = Na.verificacoes.filter(function (Xa) { return Xa.status === "reprovado"; });
if (Oa.length) {
var Pa = T.filter(function (Xa) { return Xa.tipo === Ea.tipo && Xa.capacidade_BTUh >= (Ea.item.carga.requerida_BTUh || 0) && Xa.id !== Ea.conj.id && B.verificarLinha(Xa, Ma, Ja.id).ok; })
.sort(function (Xa, Ya) { return Xa.capacidade_BTUh - Ya.capacidade_BTUh; })[0];
N("erro", Ja.nome + ": " + Oa.map(function (Xa) { return Xa.nome + " " + g(Xa.valor, 2) + " > " + g(Xa.limite, 1) + " " + Xa.unidade; }).join("; ") + " (" + Ea.conj.id + ")", [La + "-evap", Ha],
{ texto: Pa ? "trocar para " + Pa.fabricante + " " + Pa.id + " (limite " + Pa.limites.comprimentoMax_m + " m " + Pa.limites.tipoComprimento + ", desnível " + Pa.limites.desnivelMax_m + " m) ou aproximar a condensadora" :
"aproximar a condensadora (área técnica/fachada mais perto) — nenhum modelo do catálogo aceita esta linha" });
}
ea(La + "-fl", Ma.segmentos, "frigorigeno", "cobre_frigorigeno", Na.liquido_mm, { iso: "com", linha: "liquido" });
var Qa = ((Na.liquido_mm || 0) + (Na.succao_mm || 0)) / 1000;
ea(La + "-fs", fa(Ma.segmentos, { x: Qa, z: Qa }), "frigorigeno", "cobre_frigorigeno", Na.succao_mm, { iso: "com", linha: "succao" });
if (Na.extras && Na.extras.cargaAdicional_pendente) L.pendencia("catalogo.clim.carga_adicional[" + Ea.conj.fabricante + "]", Na.extras.cargaAdicional_pendente, "carga de gás de " + Ja.nome);
} else L.pendencia("equipamento." + Ea.tipo, "sem equipamento escolhido: diâmetros e limites da linha pendentes", "rede de " + Ja.nome);
var Ra = Z.length ? Z : [{ id: Ha + "-ext", tipo: "externo", x: Fa.x, y: d(Ja.cota_m) || 0, z: Fa.z }];
if (!Z.length) N("aviso", Ja.nome + ": nenhum ralo/caixa de esgoto ou pluvial no modelo — dreno levado ao pé da condensadora (externo)", [La + "-dr-0"], { texto: "ligar o dreno a um ponto de pluvial/esgoto (com sifão) — gotejar na fachada não" });
var Sa = D.dreno(Ea.pos, Ea.conj, Ra, L, Ea.forro); Ka.escolha.dreno = Sa;
O({ alvo: Ja.id, nome: "dreno por gravidade (" + Ja.nome + ")", valor: Sa.inclinacaoDisp_pct, limite: Sa.inclinacaoMin_pct, unidade: "%", eta: null,
ok: Sa.status === "ok" ? true : null, status: Sa.status, passos: Sa.passos, fonte: null });
if (Sa.dn != null || Sa.segmentos.length) ea(La + "-dr", Sa.segmentos, "dreno", "pvc_soldavel", Sa.dn, {});
if (Sa.bomba) da({ op: "familia", id: La + "-bomba", famId: t.bomba, tipoId: null, x: f(Ea.pos.x), y: f(Ea.pos.y), z: f(Ea.pos.z), rotY: 0, inst: {} });
if (Sa.sifao && Sa.destino) da({ op: "familia", id: La + "-sifao", famId: t.sifao, tipoId: null, x: f(Sa.destino.x), y: f(Sa.destino.y), z: f(Sa.destino.z), rotY: 0, inst: {} });
if (Ea.tipo === "duto" && Ea.pos.insuflamento) {
var Ta = Ea.conj && Ea.conj.evaporadora.vazaoAr_m3h != null ? Ea.conj.evaporadora.vazaoAr_m3h : D.vazaoPelaCarga(Ka.carga.sensivel_W, K.duto, L);
var Ua = Ea.pos.insuflamento, Va = Math.abs(Ua.x - Ea.pos.x) + Math.abs(Ua.z - Ea.pos.z), Wa = D.duto(Ta, Va, K.duto, L, Ja.uso);
Wa.terminais = D.terminais(Ta, 1, L, Ja.nome); Ka.escolha.duto = Wa;
O({ alvo: Ja.id, nome: "velocidade no duto (" + Ja.nome + ")", valor: Wa.velocidade_ms || null, limite: Wa.verificacaoVelocidade ? Wa.verificacaoVelocidade.limite : null, unidade: "m/s", eta: null,
ok: Wa.status === "ok" ? true : (Wa.status === "reprovado" ? false : null), status: Wa.status, passos: Wa.passos, fonte: null });
if (Wa.a_mm && Va > h) da({ op: "trecho", id: La + "-du-0", sistema: "ar", material: "duto_chapa", larg: Wa.a_mm / 1000, alt: Wa.b_mm / 1000, p1: u(Ea.pos), p2: u({ x: Ua.x, y: Ea.pos.y, z: Ua.z }) });
}
da({ op: "peca", id: La + "-pf", peca: "caixa_4x2", sistema: "eletrica", x: f(Ea.pos.x), y: f(Ea.pos.y), z: f(Ea.pos.z), alturaPiso: f(Ea.pos.y - (d(Ja.cota_m) || 0)) });
if (Ea.conj && Ea.conj.eletrica && Ea.conj.eletrica.disjuntor_A == null) L.pendencia("catalogo.clim.disjuntor[" + Ea.conj.fabricante + "]", "disjuntor recomendado não consta do catálogo", "ponto de força de " + Ja.nome);
}
var ma = 0;
if (Y) {
var na = aa.concat(C.candidatosFachada(Q, null, $, ja));
var oa = C.condensadora(ka.map(function (Ea) { return { id: Ea.id, pos: Ea.pos, conj: null, forro: Ea.forro }; }), na, L).escolhido;
var pa = M.centrais[0];
N("aviso", "solução central (" + pa.nome + "): capacidade da condensadora, nº de evaporadoras e limites de tubulação pendentes de catálogo", [], { texto: "extrair o catálogo de multi-split/VRF do fabricante escolhido" });
if (oa) {
var qa = "clim-central-cond";
da({ op: "familia", id: qa, famId: t.condensadora_multi, tipoId: null, x: oa.candidato.x, y: oa.candidato.y, z: oa.candidato.z, rotY: oa.candidato.rotY || 0, inst: { Capacidade_BTUh: pa.carga_BTUh } });
ma = 1;
ka.forEach(function (Ea, Fa) {
da({ op: "familia", id: "clim-" + Ea.id + "-evap", famId: t[Ea.tipo], tipoId: Ea.conj ? Ea.conj.evaporadora.codigo : null, x: Ea.pos.x, y: Ea.pos.y, z: Ea.pos.z, rotY: f(Ea.pos.rotY || 0), inst: {} });
la(Ea, oa.candidato, oa.candidato.tipo, qa, oa.linhas[Fa]);
});
}
} else {
ka.forEach(function (Ea) {
var Fa = Ea.amb, Ga = c(Fa.paredes).some(function (Na) { return Na.externa; });
var Ha = C.candidatosFachada(Ga ? [Fa] : Q.filter(function (Na) { return Na.pavimento === Fa.pavimento; }), Ea.conj, $, ja);
var Ia = C.condensadora([{ id: Fa.id, pos: Ea.pos, conj: Ea.conj, forro: Ea.forro }], aa.concat(Ha), L);
if (!Ia.escolhido) { N("erro", Fa.nome + ": nenhum lugar para a condensadora (sem fachada nem área técnica informada)", [Fa.id], { texto: "informar a área técnica/cobertura em Clima › Locais da condensadora" }); return; }
var Ja = C.evaporadora(Fa, Ea.tipo, Ea.conjDim, Ia.escolhido.candidato);
if (Ja.ok && (Ja.jatoLivre || !Ea.pos.jatoLivre)) { Ea.pos = Ja; Ea.item.escolha.evaporadora = Ja; Ia = C.condensadora([{ id: Fa.id, pos: Ea.pos, conj: Ea.conj, forro: Ea.forro }], [Ia.escolhido.candidato], L); }
var Ka = Ia.escolhido.candidato, La = "clim-" + Fa.id + "-cond";
da({ op: "familia", id: "clim-" + Fa.id + "-evap", famId: t[Ea.tipo], tipoId: Ea.conj ? Ea.conj.evaporadora.codigo : null, x: Ea.pos.x, y: Ea.pos.y, z: Ea.pos.z, rotY: f(Ea.pos.rotY || 0),
inst: Ea.conj ? { Fabricante: Ea.conj.fabricante, Capacidade_BTUh: Ea.conj.capacidade_BTUh } : {} });
da({ op: "familia", id: La, famId: t.condensadora, tipoId: Ea.conj ? Ea.conj.condensadora.codigo : null, x: Ka.x, y: Ka.y, z: Ka.z, rotY: f(Ka.rotY || 0), inst: {} });
ma++;
if (Ka.tipo === "fachada") {
var Ma = C.suporte(Ea.conj, L); Ea.item.escolha.suporte = Ma;
O({ alvo: Fa.id, nome: "afastamento da condensadora à parede (" + Fa.nome + ")", valor: Ka.afastamento_m != null ? Ka.afastamento_m * 1000 : null, limite: ja != null ? ja * 1000 : null, unidade: "mm", eta: null,
ok: Ka.gerado && ja != null && Ka.afastamento_m >= ja ? true : null, status: Ka.gerado && ja != null && Ka.afastamento_m >= ja ? "ok" : "pendente",
passos: [Ka.gerado ? "posição gerada a " + g((Ka.afastamento_m || 0) * 1000, 0) + " mm da parede (NBR 16655-1 4.4.7.2, na falta de dado do fabricante)" : "local informado pelo usuário: conferir o afastamento no local"], fonte: ia.ok ? ia.fonte : null });
O({ alvo: Fa.id, nome: "suporte da condensadora (" + Fa.nome + ")", valor: Ma.cargaPorMaoFrancesa_kg || null, limite: null, unidade: "kg por mão-francesa", eta: null, ok: Ma.status === "ok" ? true : null, status: Ma.status, passos: Ma.passos, fonte: Ma.fonte || null });
da({ op: "familia", id: La + "-sup", famId: t.suporte, tipoId: null, x: Ka.x, y: f(Ka.y - (d(Ea.conj && Ea.conj.condensadora.dim.altura_mm) || 0) / 1000 / 2), z: Ka.z, rotY: f(Ka.rotY || 0), inst: { CargaPorMaoFrancesa_kg: Ma.cargaPorMaoFrancesa_kg || null } });
}
la(Ea, Ka, Ka.tipo, La, Ia.escolhido.linhas[0]);
});
if (M.centrais.length && ka.length > 1) N("info", "alternativa: " + M.centrais[0].nome + " — " + M.centrais[0].fachadaEvitada + " condensadora(s) a menos na fachada", [], { texto: "preferências › uma condensadora para todos" });
}
var ra = y, sa = ra.tabela("cl.nbr16655_2.procedimento"), ta = ra.tabela("cl.nbr16655_1.requisitos");
M.manualInstalacao = { estanqueidade: [], instalacao: [], pendencias: [], fontes: [] };
if (sa) { M.manualInstalacao.fontes.push(ra.fonte("cl.nbr16655_2.procedimento")); sa.linhas.forEach(function (Ea) { var Fa = e(Ea); M.manualInstalacao.estanqueidade.push(Fa); if (Ea.status === "pendente") M.manualInstalacao.pendencias.push({ chave: "cl.nbr16655_2.procedimento[" + Ea.etapa + "]", motivo: Ea.criterio, item: Ea.item, pagina_pdf: Ea.pagina_pdf }); }); }
if (ta) { M.manualInstalacao.fontes.push(ra.fonte("cl.nbr16655_1.requisitos")); ta.linhas.filter(function (Ea) { return /^(suporte_|partida_|eletrica_|isolamento_|corrosao_)/.test(Ea.parametro); }).forEach(function (Ea) { M.manualInstalacao.instalacao.push(e(Ea)); }); }
ra.pendentesDaFonte().filter(function (Ea) { return /^cl\.nbr16655_(1|2)\./.test(Ea.chave); }).forEach(function (Ea) { M.manualInstalacao.pendencias.push(Ea); });
var ua = M.ambientes.reduce(function (Ea, Fa) { return Ea + (Fa.escolha && Fa.escolha.equipamento ? Fa.escolha.equipamento.capacidade_BTUh : (Fa.carga && Fa.carga.requerida_BTUh) || 0); }, 0);
var va = z.linhaPorRotulo(L, "cl.ar_exterior_re9_2003", null, "parametro", /Responsável técnico/i, "responsável técnico (capacidade total)");
var wa = va ? z.numeroAntesDe(va.valor, /BTU\/h/) : null;
if (wa != null && ua >= wa) N("info", "capacidade total " + Math.round(ua) + " BTU/h ≥ " + wa + " BTU/h: a RE 9/2003 pedia responsável técnico pela qualidade do ar; ela foi revogada pela RDC 886/2024 — em prédio de uso público ou coletivo confira o PMOC (Lei 13.589/2018) e a NBR 17037", [], null);
for (var xa = ca.length - 1; xa >= 0; xa--) M.opsDesfazer.push({ op: "apagar", id: ca[xa] });
var ya = {}, za = {};
ba.forEach(function (Ea) {
if (Ea.op === "trecho" && !(E && E.SISTEMAS && E.SISTEMAS[Ea.sistema])) ya[Ea.sistema] = 1;
if (Ea.op === "familia" && !((F && F.obter && F.obter(Ea.famId)) || (G && G.obter && G.obter(Ea.famId)))) za[Ea.famId] = 1;
});
Object.keys(ya).forEach(function (Ea) { M.requisitos.push({ item: "sistema " + Ea + " no biminst", motivo: "o biminst recusa trecho de sistema desconhecido", onde: "docs/hidro/PATCH-BIMINST-CLIMA.md" }); });
Object.keys(za).forEach(function (Ea) { M.requisitos.push({ item: "família " + Ea, motivo: "família de climatização não existe (js/climfamilias.js não carregou ou o id mudou)", onde: "js/climfamilias.js" }); });
M.aplicavel = M.requisitos.length === 0;
M.opsJaAceitas = ba.filter(function (Ea) { return (Ea.op === "trecho" && !ya[Ea.sistema]) || Ea.op === "peca" || (Ea.op === "familia" && !za[Ea.famId]); });
if (!M.aplicavel) N("aviso", "o modelo ainda não aceita tudo o que foi dimensionado: " + M.requisitos.map(function (Ea) { return Ea.item; }).join(", "), [],
{ texto: "aplicar o patch do biminst e criar as famílias ra-clim-*; até lá dá para aplicar só " + M.opsJaAceitas.length + " op(s) já aceitas (dutos e pontos de força)", ops: M.opsJaAceitas });
M.normas = L.normas();
M.pendencias = L.pendencias();
var Aa = M.normas.filter(function (Ea) { return Ea.tipo === "secundaria"; });
if (Aa.length) N("aviso", Aa.length + " de " + M.normas.length + " tabela(s) usadas vêm de FONTE SECUNDÁRIA (fabricante, apresentação, arquivo climático): conferir antes de assinar", [], { texto: "consultar a NBR 16401/16655 (convênio Confea) e trocar a fonte para primária" });
if (M.fixture) N("erro", "TABELAS DE TESTE — NÃO É NORMA: este resultado foi calculado com a fixture de teste e não pode ir a memorial", [], null);
if (M.pendencias.length) N("aviso", M.pendencias.length + " valor(es) de norma, catálogo ou entrada pendente(s): o dimensionamento não está completo (ver pendências)", [], { texto: "completar dados-fonte/hidro (normas e catálogos) ou a entrada" });
var Ba = M.verificacoes.filter(function (Ea) { return Ea.status === "reprovado"; }).length, Ca = M.verificacoes.filter(function (Ea) { return Ea.status === "pendente"; }).length;
var Da = M.avisos.filter(function (Ea) { return Ea.gravidade === "erro"; }).length;
M.ok = !Ba && !Da && !M.pendencias.length && !Ca;
M.resumo = { ambientes: Q.length, climatizados: M.ambientes.filter(function (Ea) { return Ea.climatizar; }).length, carga_BTUh: Math.round(ua), condensadoras: ma,
central: Y ? M.centrais[0].tipo : null, ops: ba.length, opsJaAceitas: M.opsJaAceitas.length, pendentes: Ca + M.pendencias.length, reprovadas: Ba, erros: Da };
return M;
}
var w = { VERSAO: 1, FAMILIAS: t, calcular: v, lerModelo: q, aplicarDados: r, usoDoNome: p, destinosDoModelo: s,
geo: { dentroPoligono: i, centroide: j, lajeCobre: k } };
a.ClimDimensionar = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
