/*RA:ca8ebdfce76aff516a7d180ac56e849c:552aa95f9ae51e3c5907b3424b8ac1d3*/
(function (a) {
"use strict";
function b(G, H) { var I = typeof G === "number" ? G : parseFloat(String(G == null ? "" : G).replace(",", ".")); return isFinite(I) ? I : (H == null ? 0 : H); }
function c(G) { return Array.isArray(G) ? G : []; }
function d(G) { return G == null ? G : JSON.parse(JSON.stringify(G)); }
function e() { return a.AlvTipos || null; }
function f() { return a.BimArq || null; }
function g() { return a.ParedeSeca || null; }
function h(G) { return String(Math.round(b(G) * 10) / 10).replace(".", ","); }
var i = {
base: ["chapisco"],
argamassa: ["emboco", "reboco", "massa_unica", "gesso_liso", "basecoat"],
acabamento: ["massa_corrida", "massa_acrilica", "textura", "pintura_latex", "pintura_acril", "ceramica", "porcelanato", "ceramica_seca"],
chapa: ["chapa_st_125", "chapa_st_15", "chapa_ru_125", "chapa_ru_15", "chapa_rf_125", "chapa_rf_15", "chapa_habito_125", "chapa_glasroc_125", "cimenticia_6", "cimenticia_8", "cimenticia_10", "cimenticia_12", "gesso_acart", "gesso_acart_ru"],
placa: ["osb_95", "osb", "osb_151", "osb_183"],
filme: ["membrana_hidrofuga", "barreira_vapor", "impermeabilizacao_wf"]
};
function j(G) { for (var H in i) if (i[H].indexOf(G) >= 0) return H; return null; }
function k(G) { return String(G || "").replace(/^custom:/, "").replace(/#[a-z0-9]+$/, ""); }
function l(G) {
var H = JSON.stringify([c(G.camadas).map(function (K) { return [K.id, Math.round(b(K.e) * 1e5)]; }), G.seco || null, G.alv || null]), I = 5381;
for (var J = 0; J < H.length; J++) I = ((I * 33) ^ H.charCodeAt(J)) >>> 0;
return I.toString(36);
}
function m(G) {
if (!G || !c(G.camadas).length) return null;
var H = c(G.camadas), I = -1;
H.forEach(function (N, O) { if (N.face === "nucleo" && I < 0) I = O; });
if (I < 0) return null;
var J = H.slice(0, I).reverse(), K = H.slice(I + 1), L = {};
J.forEach(function (N) { L["fora:" + N.id] = Math.round(b(N.e) * 1e5) / 100; });
K.forEach(function (N) { L["dentro:" + N.id] = Math.round(b(N.e) * 1e5) / 100; });
var M = k(G.id);
return { base: M, rotulo: String(G.rotulo || "").replace(/ \(editado\)$/, ""), nucleo: H[I].id, espNucleo: Math.round(b(H[I].e) * 1e5) / 100,
fora: J.map(function (N) { return N.id; }), dentro: K.map(function (N) { return N.id; }), espessuras: L,
seco: G.seco ? d(G.seco) : null, alv: G.alv ? d(G.alv) : null, wf: G.wf ? d(G.wf) : null,
funcao: G.funcao || (e() && e().TIPOS[M] ? e().TIPOS[M].funcao : null) || null };
}
function n(G, H) {
var I = e(), J = f(); if (!I || !J || !G) return null;
var K = I.TIPOS[G.base], L = G.funcao || (K ? K.funcao : undefined);
var M = I.NUCLEOS[G.nucleo];
var N = I.montar({ id: G.base, base: K ? G.base : null, rotulo: G.rotulo + (H ? " (editado)" : ""), funcao: L,
nucleo: G.nucleo, fora: G.fora, dentro: G.dentro, espessuras: G.espessuras, seco: G.seco, alv: G.alv, wf: G.wf,
espessuraNucleo: M && M.tipo === "woodframe" ? undefined : (G.espNucleo && M && Math.abs(G.espNucleo - M.e) > 0.01 && M.tipo !== "seco" ? G.espNucleo : undefined) });
if (!N.ok) return { erro: N.motivo };
var O = J.tipoParede(N);
if (O && H) O.id = "custom:" + G.base + "#" + l(O);
return O;
}
var o = { "4.5": 1, "8": 1, "14": 1 };
function p(G) { return String(G).replace(".", ",") + " MPa"; }
function q(G, H, I) {
var J = d(G), K = e(); if (!J || !K) return null;
var L = String(H).replace(/^b2:/, "").split(":");
if (L[0] !== "pc") return null;
var M = L[1];
if (M === "nucleo") {
var N = K.NUCLEOS[I]; if (!N) return null;
var O = K.NUCLEOS[J.nucleo] || {};
J.nucleo = String(I); J.espNucleo = N.e;
if (N.tipo !== "seco") J.seco = null; else if (O.tipo !== "seco" || (J.seco && J.seco.montante && N.seco && J.seco.montante !== N.seco.montante)) J.seco = { espac: J.seco ? J.seco.espac : 0.6, la: J.seco ? J.seco.la : null };
if (N.tipo !== "bloco") J.alv = null; else if (J.alv) delete J.alv.familia;
return J;
}
if (M === "alv") {
J.alv = J.alv || {};
if (L[2] === "familia") { if (I) J.alv.familia = String(I); else delete J.alv.familia; }
else if (L[2] === "junta") { var P = b(I, 10); if (!(P >= 3 && P <= 30)) return null; J.alv.junta = P; }
else if (L[2] === "fbk") { if (!I) delete J.alv.fbk; else if (o[String(I)]) J.alv.fbk = String(I); else return null; }
return J;
}
if (M === "seco") {
J.seco = J.seco || {};
if (L[2] === "espac") { var Q = b(I, 600); if (!(Q >= 200 && Q <= 800)) return null; J.seco.espac = Q / 1000; }
else if (L[2] === "montante") J.seco.montante = String(I);
else if (L[2] === "md") J.seco.md = I === true || I === "true";
else if (L[2] === "la") J.seco.la = I ? String(I) : null;
return J;
}
if (M === "esp-nucleo") { var R = b(I); if (!(R > 10 && R < 600)) return null; J.espNucleo = R; return J; }
var S = L[2], T = parseInt(L[3], 10), U = S === "fora" ? J.fora : (S === "dentro" ? J.dentro : null);
if (!U) return null;
if (M === "e") {
var V = b(I, -1); if (!(V >= 0 && V <= 200) || T < 0 || T >= U.length) return null;
J.espessuras[S + ":" + U[T]] = V;
return J;
}
if (M === "c") {
if (T < 0 || T >= U.length) return null;
if (!I) { U.splice(T, 1); return J; }
if (!K.CAMADAS[I]) return null;
U[T] = String(I); return J;
}
if (M === "add") { if (!K.CAMADAS[I]) return null; U.push(String(I)); return J; }
return null;
}
var r = "orcapro:bim:paredes-obra:";
function s() { try { return String((a.Gestao && a.Gestao._bimSel) || "geral"); } catch (G) { return "geral"; } }
function t() { try { var G = a.localStorage && a.localStorage.getItem(r + s()); var H = G ? JSON.parse(G) : null; return H && typeof H === "object" ? H : { padroes: {}, tipos: {} }; } catch (I) { return { padroes: {}, tipos: {} }; } }
function u(G) { try { a.localStorage.setItem(r + s(), JSON.stringify(G)); } catch (H) {} v(G); }
function v(G) {
var H = e(); if (!H) return;
G = G || t();
H.padroesObra = G.padroes || {};
Object.keys(H.TIPOS).forEach(function (I) { if (/^obra:/.test(I)) delete H.TIPOS[I]; });
Object.keys(G.tipos || {}).forEach(function (I) { var J = G.tipos[I], K = H.NUCLEOS[J.nucleo] || {}; H.TIPOS[I] = { grupoLista: "Tipos desta obra", rotulo: "Obra · " + J.rotulo, funcao: J.funcao || "vedacao", nucleo: J.nucleo, fora: J.fora, dentro: J.dentro, espessuras: J.espessuras, seco: J.seco, alv: J.alv, obra: true,
espessuraNucleo: K.tipo === "bloco" || K.tipo === "concreto" ? J.espNucleo : undefined }; });
H.padroesObraFn = function () { return (t().padroes) || {}; };
}
function w(G, H, I) { return { id: G, rotulo: H, leitura: true, valor: I == null || I === "" ? "—" : I }; }
function x(G) {
var H = e(); return (G ? i[G] : Object.keys(H.CAMADAS)).filter(function (I) { return H.CAMADAS[I]; }).map(function (I) { return { id: I, rotulo: H.CAMADAS[I].rotulo }; });
}
function y(G) {
var H = e(); if (!H || !G || !G.tipoParede || G.tipoParede.wf) return [];
var I = m(G.tipoParede); if (!I) return [];
var J = H.NUCLEOS[I.nucleo] || {}, K = [], L = [];
var M = Object.keys(H.NUCLEOS).filter(function (oa) { var pa = H.NUCLEOS[oa]; return pa.tipo !== "woodframe" && pa.tipo !== "blocok" && oa !== "drywall_70"; })
.map(function (oa) { return { id: oa, rotulo: H.NUCLEOS[oa].rotulo }; });
K.push({ id: "b2:pc:nucleo", rotulo: "Núcleo (tijolo, bloco ou sistema)", tipo: "lista", valor: I.nucleo, opcoes: M });
if (J.tipo === "bloco") {
var N = a.AlvUnidades;
if (N && N.FAMILIAS) {
var O = [{ id: "", rotulo: "A do núcleo" }].concat(Object.keys(N.FAMILIAS).map(function (oa) { return { id: oa, rotulo: N.FAMILIAS[oa].rotulo }; }));
K.push({ id: "b2:pc:alv:familia", rotulo: "Unidade assentada (peça)", tipo: "lista", valor: (I.alv && I.alv.familia) || "", opcoes: O });
}
var P = a.AlvAssentamento3D && a.AlvAssentamento3D.familiaDe ? a.AlvAssentamento3D.familiaDe(G, false) : null,
Q = P && N && N.familia ? N.familia(P) : null;
if (Q && Q.compPorClasse) {
var R = Object.keys(Q.compPorClasse).filter(function (oa) { return Q.compPorClasse[oa] === Q.comp; })[0];
var S = [{ id: "", rotulo: (R ? p(R) : "a da composição") + " (padrão)" }].concat(Object.keys(Q.compPorClasse).filter(function (oa) { return oa !== R; })
.map(function (oa) { return { id: oa, rotulo: p(oa) + " (SINAPI " + Q.compPorClasse[oa] + ")" }; }));
K.push({ id: "b2:pc:alv:fbk", rotulo: "Classe do bloco (fbk)", tipo: "lista", valor: (I.alv && I.alv.fbk) || "", opcoes: S });
}
K.push({ id: "b2:pc:alv:junta", rotulo: "Junta de assentamento", unidade: "mm", tipo: "numero", passo: "1", valor: (I.alv && I.alv.junta) || 10 });
K.push({ id: "b2:pc:esp-nucleo", rotulo: "Espessura do núcleo", unidade: "mm", tipo: "numero", passo: "5", valor: I.espNucleo });
}
if (J.tipo === "seco") {
var T = (I.seco && I.seco.sistema) || (J.seco && J.seco.sistema) || "drywall", U = g();
var V = U ? Object.keys(U.PERFIS).filter(function (oa) { return U.PERFIS[oa].papel === "montante" && U.PERFIS[oa].sist === T; }).map(function (oa) { return { id: oa, rotulo: U.PERFIS[oa].rotulo }; }) : [];
K.push({ id: "b2:pc:seco:montante", rotulo: "Montante", tipo: "lista", valor: (I.seco && I.seco.montante) || (J.seco && J.seco.montante), opcoes: V });
K.push({ id: "b2:pc:seco:espac", rotulo: "Espaçamento dos montantes", tipo: "lista", valor: String(Math.round(b(I.seco && I.seco.espac, 0.6) * 1000)), opcoes: [{ id: "400", rotulo: "400 mm" }, { id: "600", rotulo: "600 mm" }] });
K.push({ id: "b2:pc:seco:md", rotulo: "Montante duplo", tipo: "sim-nao", valor: !!(I.seco && I.seco.md) });
var W = [{ id: "", rotulo: "Sem lã" }].concat(U ? Object.keys(U.LAS).map(function (oa) { return { id: oa, rotulo: U.LAS[oa].rotulo }; }) : []);
K.push({ id: "b2:pc:seco:la", rotulo: "Lã mineral na cavidade", tipo: "lista", valor: (I.seco && I.seco.la) || "", opcoes: W });
}
L.push({ nome: "Composição da parede", params: K });
["fora", "dentro"].forEach(function (oa) {
var pa = [];
I[oa].forEach(function (qa, ra) {
var sa = H.CAMADAS[qa] || {}, ta = j(qa), ua = I.espessuras[oa + ":" + qa];
pa.push({ id: "b2:pc:c:" + oa + ":" + ra, rotulo: (ra + 1) + "ª · " + (sa.rotulo || qa), tipo: "lista", valor: qa, opcoes: x(ta).concat([{ id: "", rotulo: "(tirar esta camada)" }]) });
if (b(sa.e) > 0.05) pa.push({ id: "b2:pc:e:" + oa + ":" + ra, rotulo: "   espessura", unidade: "mm", tipo: "numero", passo: "1", valor: ua != null ? ua : sa.e });
});
pa.push({ id: "b2:pc:add:" + oa + ":0", rotulo: "Acrescentar camada", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "—" }].concat(x(null)) });
L.push({ nome: "Camadas — face " + (oa === "fora" ? "de fora" : "de dentro") + " (do núcleo para fora)", params: pa });
});
var X = [], Y = H.montar({ nucleo: I.nucleo, fora: I.fora, dentro: I.dentro, espessuras: I.espessuras, seco: I.seco, alv: I.alv });
if (Y.ok) {
var Z = H.pesoPorM2(Y);
X.push(w("b2:pc:peso", "Peso por m² (parede pronta)", Z.peso != null ? h(Z.peso) + " kg/m²" + (Z.completo ? "" : " (sem o núcleo — " + Z.aviso + ")") : "—"));
var _ = H.TIPOS[I.base], $ = H.conferir(Y, { faceExterna: _ && _.interna ? null : "fora" });
$.erros.concat($.avisos).forEach(function (oa, pa) { X.push(w("b2:pc:av" + pa, pa < $.erros.length ? "Erro" : "Atenção", oa)); });
}
var aa = [];
if (J.tipo === "seco" && g()) {
try {
var ba = [];
try { var ca = z(), da = ca && ca.editarEstado ? ca.editarEstado() : null; if (da && a.BimEdit) { var ea = a.BimEdit.vaosDasParedes(da.estado, ca.familiaAvaliar ? function (oa, pa, qa) { return ca.familiaAvaliar(oa, pa, qa); } : null); ba = ea[G.id] ? ea[G.id].aceitos : []; } } catch (oa) { ba = []; }
var fa = g().paraParede(G, ba);
if (fa && fa.ok) {
if (fa.sistemaTabela) { var ga = fa.sistemaTabela.dados; X.push(w("b2:pc:sist", "Sistema " + fa.sistemaTabela.chave, "altura máx. " + h(ga.alt) + " m · " + ga.db[0] + "/" + ga.db[1] + " dB (sem/com lã) · fogo " + ga.fogo[0] + "/" + ga.fogo[1] + " min")); }
X.push(w("b2:pc:quadro", "Quadro", fa.quant.montante.pecas + " montantes (" + h(fa.quant.montante.metros) + " m) · guia " + h(fa.quant.guia.metros) + " m · " + fa.quant.chapas.length + " camadas de chapa"));
fa.avisos.forEach(function (oa, pa) { X.push(w("b2:pc:qa" + pa, "Atenção", oa)); });
var ha = fa.quant;
aa.push(w("b2:pc:q:area", "Área líquida (sem vãos)", h(ha.areaLiquida) + " m²"));
aa.push(w("b2:pc:q:mont", ha.montante.perfil, h(ha.montante.metros) + " m · " + ha.montante.pecas + " peças · " + ha.montante.barras + " barras"));
aa.push(w("b2:pc:q:guia", ha.guia.perfil, h(ha.guia.metros) + " m · " + ha.guia.barras + " barras" + (ha.guia.sinapiInsumo ? " (insumo SINAPI " + ha.guia.sinapiInsumo + ")" : "")));
ha.chapas.forEach(function (oa, pa) { aa.push(w("b2:pc:q:ch" + pa, oa.rotulo + " · " + (oa.face === "fora" ? "fora" : "dentro"), h(oa.area) + " m² · " + oa.pecas + " peças (" + oa.inteiras + " inteiras, módulo " + String(oa.modulo).replace(/\./g, ",") + " m) · " + h(oa.peso) + " kg")); });
aa.push(w("b2:pc:q:paraf", "Parafusos", ha.parafusos.chapaPerfil25 + " chapa-perfil 25" + (ha.parafusos.chapaPerfil35 ? " + " + ha.parafusos.chapaPerfil35 + " de 35" : "") + " · " + ha.parafusos.metalMetal + " metal-metal"));
aa.push(w("b2:pc:q:junta", "Tratamento de juntas", h(ha.massaJuntaKg) + " kg de massa · " + h(ha.fitaM) + " m de fita"));
aa.push(w("b2:pc:q:banda", "Banda acústica", h(ha.bandaAcusticaM) + " m"));
if (ha.la) aa.push(w("b2:pc:q:la", ha.la.rotulo, h(ha.la.area) + " m² (SINAPI " + ha.la.sinapi + ")"));
aa.push(w("b2:pc:q:peso", "Peso do sistema", h(ha.peso.total) + " kg (" + h(ha.peso.porM2) + " kg/m²)"));
aa.push(w("b2:pc:q:sinapi", "Composição SINAPI", ha.sinapi ? ha.sinapi + " (" + ha.faces + ") — " + ha.sinapiObs : ha.sinapiObs));
}
} catch (oa) {}
}
var ia = t();
X.push({ id: "b2:pc:salvar", rotulo: "Tipo da obra", tipo: "botao", rotuloBotao: "Salvar como tipo da obra", fn: function () { F.salvarTipo(G); } });
X.push({ id: "b2:pc:igualar", rotulo: "Paredes do mesmo tipo", tipo: "botao", rotuloBotao: "Aplicar esta composição a todas", fn: function () { F.aplicarATodas(G); } });
try {
var ja = F.composicaoDoTipo(G);
if (ja && ja.ok) {
var ka = a.OrcModeloUI && OrcModeloUI.rotuloCod ? OrcModeloUI.rotuloCod(ja.codigo) : ja.codigo;
var la = c(G.servicos).some(function (oa) { return String(oa.codigo) === ja.codigo; });
var ma = c(G.servicos).filter(function (oa) { return oa.rotulo === D && String(oa.codigo) !== ja.codigo; })[0];
if (ma) X.push(w("b2:pc:orcVelha", "Atenção — orçamento", "a composição do tipo gravada nesta parede (" + ma.codigo + ") não é mais a dela (" + ja.codigo + "): a parede mudou (vão, área ou tipo). Clique em \"Usar a composição do tipo\" para trocar."));
X.push(w("b2:pc:orc", "Composição do tipo (orçamento)", ka + " · por m² de parede (área líquida)" + (ja.obs ? " — " + ja.obs : "") + (la ? " · já está no orçamento desta parede" : "")));
if (!la) X.push({ id: "b2:pc:orcUsar", rotulo: "Orçamento do modelo", tipo: "botao", rotuloBotao: "Usar a composição do tipo nesta parede", fn: function () { F.usarComposicao(G); } });
} else if (ja && ja.motivo) X.push(w("b2:pc:orc", "Composição do tipo (orçamento)", ja.motivo));
} catch (oa) {}
if (a.ParedePaginacao && (J.tipo === "seco" || J.tipo === "bloco" || J.alv || J.alvPorFuncao))
X.push({ id: "b2:pc:paginacao", rotulo: "Paginação", tipo: "botao", rotuloBotao: "Abrir a elevação numerada (imprimir / PDF)", fn: function () { F.abrirPaginacao(G); } });
L.push({ nome: "Peso, norma e sistema", params: X });
if (aa.length) L.push({ nome: "Quantitativo do quadro (compra)", params: aa });
var na = [];
[["chapisco", "Chapisco"], ["emboco", "Emboço (fachada)"], ["massa_unica", "Massa única (interna)"], ["reboco", "Reboco"], ["gesso_liso", "Gesso liso"], ["ceramica", "Cerâmica + colante"]].forEach(function (oa) {
var pa = H.CAMADAS[oa[0]]; if (!pa) return;
na.push({ id: "b2:pc:padrao:" + oa[0], rotulo: oa[1], unidade: "mm", tipo: "numero", passo: "1", valor: ia.padroes && ia.padroes[oa[0]] != null ? ia.padroes[oa[0]] : pa.e });
});
na.push({ id: "b2:pc:padrao:junta", rotulo: "Junta de assentamento", unidade: "mm", tipo: "numero", passo: "1", valor: ia.padroes && ia.padroes.junta != null ? ia.padroes.junta : 10 });
na.push({ id: "b2:pc:padraoTodas", rotulo: "Paredes existentes", tipo: "botao", rotuloBotao: "Aplicar os padrões a todas as paredes", fn: function () { F.aplicarPadroes(); } });
L.push({ nome: "Padrões desta obra (NBR 13749)", params: na });
return L;
}
function z() { return a.BIM || null; }
function A(G) { try { if (a.BimShell && BimShell.status) BimShell.status(G); } catch (H) {} }
function B() { var G = z() && z().editarEstado ? z().editarEstado() : null; return G && G.estado ? c(G.estado.caixas).filter(function (H) { return H && H.tipo === "parede" && H.b2 && H.tipoParede && !H.tipoParede.wf; }) : []; }
function C(G, H) {
var I = d(G);
["fora", "dentro"].forEach(function (J) { I[J].forEach(function (K) { if (H[K] != null) I.espessuras[J + ":" + K] = b(H[K]); }); });
if (H.junta != null && e().NUCLEOS[I.nucleo] && e().NUCLEOS[I.nucleo].tipo === "bloco") { I.alv = I.alv || {}; I.alv.junta = b(H.junta); }
return I;
}
var D = "Composição do tipo";
function E(G) {
try {
var H = a.Sinapi && Sinapi.obter ? Sinapi.obter(G.codigo) : null;
if (H && H.custoUnitario != null && !(Number(H.custoUnitario) > 0)) return { ok: false, motivo: "a composição " + G.codigo + " está sem preço (R$ 0,00) na base carregada: orce a peça por outra composição ou pela cotação do fornecedor." };
} catch (I) {}
return G;
}
var F = {
GRUPOS: i, baseDe: k, receitaDe: m, fotoDe: n, mudarReceita: q, comPadroes: C, secoes: y,
lerObra: t, aplicarObra: v,
campos: function (G, H, I) {
var J = String(H).replace(/^b2:/, "");
if (/^pc:padrao:/.test(J)) {
var K = J.slice(10), L = b(I, -1); if (!(L >= 0 && L <= 60)) return null;
var M = t(); M.padroes = M.padroes || {}; M.padroes[K] = L; u(M);
A("Padrão da obra: " + K + " = " + h(L) + " mm. Vale para a parede nova; \"Aplicar os padrões a todas as paredes\" refaz as que existem.");
return { soObra: true };
}
var N = m(G && G.tipoParede); if (!N) return null;
var O = q(N, J, I); if (!O) return null;
var P = n(O, true); if (!P || P.erro) { A(P && P.erro ? P.erro : "Não deu para montar essa composição."); return null; }
return { tipoParede: P };
},
paginacao: function (G) {
var H = a.ParedePaginacao, I = z(), J = I && I.editarEstado ? I.editarEstado() : null; if (!H || !G) return null;
var K = J ? J.estado : null, L = (K && c(K.caixas).filter(function (T) { return T.id === G.id; })[0]) || G, M = L.tipoParede || {};
var N = c(M.camadas).filter(function (T) { return T.face === "nucleo"; })[0] || {};
var O = [];
try { if (K && a.BimEdit) { var P = a.BimEdit.vaosDasParedes(K, I.familiaAvaliar ? function (T, U, V) { return I.familiaAvaliar(T, U, V); } : null); O = P[L.id] ? P[L.id].aceitos : []; } } catch (T) { O = []; }
var Q = { paredeId: L.id, paredeNome: L.nome || L.id, tipoRotulo: M.rotulo || "", data: new Date().toLocaleDateString("pt-BR"), vistaAlv: L.inverterFaces ? "fora" : "dentro" };
try { if (a.Gestao && Gestao.obraAtual) { var R = Gestao.obraAtual(); if (R && R.nome) Q.obra = R.nome; } } catch (T) {}
if (M.seco && g()) {
Q.seca = g().paraParede(L, O); Q.chapas = g().CHAPAS;
if (!Q.seca || !Q.seca.ok) Q.motivo = "o quadro seco não fechou (" + ((Q.seca && Q.seca.motivo) || "sem quadro") + ").";
} else if (a.AlvAssentamento3D && K) {
var S = a.AlvAssentamento3D.paginacaoDe(K, L.id);
if (S && S.res) {
Q.alvenaria = S.res;
Q.vaos = c(S.entrada && S.entrada.vaos);
} else Q.motivo = (S && S.motivo) || ("o núcleo \"" + (N.rotulo || N.id || "?") + "\" não é uma alvenaria de peça assentada.");
}
return { html: H.documento(Q), dados: Q };
},
composicaoDoTipo: function (G) {
var H = z(), I = H && H.editarEstado ? H.editarEstado() : null, J = I ? I.estado : null;
var K = (J && c(J.caixas).filter(function (ca) { return ca.id === G.id; })[0]) || G, L = K && K.tipoParede;
if (!L) return { ok: false, motivo: "parede sem tipo: escolha um tipo para o código sair dele." };
if (L.seco) {
if (!g()) return null;
var M = [];
try { if (J && a.BimEdit) { var N = a.BimEdit.vaosDasParedes(J, H.familiaAvaliar ? function (ca, da, ea) { return H.familiaAvaliar(ca, da, ea); } : null); M = N[K.id] ? N[K.id].aceitos : []; } } catch (ca) { M = []; }
var O = g().paraParede(K, M); if (!O || !O.ok) return { ok: false, motivo: "o quadro seco não fechou." };
if (!O.quant.sinapi) return { ok: false, motivo: O.quant.sinapiObs };
var P = L.seco || {}, Q = c(O.quant.chapas).map(function (ca) { return ca.camada; });
var R = [];
if (String(P.montante || "") !== "M70") R.push("montante " + (P.montante || "?") + " (a composição é M70)");
if (Math.abs(b(P.espac, 0) - 0.6) > 1e-6) R.push("montante a " + Math.round(b(P.espac, 0) * 1000) + " mm (a composição é 600)");
if (P.md) R.push("montante duplo");
if (!Q.every(function (ca) { return ca === "chapa_st_125"; })) R.push("chapa que não é ST 12,5 (" + Q.filter(function (ca) { return ca !== "chapa_st_125"; }).join(", ") + ")");
if (R.length) return { ok: false, motivo: "a composição SINAPI de drywall (" + O.quant.sinapi + ") é de chapa ST 12,5 em montante M70 a 600 mm; esta parede tem " + R.join(", ") + " — orce pelo quadro (perfis e chapas) ou ajuste a composição no analítico." };
return E({ ok: true, codigo: String(O.quant.sinapi), medida: "area", origem: "drywall",
obs: "chapa ST 12,5, montante M70 a 600 mm" + (O.quant.la ? "; a lã (SINAPI " + O.quant.la.sinapi + ") é serviço à parte" : "") });
}
var S = a.AlvAssentamento3D, T = a.AlvUnidades;
var U = S && S.familiaDe ? S.familiaDe(K, false) : null, V = U && T ? T.familia(U) : null;
if (!V) return { ok: false, motivo: "o núcleo não é alvenaria de peça assentada nem quadro seco: sem composição do tipo." };
if (!V.comp) return { ok: false, motivo: (c(V.conferir)[0]) || "a família não tem composição SINAPI." };
var W = T.unidade(V.pecas.inteiro), X = c(L.camadas).filter(function (ca) { return ca.face === "nucleo"; })[0], Y = X ? b(X.e, 0) : 0;
if (W && Y > 0 && Math.abs(W.l - Y) > 0.005) return { ok: false, motivo: "a unidade escolhida (" + V.rotulo + ", " + Math.round(W.l * 1000) + " mm) não tem a largura do núcleo (" + Math.round(Y * 1000) + " mm): acerte a unidade ou a espessura do núcleo." };
var Z = L.funcao || "vedacao";
if (V.funcao && V.funcao !== Z) return { ok: false, motivo: "a unidade escolhida é de " + (V.funcao === "estrutural" ? "alvenaria estrutural" : "vedação") + " e a parede é de " + (Z === "estrutural" ? "alvenaria estrutural" : "vedação") + ": a composição da unidade não serve para esta função." };
var _ = L.alv && L.alv.fbk ? String(L.alv.fbk) : "";
if (_ && !(V.compPorClasse && V.compPorClasse[_])) return { ok: false, motivo: "a família " + V.rotulo + " não tem composição SINAPI para fbk " + p(_) + (V.compPorClasse ? " (tem: " + Object.keys(V.compPorClasse).map(p).join(", ") + ")" : "") + ": escolha outra classe ou orce à parte." };
var $ = _ ? V.compPorClasse[_] : V.comp;
var aa = V.compPorClasse ? Object.keys(V.compPorClasse).filter(function (ca) { return V.compPorClasse[ca] === V.comp; })[0] : null;
var ba = V.rotulo + (V.compPorClasse ? " — fbk " + p(_ || aa) + (_ ? "" : " (padrão; troque a classe nas Propriedades)") : "");
return E({ ok: true, codigo: String($), medida: "area", origem: "alvenaria", obs: ba });
},
ROT_TIPO: "Composição do tipo",
codigosDoTipo: function () {
var G = {};
if (g()) Object.keys(g().SINAPI).forEach(function (I) { var J = g().SINAPI[I]; if (J && typeof J === "object") Object.keys(J).forEach(function (K) { G[String(J[K])] = 1; }); });
var H = a.AlvUnidades;
if (H) Object.keys(H.FAMILIAS).forEach(function (I) { var J = H.FAMILIAS[I]; if (J.comp) G[String(J.comp)] = 1; if (J.compPorClasse) Object.keys(J.compPorClasse).forEach(function (K) { G[String(J.compPorClasse[K])] = 1; }); });
return G;
},
usarComposicao: function (G) {
var H = this.composicaoDoTipo(G), I = z();
if (!H || !H.ok) { A((H && H.motivo) || "Sem composição do tipo."); return false; }
if (!I || !I.elementoOrcar) return false;
var J = I.editarEstado ? I.editarEstado() : null, K = (J && c(J.estado.caixas).filter(function (O) { return O.id === G.id; })[0]) || G;
var L = JSON.parse(JSON.stringify(c(K.servicos))), M = false;
if (L.some(function (O) { return String(O.codigo) === H.codigo; })) { A("A composição " + H.codigo + " já está no orçamento desta parede."); return false; }
L.forEach(function (O) { if (!M && O.rotulo === D) { O.codigo = H.codigo; O.medida = "area"; M = true; } });
if (!M) L.unshift({ codigo: H.codigo, medida: "area", fator: 1, rotulo: D });
var N = I.elementoOrcar(K.id, L);
if (N) A((M ? "Composição do tipo trocada por " : "Composição do tipo no orçamento: ") + H.codigo + " (m² de parede, área líquida).");
return N;
},
abrirPaginacao: function (G) {
var H = this.paginacao(G); if (!H) return null;
var I = null; try { I = a.open("", "_blank"); } catch (K) { I = null; }
if (I && I.document) { I.document.open(); I.document.write(H.html); I.document.close(); A("Paginação aberta numa aba nova: Imprimir / salvar PDF."); return "aba"; }
try {
var J = a.document.createElement("a"); J.href = URL.createObjectURL(new Blob([H.html], { type: "text/html" }));
J.download = "paginacao-" + String(G.id).replace(/[^a-z0-9_-]/gi, "") + ".html"; a.document.body.appendChild(J); J.click(); J.remove();
A("A aba nova foi bloqueada: a paginação foi baixada como arquivo.");
} catch (K) {}
return "arquivo";
},
salvarTipo: function (G) {
var H = m(G && G.tipoParede); if (!H) return false;
var I = H.rotulo;
try { if (a.prompt) I = a.prompt("Nome do tipo para esta obra:", H.rotulo) || ""; } catch (L) {}
if (!I) return false;
var J = t(), K = "obra:" + Date.now().toString(36);
H.rotulo = I; J.tipos = J.tipos || {}; J.tipos[K] = H; u(J);
A("Tipo \"" + I + "\" salvo nesta obra — aparece no seletor de Tipo das paredes.");
return K;
},
aplicarATodas: function (G) {
var H = k(G.tipoParede.id), I = [];
B().forEach(function (J) { if (J.id !== G.id && k(J.tipoParede.id) === H) I.push({ op: "ajustar", id: J.id, campos: { tipoParede: d(G.tipoParede) } }); });
if (!I.length) { A("Não há outra parede do tipo \"" + G.tipoParede.rotulo + "\"."); return 0; }
if (z() && z().editarLote) z().editarLote({ op: "lote", id: "pc" + Date.now().toString(36), origem: "paredes", pedido: "Composição de parede em " + I.length + " paredes", ops: I });
A(I.length + " paredes do tipo \"" + G.tipoParede.rotulo + "\" com a mesma composição (Ctrl+Z desfaz tudo).");
return I.length;
},
aplicarPadroes: function () {
var G = (t().padroes) || {}, H = [];
B().forEach(function (I) {
var J = m(I.tipoParede); if (!J) return;
var K = n(C(J, G), /^custom:/.test(String(I.tipoParede.id)) || true);
function L(M) { return JSON.stringify([c(M.camadas).map(function (N) { return [N.id, Math.round(b(N.e) * 1e5)]; }), M.alv && M.alv.junta]); }
if (K && !K.erro && L(K) !== L(I.tipoParede)) H.push({ op: "ajustar", id: I.id, campos: { tipoParede: K } });
});
if (!H.length) { A("Todas as paredes já estão nos padrões da obra."); return 0; }
if (z() && z().editarLote) z().editarLote({ op: "lote", id: "pp" + Date.now().toString(36), origem: "paredes", pedido: "Padrões de revestimento da obra", ops: H });
A(H.length + " paredes refeitas com os padrões da obra (Ctrl+Z desfaz tudo).");
return H.length;
}
};
try { v(); } catch (G) {}
a.ParedeCamadasUI = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
