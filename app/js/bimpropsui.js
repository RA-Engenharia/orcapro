/*RA:be3814dfb8c30c2035a5f6e0bfabfdda:b54ec2791f0104bda01fe474fcf46e24*/
(function (a) {
"use strict";
function b(v) { return Array.isArray(v) ? v : []; }
function c(v) { return v == null ? "" : String(v); }
function d(v) { return typeof v === "number" && isFinite(v); }
function e(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
function f(v, w) { return JSON.stringify(v === undefined ? null : v) === JSON.stringify(w === undefined ? null : w); }
function g() { return a.BimParam || null; }
function h() { return a.BimArq || null; }
var i = "‹vários›";
var j = { comprimento: 1, area: 1, volume: 1, angulo: 1, inclinacao: 1, massa: 1, secao: 1, inteiro: 1, numero: 1 };
function k(v, w) {
var x = String(w), y = b(v && v.caixas).concat(b(v && v.coberturas)).concat(b(v && v.familias)).concat(b(v && v.forros)).concat(b(v && v.rodapes)).concat(b(v && v.volumes)).concat(b(v && v.ambientes));
var z = v && v.terreno; if (z) y = y.concat(b(z.topos), b(z.subregioes), b(z.plataformas), b(z.divisas), b(z.componentes));
y = y.concat(b(v && v.telhados)).concat(b(v && v.bordas)).concat(b(v && v.fundacoes));
for (var A = 0; A < y.length; A++) if (y[A] && String(y[A].id) === x) return y[A];
return null;
}
function l(v) { return !!v && (v.nivelBase != null || v.nivelId != null) && v.deslocBase != null; }
function m(v, w) {
var x = c(v).trim().replace(/\s+/g, " ");
if (!x) return { ok: false, erro: "Digite um valor." };
var y = /^(-?[\d.,]+)\s*(mm|cm|m|m²|m2|m³|m3|°|%|kg|kg\/m|cm²|cm⁴|cm³|cm⁶|m²\/m|L|litros?)?$/i.exec(x);
if (!y) return { ok: false, erro: "Número inválido: \"" + x + "\"." };
var z = y[1];
if (z.indexOf(",") >= 0) z = z.replace(/\./g, "").replace(",", ".");
else if ((z.match(/\./g) || []).length > 1) z = z.replace(/\./g, "");
else if (w === "L" && /^-?[1-9]\d{0,2}\.\d{3}$/.test(z)) z = z.replace(".", "");
var A = parseFloat(z);
if (!isFinite(A)) return { ok: false, erro: "Número inválido: \"" + x + "\"." };
var B = (y[2] || "").toLowerCase(); if (/^litros?$/.test(B)) B = "l";
if (w === "m" && B === "cm") A = A / 100;
else if (w === "m" && B === "mm") A = A / 1000;
else if (B && w && B !== w.toLowerCase() && !(B === "m2" && w === "m²") && !(B === "m3" && w === "m³")) return { ok: false, erro: "Unidade \"" + y[2] + "\" não serve aqui (o parâmetro é em " + w + ")." };
return { ok: true, valor: Math.round(A * 1e6) / 1e6 };
}
function n(v, w) {
var x = (Math.round(v * Math.pow(10, w)) / Math.pow(10, w)).toFixed(w), y = x.charAt(0) === "-";
if (y) x = x.slice(1);
var z = x.split(".");
return (y ? "-" : "") + z[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (z[1] ? "," + z[1] : "");
}
function o(v, w) {
if (!d(Number(v))) return "";
var x = a.BimUnidades ? a.BimUnidades.campo(v, w) : null; if (x != null) return x;
var y = g(), z = y ? y.formatar(Number(v), w) : String(v), A = w && w.un;
if (A && z.slice(-(A.length + 1)) === " " + A) z = z.slice(0, -(A.length + 1));
else if (A && z.slice(-A.length) === A) z = z.slice(0, -A.length);
return z;
}
var p = ["Altura_montagem", "Circuito", "Circuito_quadro", "Comando", "Comandos", "Esquemas", "Origem", "Ambiente_ligacao"];
function q(v) { return v === "dispositivo_eletrico" || v === "luminaria" || v === "equipamento_eletrico"; }
function r(v, w) {
var x = null; try { x = v.deps && typeof v.deps.familia === "function" ? v.deps.familia(w) : null; } catch (z) { x = null; }
var y = c(x && x.mep && x.mep.peca);
return y === "caixa_4x2" || y === "caixa_4x4" ? "caixa_parede" : y;
}
function s(v) {
var w = /^([spi])(\d)$/.exec(c(v)); if (!w) return "";
var x = w[1] === "p" ? "paralelo" : (w[1] === "i" ? "intermediario" : "simples"), y = [], z;
for (z = 0; z < +w[2]; z++) y.push(x);
return y.join(",");
}
var t = {
VARIOS: i,
contexto: function (v, w, x) {
var y = g(); x = x || {};
w = w || {};
if (a.BimUnidades) a.BimUnidades.usar(v);
return {
estado: v, deps: w, niveis: b(w.niveis),
res: y ? y.resolver(v, w) : { pecas: [], porId: {}, avisos: [] },
catalogos: x.catalogos || {},
restr: x.restr || (a.BimArqUI && a.BimArqUI._restrPeca ? function (z, A, B) { return a.BimArqUI._restrPeca(z, A, B); } : null)
};
},
editor: function (v, w, x, y) {
var z = (y && y.lado) || "instancia";
var A = c(w.escrita), B = { tipo: "texto", opcoes: null, un: w.un || "", faixa: w.faixa || null, leitura: false, motivo: "" };
if (j[w.dado]) B.tipo = "numero";
else if (w.dado === "simnao") B.tipo = "simnao";
else if (w.dado === "lista" || w.dado === "fase") { B.tipo = "lista"; B.opcoes = b(w.opcoes).map(function (S) { return { id: String(S), rotulo: String(S) }; }); }
if (w.dado === "fase" && a.BimFases && a.BimFases.opcoesProps && v && v.estado) B.opcoes = a.BimFases.opcoesProps(v.estado, w.id);
else if (w.dado === "material" && (w.fonte === "familia" || /^ajustarTipo\.valores\.fam:/.test(A))) {
B.tipo = "lista"; var C = {}, D = a.FamiliasMob, E = [];
if (D && D.MAT) Object.keys(D.MAT).forEach(function (S) { E.push(D.MAT[S]); });
if (D && D.TECIDOS) E = E.concat(D.TECIDOS);
var F = b(x)[0] && b(x)[0].porId && b(x)[0].porId[w.id] ? c(b(x)[0].porId[w.id].valor) : "";
if (F) E.unshift(F);
var G = a.EsquadriaReal, H = b(x)[0] ? b(x)[0].categoria : "";
if ((H === "porta" || H === "janela" || /vidro/i.test(c(w.campo || w.id) + " " + c(w.rotulo))) && G && G.materiais) E = (F ? [F] : []).concat(G.materiais(w.campo || w.id, F));
B.opcoes = E.filter(function (S) { var T = c(S).toLowerCase(); if (!S || C[T]) return false; C[T] = 1; return true; }).map(function (S) { return { id: S, rotulo: S }; });
} else if (w.dado === "material") {
var I = h(); B.tipo = "lista";
B.opcoes = I ? Object.keys(I.MATERIAIS).map(function (S) { return { id: S, rotulo: I.MATERIAIS[S].rotulo }; }) : [];
} else if (w.dado === "materialProjeto") {
var J = a.BimMateriaisUI; B.tipo = "lista";
try { B.opcoes = J && J.opcoesProps ? J.opcoesProps() : null; } catch (S) { B.opcoes = null; }
if (!B.opcoes || !B.opcoes.length) B.opcoes = [{ id: "", rotulo: "<Por categoria>" }];
} else if (w.dado === "nivel") {
B.tipo = "lista";
B.opcoes = (/restricaoSuperior$/.test(A) ? [{ id: "", rotulo: "Não conectada" }] : []).concat(v.niveis.map(function (S) { return { id: String(S.id), rotulo: c(S.nome) }; }));
}
function K(S) { B.leitura = true; B.motivo = S; return B; }
if (w.leitura || !A) return K(w.fonte === "derivado" ? "Calculado pelo modelo." : "Somente leitura.");
if (A === "instAlterar.dn") { var L = t.dnsComuns(v, x); if (L.length) { B.tipo = "lista"; B.opcoes = L.map(function (S) { return { id: String(S), rotulo: String(S) }; }); } }
var M = x.some(function (S) { var T = g() && g().REGISTRO[S.categoria]; return T && T.virtual; });
if (M) return K("Lance e patamar seguem a escada: edite a escada.");
if (A === "ajustarTipo.ids") return K("Troque o tipo no seletor do topo.");
if (A === "ajustarTipo.nome") return K("Use \"Renomear…\" em Editar tipo.");
if (A === "família (tipo)") return K("É do tipo da família: troque o tipo ou use Editar família.");
if (A === "ajustar.tipoParede") return K("As camadas vêm do tipo de parede: troque o tipo no seletor do topo.");
if (A === "ajustar.anexarTopo") return K("Use o comando Anexar topo.");
if (/^ajustarTipo\.valores\.perfil$/.test(A)) {
if (z !== "tipo") return K("É do tipo: use Editar tipo.");
var N = x.some(function (S) { var T = k(v.estado, S.id); return !(T && T.perfil && t.chavePerfil(w.id, T.perfil.forma)); });
if (N) return K("Esta medida não existe nesta forma de seção.");
B.tipo = "numero"; return B;
}
if (/^ajustarTipo\.valores\./.test(A) && z === "instancia") B.tipoAfeta = true;
if (w.fonte === "familia" && B.tipo === "numero" && !B.faixa && w.dado !== "angulo") B.faixa = { min: 0, max: null };
var O = /^ajustar\.restricoes\.(\w+)$/.exec(A) || (/^ajustar\.escada\.(desnivel|base)$/.test(A) && x.every(function (S) { return l(k(v.estado, S.id)); }) ? [0, /desnivel$/.test(A) ? "alturaNaoConectada" : "deslocBase"] : null);
if (O) {
var P = O[1];
if (!v.niveis.length) return K("A obra não tem níveis: crie os níveis para prender a peça.");
for (var Q = 0; Q < x.length; Q++) {
var R = k(v.estado, x[Q].id);
if (!R) return K("Peça não encontrada.");
if (P !== "nivelBase" && !l(R)) return K("Prenda a peça a um nível (restrição da base) para editar.");
if (P === "deslocSuperior" && R.restricaoSuperior == null) return K("Restrição superior: não conectada.");
if (P === "alturaNaoConectada" && R.restricaoSuperior != null) return K("A altura vem dos níveis (restrição superior).");
}
B.restricao = P;
if (P === "alturaNaoConectada" && !B.faixa) B.faixa = { min: 0.1, max: 60 };
if ((P === "deslocBase" || P === "deslocSuperior") && !B.faixa) B.faixa = { min: -200, max: 200 };
}
return B;
},
bruto: function (v, w, x, y) {
var z = c(w.escrita), A = k(v.estado, x.id);
if (w.dado === "nivel" && A) {
if (/restricaoSuperior$/.test(z)) return A.restricaoSuperior != null ? String(A.restricaoSuperior) : "";
if (/nivelBase$/.test(z)) return A.nivelBase != null ? String(A.nivelBase) : (A.nivelId != null ? String(A.nivelId) : "");
if (z === "forro.nivelId" || z === "telhado.nivelId" || z === "fundacao.nivelId") return A.nivelId != null ? String(A.nivelId) : "";
if (z === "p11.plataforma.nivelId") return A.nivelId != null ? String(A.nivelId) : "";
if (/^ajustarAmbiente\.limiteSuperior$/.test(z)) return A.limiteSuperior != null ? String(A.limiteSuperior) : (A.nivelId != null ? String(A.nivelId) : "");
}
if (w.dado === "material" && A && A.material) return String(A.material);
if (w.dado === "materialProjeto") return A && A.materialProj ? String(A.materialProj) : "";
return y ? y.valor : null;
},
modelo: function (v, w, x) {
var y = g(), z = v.res, A = b(w).map(function (K) { return z.porId[String(K)]; }).filter(Boolean);
var B = [], C = {};
A.forEach(function (K) { if (!C[K.categoria]) { C[K.categoria] = { cat: K.categoria, nome: K.nomeCategoria, n: 0 }; B.push(C[K.categoria]); } C[K.categoria].n++; });
if (!x || (x !== "comum" && !C[x])) x = B.length === 1 ? B[0].cat : "comum";
if (x === "comum" && B.length === 1) x = B[0].cat;
var D = x === "comum" ? A : A.filter(function (K) { return K.categoria === x; });
var E = { pecas: D, ids: D.map(function (K) { return K.id; }), cats: B, filtro: x, secoes: [], tipo: null, marcaCat: null };
if (!D.length || !y) return E;
var F = y.secoes(D[0], { lado: "instancia" });
F.forEach(function (K) {
var L = [];
K.itens.forEach(function (M) {
var N = M.def;
if (D.some(function (U) { return !U.porId[N.id] || U.porId[N.id].def.lado !== "instancia"; })) return;
var O = D.map(function (U) { return U.porId[N.id].def; });
var P = O.every(function (U) { return U.escrita === N.escrita && U.dado === N.dado; }) ? t.editor(v, N, D) : { tipo: "texto", leitura: true, motivo: "Categorias diferentes: edite uma de cada vez." };
var Q = D.map(function (U) { return t.bruto(v, N, U, U.porId[N.id]); });
var R = Q.some(function (U) { return !f(U, Q[0]); });
var S = D[0].porId[N.id];
var T = !!N.orcSoAco && D.some(function (U) { var V = U.porId[N.id]; return !(V && V.valorOrc != null); });
L.push({ id: N.id, nome: N.nome, grupo: N.grupo, def: N, dado: N.dado, un: N.un || "", orc: T ? null : (N.orc || null),
valor: R ? null : S.valor, bruto: R ? null : Q[0], texto: R ? i : S.texto, varios: R, editor: P });
});
if (a.BimUnidades) a.BimUnidades.linhas([{ linhas: L }]);
if (L.length) E.secoes.push({ grupo: K.grupo, linhas: L });
});
if (x !== "comum") {
var G = D[0], H = D.every(function (K) { return K.tipoId === G.tipoId; });
var I = G.porId.ELEM_FAMILY_PARAM ? G.porId.ELEM_FAMILY_PARAM.valor : (y.REGISTRO[G.categoria] ? y.REGISTRO[G.categoria].familia : null);
E.tipo = { cat: G.categoria, tipoId: H ? G.tipoId : null, nome: H ? G.tipoNome : i, familia: I || G.nomeCategoria, varios: !H, n: D.length,
editavel: H && !(y.REGISTRO[G.categoria] && y.REGISTRO[G.categoria].virtual) };
var J = y.REGISTRO[G.categoria]; if (J && J.prefixo && !J.virtual) E.marcaCat = G.categoria;
}
return E;
},
dnsComuns: function (v, w) {
var x = a.BimInst; if (!x || !v || !v.estado || !v.estado.instalacoes) return [];
var y = {}, z = null, A = null;
b(v.estado.instalacoes.trechos).forEach(function (B) { y[B.id] = B; });
b(w).forEach(function (B) {
var C = c(B && B.id), D = [];
if (y[C]) D.push(y[C].material);
else {
if (!z) { try { z = x.rede(v.estado, v.deps && v.deps.avaliarFam); } catch (F) { z = { conexoes: [] }; } }
var E = z.conexoes.filter(function (F) { return F.id === C; })[0];
if (E) b(E.ramos).forEach(function (F) { if (y[F]) D.push(y[F].material); });
}
D.forEach(function (F) { var G = x.MATERIAIS[F], H = G && !G.secao ? b(G.dns) : []; A = A == null ? H.slice() : A.filter(function (I) { return H.indexOf(I) >= 0; }); });
});
return A || [];
},
lerValor: function (v, w, x) {
if (v.tipo === "numero") {
var y = (a.BimUnidades && a.BimUnidades.ler(x, w)) || m(x, w.un || "");
if (!y.ok) return y;
if (w.dado === "inteiro") { if (Math.abs(y.valor - Math.round(y.valor)) > 1e-9) return { ok: false, erro: "Use um número inteiro." }; y.valor = Math.round(y.valor); }
var z = v.faixa;
if (z && ((z.min != null && y.valor < z.min - 1e-9) || (z.max != null && y.valor > z.max + 1e-9))) {
var A = w.dado === "comprimento" ? 2 : 2;
if (z.max == null) return { ok: false, erro: "Valor inválido: não pode ser menor que " + n(z.min, A) + (w.un ? " " + w.un : "") + "." };
return { ok: false, erro: "Fora da faixa: de " + n(z.min, A) + " a " + n(z.max, A) + (w.un ? " " + w.un : "") + "." };
}
return y;
}
if (v.tipo === "simnao") return { ok: true, valor: x === true || x === "true" || x === "Sim" || x === 1 };
if (v.tipo === "lista") {
var B = c(x);
if (!b(v.opcoes).some(function (C) { return C.id === B; })) return { ok: false, erro: "Opção que não existe: \"" + B + "\"." };
return { ok: true, valor: B };
}
return { ok: true, valor: c(x).trim() };
},
validarMarca: function (v, w, x) {
var y = g(), z = c(x).trim();
if (z.length > 24) return { ok: false, erro: "A marca tem no máximo 24 caracteres." };
if (!z) return { ok: true };
var A = {}, B = {};
w.forEach(function (G) { var H = v.res.porId[G]; if (H) { A[H.categoria] = (A[H.categoria] || 0) + 1; (B[H.categoria] = B[H.categoria] || {})[H.chaveMarca || "id:" + G] = 1; } });
var C = Object.keys(A).filter(function (G) { return Object.keys(B[G]).length > 1; })[0];
if (C) return { ok: false, erro: "A marca \"" + z + "\" ficaria repetida em " + A[C] + " peças de " + y.REGISTRO[C].nome + (C === "porta" || C === "janela" ? " de modelos ou medidas diferentes. Escolha só as iguais, ou deixe vazio para a automática." : ". Deixe vazio para a automática ou use Renumerar.") };
for (var D = 0; D < w.length; D++) {
var E = y.opMarcar(v.res, w[D], z);
if (!E.ok) { var F = v.res.porId[w[D]]; return { ok: false, erro: /já é de outra/.test(E.motivo) && F ? "A marca \"" + z + "\" já está em outra peça de " + F.nomeCategoria + (F.chaveMarca ? ", de outro modelo ou medida: só as iguais dividem a marca." : ": a marca não repete na categoria.") : E.motivo }; }
}
return { ok: true };
},
opRenumerar: function (v, w) { var x = g(); return x ? x.opRenumerar(v.res, w) : { ok: false, motivo: "Registro não carregado." }; },
SECAO: {
STRUCTURAL_SECTION_COMMON_HEIGHT: { ret: "h", circ: "d", I: "d", U: "d", L: "a", "tubo-ret": "h", "tubo-circ": "D" },
STRUCTURAL_SECTION_COMMON_WIDTH: { ret: "b", circ: "d", I: "bf", U: "bf", L: "b", "tubo-ret": "b", "tubo-circ": "D" },
STRUCTURAL_SECTION_ISHAPE_WEBTHICKNESS: { I: "tw", U: "tw" },
STRUCTURAL_SECTION_ISHAPE_FLANGETHICKNESS: { I: "tf", U: "tf" }
},
chavePerfil: function (v, w) { var x = t.SECAO[v]; return x && x[w] ? x[w] : null; },
valoresPerfil: function (v) {
var w = h(); if (!v || !v.perfil || !w || !w.PERFIS[v.perfil.forma]) return null;
var x = { forma: v.perfil.forma, perfil: null };
w.PERFIS[v.perfil.forma].campos.forEach(function (y) { if (d(Number(v.perfil[y[0]]))) x[y[0]] = Number(v.perfil[y[0]]); });
if (v.material) x.material = v.material;
return x;
},
opsEdicao: function (v, w, x, y) {
var z = g(), A = c(x.escrita), B = [], C = null;
function D(ra) { C = C || ra; }
var E;
if ((E = /^ajustar\.restricoes\.(\w+)$/.exec(A)) || (E = /^ajustar\.escada\.(desnivel|base)$/.exec(A))) {
var F = E[1] === "desnivel" ? "alturaNaoConectada" : (E[1] === "base" ? "deslocBase" : E[1]);
w.forEach(function (ra) {
var sa = k(v.estado, ra); if (!sa) return D("Peça não encontrada: " + ra + ".");
if (/^ajustar\.escada\./.test(A) && !l(sa)) {
var ta = {}; ta[E[1]] = y; B.push({ op: "ajustar", id: sa.id, campos: { escada: ta } }); return;
}
var ua = v.restr ? v.restr(sa, F, F === "nivelBase" || F === "restricaoSuperior" ? y : String(y)) : null;
if (!ua) return D("Esta restrição não se aplica a esta peça agora.");
B.push({ op: "ajustar", id: sa.id, campos: { restricoes: ua } });
});
} else if ((E = /^ajustar\.escada\.(\w+)$/.exec(A))) {
w.forEach(function (ra) { var sa = {}; sa[E[1]] = y; B.push({ op: "ajustar", id: ra, campos: { escada: sa } }); });
} else if (A === "marcar.marca") {
var G = t.validarMarca(v, w, y);
if (!G.ok) return { ok: false, erro: G.erro };
w.forEach(function (ra) { B.push({ op: "marcar", id: ra, marca: c(y).trim() }); });
} else if ((E = /^marcar\.params\.(.+)$/.exec(A))) {
w.forEach(function (ra) { var sa = {}; sa[E[1]] = y === "" ? null : y; B.push({ op: "marcar", id: ra, params: sa }); });
} else if ((E = /^marcar\.(\w+)$/.exec(A))) {
w.forEach(function (ra) { var sa = { op: "marcar", id: ra }; sa[E[1]] = c(y); B.push(sa); });
} else if ((E = /^ajustarTipo\.valores\.(.+)$/.exec(A))) {
var H = {};
w.forEach(function (ra) {
var sa = v.res.porId[ra]; if (!sa) return;
var ta = sa.categoria + "|" + sa.tipoId; if (H[ta]) return; H[ta] = 1;
var ua = {}; ua[E[1]] = y;
var va = a.HidFamBocas, wa = k(v.estado, ra);
if (va && va.validarValoresTipo && wa && wa.famId && v.deps && v.deps.avaliarFam) { var xa = va.validarValoresTipo(v.estado, v.deps.avaliarFam, wa, ua); if (xa) { D(xa); return; } }
var ya = z.editarTipo(v.estado, sa.categoria, sa.tipoId, ua, null, v.deps);
if (ya.ok) B.push(ya.op); else D(ya.motivo);
});
} else if ((E = /^rodape\.(altura|espessura|embutido|face|material)$/.exec(A))) {
var I = a.BimRodape, J = {};
if (!I) return { ok: false, erro: "O motor do rodapé (js/bimrodape.js) não carregou." };
w.forEach(function (ra) {
var sa = I.chavePeca(ra); if (!sa || J[sa.spec]) return; J[sa.spec] = 1;
var ta = {}, ua = E[1];
if (ua === "altura" || ua === "espessura") ta[ua] = Number(y);
else if (ua === "embutido") ta.embutido = y === true || y === "true" || y === "Sim";
else if (ua === "face") ta.face = ({ Dentro: "dentro", Fora: "fora", Ambas: "ambas" })[c(y)] || c(y).toLowerCase();
else ta.material = /^(|piso|igual ao piso)$/i.test(c(y).trim()) ? "piso" : c(y).trim();
var va = I.op(sa.spec, ta); if (va) B.push(va); else D("Valor inválido para o rodapé.");
});
} else if (A === "forro.delimitaAmbiente") {
w.forEach(function (ra) { B.push({ op: "forro", id: ra, delimitaAmbiente: y === false ? false : null }); });
} else if ((E = /^forro\.(nivelId|deslocNivel|inclinacao|dirInclinacao)$/.exec(A))) {
w.forEach(function (ra) { var sa = { op: "forro", id: ra }; sa[E[1]] = E[1] === "nivelId" ? (y === "" || y == null ? null : String(y)) : (y === "" || y == null ? null : Number(y)); B.push(sa); });
} else if ((E = /^p11\.(topossolido|subregiao|plataforma|divisa|compTerreno)\.(\w+)$/.exec(A))) {
w.forEach(function (ra) {
var sa = { op: E[1], id: ra }, ta = y === "" || y == null ? null : y;
if (ta !== null && (E[2] === "nivelId" || E[2] === "nome" || E[2] === "material")) ta = String(ta);
else if (ta !== null && E[2] !== "rotularMestras") ta = Number(ta);
sa[E[2]] = ta; B.push(sa);
});
} else if (A === "forro.seguir" || A === "laje.seguir") {
var K = a.BimContorno, L = [], M = A === "forro.seguir";
if (!K || !K.vincularArestas) return { ok: false, erro: "O motor do contorno (js/bimcontorno.js) não carregou." };
for (var N = 0; N < w.length; N++) {
var O = k(v.estado, w[N]);
if (!O || b(O.contorno).length < 3 || O.modo === "automatico" || b(O.contorno).some(function (ra) { return ra && ra.m; })) return { ok: false, erro: M ? "Seguir as paredes vale para o forro por contorno (o automático já se refaz pelas paredes)." : "Seguir as paredes vale para a laje/piso por contorno." };
var P = K.ROT_PECA ? K.ROT_PECA[M ? "forro" : "laje"] : null, Q = M ? "interna" : (K.alinharDaLaje ? K.alinharDaLaje(O) : "externa");
var R = JSON.parse(JSON.stringify(O.contorno));
var S = function (ra) { var sa = ra.map(function (ta) { var ua = { x: ta.x, z: ta.z }; if (ta.pr != null && ta.pr !== "") { ua.pr = ta.pr; if (ta.pf) ua.pf = ta.pf; if (ta.po != null) ua.po = ta.po; } return ua; }); return M ? { op: "forro", id: O.id, contorno: sa } : { op: "ajustar", id: O.id, campos: { contorno: sa } }; };
if (y === "Não") B.push(S(K.desvincular(R)));
else {
var T = K.vincularArestas(v.estado.caixas, R, { alinhar: Q, nome: P && P.nome, de: P && P.de, rot: P && P.rot });
if (!T.ok) return { ok: false, erro: (T.motivo || "Não deu para ligar às paredes.") + " " + (T.corrigir || "") };
B.push(S(T.contorno)); L.push((M ? "Forro " : "Laje ") + O.id + ": " + T.resumo);
}
}
if (L.length) return { ok: true, ops: B, avisos: L };
} else if (A === "ima.seguir") {
var U = a.BimIma, V = [];
if (!U || !U.ajustarPeca) return { ok: false, erro: "O motor do ímã da estrutura (js/bimima.js) não carregou." };
for (var W = 0; W < w.length; W++) {
var X = k(v.estado, w[W]);
if (!X || !U.tipoDe(X)) return { ok: false, erro: "Seguir as paredes vale para viga e pilar retos (a curva ou a inclinada demais não segue)." };
if (y === "Não") { var Y = U.soltar(X); if (Y) B.push(Y); }
else {
var Z = U.ajustarPeca(v.estado, X.id);
if (!Z.ok) return { ok: false, erro: (Z.motivo || "Não deu para ligar às paredes.") + " " + (Z.corrigir || "") };
B.push(Z.op); V.push((X.tipo === "pilar" ? "Pilar " : "Viga ") + X.id + ": " + Z.resumo);
}
}
if (V.length) return { ok: true, ops: B, avisos: V };
} else if (A === "telhado.seguir") {
var _ = a.BimContorno, $ = [];
if (!_ || !_.vincularArestas) return { ok: false, erro: "O motor do contorno (js/bimcontorno.js) não carregou." };
for (var aa = 0; aa < w.length; aa++) {
var ba = k(v.estado, w[aa]);
if (!ba || ba.modo === "extrusao" || b(ba.contorno).length < 3) return { ok: false, erro: "Seguir as paredes vale para o telhado por perímetro." };
var ca = a.BimTelhado && a.BimTelhado.contornoComInclinacoes ? a.BimTelhado.contornoComInclinacoes(ba) : ba.contorno;
if (y === "Não") B.push({ op: "telhado", id: ba.id, contorno: _.desvincular(ca) });
else {
var da = _.vincularArestas(v.estado.caixas, ca, { alinhar: "externa" });
if (!da.ok) return { ok: false, erro: (da.motivo || "Não deu para ligar às paredes.") + " " + (da.corrigir || "") };
B.push({ op: "telhado", id: ba.id, contorno: da.contorno }); $.push("Telhado " + ba.id + ": " + da.resumo);
}
}
if ($.length) return { ok: true, ops: B, avisos: $ };
} else if ((E = /^(telhado|borda|fundacao|platibanda)\.(\w+)$/.exec(A))) {
var ea = { nivelId: 1, unir: 1, inclinacoes: 1 };
w.forEach(function (ra) {
var sa = { op: E[1], id: ra };
sa[E[2]] = y === "" || y == null ? null : (ea[E[2]] ? String(y) : (E[2] === "nEstacas" ? Math.round(Number(y)) : Number(y)));
B.push(sa);
});
} else if ((E = /^ajustarAmbiente\.(\w+)$/.exec(A))) {
w.forEach(function (ra) { var sa = {}; sa[E[1]] = y === "" || y == null ? null : y; B.push({ op: "ajustarAmbiente", id: ra, campos: sa }); });
} else if ((E = /^volagua\.(ligada|altura|litros|pct)$/.exec(A))) {
w.forEach(function (ra) {
var sa = {}; if (E[1] === "ligada") { B.push({ op: "volProps", id: ra, agua: y ? {} : null }); return; }
if (y !== "" && y != null) sa[E[1]] = y;
B.push({ op: "volProps", id: ra, agua: sa });
});
} else if (A === "ajustar.tipoPiso") {
w.forEach(function (ra) { B.push({ op: "ajustar", id: ra, campos: { tipoPiso: y } }); });
} else if (A === "ajustar.linhaLoc") {
w.forEach(function (ra) { B.push({ op: "ajustar", id: ra, campos: { linhaLoc: y } }); });
} else if (A === "instSistema.nome") {
w.forEach(function (ra) { B.push({ op: "instSistema", id: ra, nome: c(y).trim() }); });
} else if ((E = /^instCota\.(p1|p2)$/.exec(A))) {
var fa = a.BimInst, ga = Number(y); if (!isFinite(ga)) return { ok: false, erro: "Cota inválida." };
if (!fa || !fa.moverCota) return { ok: false, erro: "Motor das instalações não carregado." };
for (var ha = 0; ha < w.length; ha++) {
var ia = fa.moverCota(v.estado, w[ha], E[1], ga);
if (!ia.ok) return { ok: false, erro: ia.erro };
ia.ops.forEach(function (ra) { B.push(ra); });
}
} else if ((E = /^instAlterar\.(dn)$/.exec(A))) {
var ja = Number(y); if (!(ja > 0)) return { ok: false, erro: "DN inválido." };
var ka = a.BimInst, L = v.deps && v.deps.avaliarFam;
if (ka && ka.trocarDn && v.estado && v.estado.instalacoes) {
var la = ka.trocarDn(v.estado, L, w, ja);
if (!la.ok) return { ok: false, erro: la.erro };
la.ops.forEach(function (ra) { B.push(ra); });
if (!B.length) return { ok: false, erro: (la.avisos[0] || "Nada para mudar.") };
return { ok: true, ops: B, avisos: la.avisos };
}
w.forEach(function (ra) { B.push({ op: "instAlterar", id: ra, dn: ja }); });
} else if ((E = /^ajustar\.(estrut|rampa|guarda)\.(\w+)$/.exec(A))) {
w.forEach(function (ra) {
var sa = k(v.estado, ra); if (!sa) return D("Peça não encontrada: " + ra + ".");
var ta = E[2], ua = y, va = {}, wa = {};
if (E[1] === "estrut" && (ta === "deslocNivelIni" || ta === "deslocNivelFim")) {
var xa = ta === "deslocNivelIni" ? "dIni" : "dFim", ya = z.valor(v.res.porId[ra], ta === "deslocNivelIni" ? "STRUCTURAL_BEAM_END0_ELEVATION" : "STRUCTURAL_BEAM_END1_ELEVATION");
if (!d(Number(ya)) || !d(Number(ua))) return D("Deslocamento inválido.");
ua = Math.round((Number(ua) - (Number(ya) - (Number(sa[xa]) || 0))) * 1e6) / 1e6; ta = xa;
}
va[ta] = ua === "" || ua == null ? null : ua; wa[E[1]] = va;
B.push({ op: "ajustar", id: ra, campos: wa });
});
} else if ((E = /^graute\.(\w+)$/.exec(A))) {
var ma = a.BimGraute, na = ma && ma.normalizar ? ma.normalizar(E[1], y) : y;
if (na === undefined) return { ok: false, erro: "Valor que não vale para este parâmetro." };
w.forEach(function (ra) { var sa = {}; sa[E[1]] = na; B.push({ op: "graute", id: ra, campos: sa }); });
} else if ((E = /^instancia\.inst\.(.+)$/.exec(A))) {
var oa = a.HidFamBocas, pa = v.deps && v.deps.avaliarFam;
if (oa && oa.validarEdicao && pa && v.estado) { var qa = oa.validarEdicao(v.estado, pa, w, E[1], y); if (!qa.ok) return { ok: false, erro: qa.erro }; }
w.forEach(function (ra) { var sa = {}; sa[E[1]] = y; B.push({ op: "instancia", id: ra, inst: sa }); });
} else if ((E = /^ajustarAmbiente\.(\w+)$/.exec(A))) {
w.forEach(function (ra) {
if (!k(v.estado, ra)) return D("Ambiente não encontrado: " + ra + ".");
var sa = {}; sa[E[1]] = (y === "" || y == null) ? null : y;
B.push({ op: "ajustarAmbiente", id: ra, campos: sa });
});
} else return { ok: false, erro: "Este parâmetro não se edita aqui." };
if (C) return { ok: false, erro: C };
if (!B.length) return { ok: false, erro: "Nada para mudar." };
return { ok: true, ops: B };
},
empacotar: function (v, w, x) {
if (!v || !v.length) return null;
if (v.length === 1) return v[0];
return { op: "lote", id: "props-" + (x != null ? x : Date.now().toString(36)), origem: "propriedades", pedido: c(w).slice(0, 300), ops: v };
},
tiposDisponiveis: function (v, w, x) {
var y = g(), z = [], A = {};
function B(G) { if (A[G.id]) return; A[G.id] = 1; z.push(G); }
var C = y && y.REGISTRO[w], D = C && C.familia ? C.familia : null;
var E = v.catalogos || {};
if (q(w) && x) {
b(typeof E.familia === "function" ? E.familia(x) : []).forEach(function (G) { B({ id: String(x) + "|" + G.id, nome: G.nome, familia: G.familia || D || "", origem: "familia", famId: String(x), tipoFam: G.id, legado: !!G.legado }); });
var F = r(v, x);
if (F && typeof E.familiasDaCategoria === "function") b(E.familiasDaCategoria(w)).forEach(function (G) {
if (String(G.id) === String(x) || r(v, G.id) !== F) return;
if (w === "luminaria" && a.EleSimbolos && !a.EleSimbolos.mesmaMontagem(x, G.id)) return;
b(G.tipos).forEach(function (H) { B({ id: String(G.id) + "|" + H.id, nome: H.nome, familia: G.nome || String(G.id), origem: "familia", famId: String(G.id), tipoFam: H.id, legado: !!H.legado }); });
});
if (z.length) return z;
}
if (w === "porta" || w === "janela" || w === "generico") {
b(typeof E.familia === "function" ? E.familia(x) : []).forEach(function (G) { B({ id: String(x) + "|" + G.id, nome: G.nome, familia: G.familia || D || "", origem: "familia", famId: String(x), tipoFam: G.id, legado: !!G.legado }); });
if (w !== "generico" && typeof E.familiasDaCategoria === "function") {
b(E.familiasDaCategoria(w)).forEach(function (G) {
if (String(G.id) === String(x)) return;
b(G.tipos).forEach(function (H) { B({ id: String(G.id) + "|" + H.id, nome: H.nome, familia: G.nome || String(G.id), origem: "familia", famId: String(G.id), tipoFam: H.id }); });
});
}
return z;
}
if (E[w] && E[w].length) E[w].forEach(function (G) {
var H = { id: String(G.id), nome: G.nome, familia: G.familia || D, origem: "catalogo" };
var I = Object.getOwnPropertyDescriptor(G, "campos");
if (I && I.get) Object.defineProperty(H, "campos", { enumerable: true, configurable: true, get: I.get }); else H.campos = G.campos;
B(H);
});
b(y ? y.tipos(v.estado, w, v.deps) : []).forEach(function (G) {
if (A[G.id]) return;
B({ id: String(G.id), nome: G.nome, familia: D, origem: G.projeto ? "projeto" : "uso", valores: G.valores, instancias: G.instancias });
});
return z;
},
opsTrocarTipo: function (v, w, x, y) {
var z = g(), A = [];
if (!y) return { ok: false, erro: "Tipo não encontrado." };
w = w.filter(function (K) { var L = v.res.porId[K]; return L && L.categoria === x && L.tipoId !== y.id; });
if (!w.length) return { ok: false, erro: "As peças já são deste tipo." };
if (y.origem === "familia") {
var B = v.deps || {};
if (y.famId != null && z && z.catFamilia && z.catFamilia({ famId: y.famId }, B) !== x) return { ok: false, erro: "Esta família não é de " + (z && z.REGISTRO[x] ? z.REGISTRO[x].nome.toLowerCase() : x) + "." };
if (x === "generico" && y.famId != null && w.some(function (K) { var L = k(v.estado, K); return L && String(L.famId) !== String(y.famId); })) return { ok: false, erro: "Em modelos genéricos o tipo troca só dentro da mesma família." };
var C = y.famId != null && typeof B.familia === "function" ? B.familia(y.famId) : null;
w.forEach(function (K) {
var L = k(v.estado, K), M = { op: "instancia", id: K, tipoId: String(y.tipoFam) };
if (y.famId != null && L && String(L.famId) !== String(y.famId)) {
M.famId = String(y.famId);
var N = {}, O = {}; b(C && C.parametros).forEach(function (P) { if (P && P.escopo === "instancia" && !P.formula) O[P.nome] = 1; });
if (q(x)) p.forEach(function (P) { O[P] = 1; });
Object.keys(L.inst || {}).forEach(function (P) { if (O[P]) N[P] = L.inst[P]; });
if (Object.keys(N).length) M.inst = N;
}
if (L && L.inst && L.inst.Esquemas && x === "dispositivo_eletrico" && r(v, y.famId || L.famId) === "interruptor") {
M.inst = M.inst || {}; M.inst.Esquemas = s(y.tipoFam);
}
A.push(M);
});
return { ok: true, ops: A };
}
if (x === "forro" && y.origem !== "projeto") {
var D = a.BimForro;
w.forEach(function (K) { var L = D ? D.opTrocarTipo(v.estado, K, y.campos && y.campos.forroTipoId ? y.campos.forroTipoId : y.id) : null; if (L) A.push(L); });
return A.length ? { ok: true, ops: A } : { ok: false, erro: "Tipo de forro não encontrado." };
}
if (x === "telhado" && a.BimTelhado) {
w.forEach(function (K) { var L = a.BimTelhado.opTrocarTipo(v.estado, K, y.campos && y.campos.telhadoTipoId ? y.campos.telhadoTipoId : y.id); if (L) A.push(L); });
return A.length ? { ok: true, ops: A } : { ok: false, erro: "Tipo de telhado não encontrado." };
}
if (y.campos) { w.forEach(function (K) { A.push({ op: "ajustar", id: K, campos: e(y.campos) }); }); return { ok: true, ops: A }; }
if (y.origem === "projeto") return { ok: true, ops: [{ op: "ajustarTipo", categoria: x, tipoId: String(y.id), ids: w.map(String) }] };
if (y.perfilCatalogo) {
var E = b(z.tipos(v.estado, x, v.deps)).filter(function (K) { return K.projeto && K.valores && K.valores.perfil === y.perfilCatalogo; })[0];
if (E) return { ok: true, ops: [{ op: "ajustarTipo", categoria: x, tipoId: String(E.id), ids: w.map(String) }] };
var F = z.criarTipo(v.estado, x, y.perfilCatalogo, { perfil: y.perfilCatalogo, material: "aco" }, w);
return F.ok ? { ok: true, ops: [F.op] } : { ok: false, erro: F.motivo };
}
if (x === "pilar" || x === "viga") {
var G = k(v.estado, b(y.instancias)[0]), H = t.valoresPerfil(G);
if (!H) return { ok: false, erro: "Não achei o perfil deste tipo." };
var I = z.editarTipo(v.estado, x, y.id, H, y.nome, v.deps);
if (!I.ok) return { ok: false, erro: I.motivo };
var J = I.op; J.ids = b(J.ids).concat(w.map(String)).filter(function (K, L, M) { return M.indexOf(K) === L; });
return { ok: true, ops: [J] };
}
return { ok: false, erro: "Este tipo não se troca por aqui." };
},
modeloTipo: function (v, w, x) {
var y = g(); if (!y) return null;
var z = b(y.tipos(v.estado, w, v.deps)).filter(function (G) { return String(G.id) === String(x); })[0];
if (!z || !z.instancias.length) return null;
var A = v.res.porId[z.instancias[0]]; if (!A) return null;
var B = k(v.estado, A.id), C = null; try { C = B && B.famId != null && v.deps && typeof v.deps.familia === "function" ? v.deps.familia(B.famId) : null; } catch (G) { C = null; }
function D(G) { var H = c(G).toLowerCase(), I = null; b(C && C.parametros).forEach(function (J) { if (J && c(J.nome).toLowerCase() === H) I = J; }); return I; }
var E = { famLargura: "Largura", famAltura: "Altura", famProfundidade: "Profundidade", famEspessuraFolha: "Espessura_folha" };
var F = y.secoes(A, { lado: "tipo" }).map(function (G) {
var H = [];
G.itens.forEach(function (I) {
var J = I.def, K = null;
if (C && J.calc && E[J.calc] && /^família \(tipo\)$/.test(c(J.escrita))) {
K = D(E[J.calc]);
if (!K || I.valor == null || I.valor === "") return;
var L = {}; Object.keys(J).forEach(function (O) { L[O] = J[O]; });
L.escrita = K.formula || K.escopo === "instancia" ? null : "ajustarTipo.valores.fam:" + K.nome; L.leitura = !L.escrita; L.fonte = "familia"; L.dado = J.dado;
J = L;
}
var M = t.editor(v, J, [A], { lado: "tipo" });
if (M.leitura && J.fonte === "familia" && /^FAM:/.test(c(J.id))) { var N = D(J.id.slice(4)); if (N && N.formula) M.motivo = "Calculado pela fórmula: " + N.formula; }
else if (M.leitura && K && K.formula) M.motivo = "Calculado pela fórmula: " + K.formula;
H.push({ id: I.def.id, nome: I.def.nome, def: J, dado: J.dado, un: J.un || "", valor: I.valor, bruto: I.valor, texto: I.texto, editor: M });
});
if (a.BimUnidades) a.BimUnidades.linhas([{ linhas: H }]);
return { grupo: G.grupo, linhas: H };
}).filter(function (G) { return G.linhas.length; });
return { cat: w, tipoId: String(z.id), nome: z.nome, projeto: !!z.projeto, n: z.instancias.length, instancias: z.instancias.slice(), secoes: F, rep: A.id,
biblioteca: !z.projeto && !!C,
familia: A.porId.ELEM_FAMILY_PARAM ? A.porId.ELEM_FAMILY_PARAM.valor : "" };
},
opTipo: function (v, w, x, y) {
var z = g(), A = {}, B = null, C = null;
Object.keys(x || {}).forEach(function (F) {
var G = null;
w.secoes.forEach(function (K) { K.linhas.forEach(function (L) { if (L.id === F) G = L; }); });
if (!G || G.editor.leitura) { B = B || "\"" + (G ? G.nome : F) + "\" não se edita aqui."; return; }
var H = /^ajustarTipo\.valores\.(.+)$/.exec(c(G.def.escrita));
if (!H) { B = B || "\"" + G.nome + "\" não é do tipo."; return; }
if (H[1] === "perfil") {
var I = k(v.estado, w.rep);
C = C || t.valoresPerfil(I);
var J = C && t.chavePerfil(F, C.forma);
if (!J) { B = B || "Medida que não existe nesta seção."; return; }
C[J] = x[F];
if (C.forma === "circ" || C.forma === "tubo-circ") { }
} else A[H[1]] = x[F];
});
if (B) return { ok: false, erro: B };
if (C) Object.keys(C).forEach(function (F) { A[F] = C[F]; });
if (!Object.keys(A).length && !y) return { ok: false, erro: "Nada mudou." };
var D = z.editarTipo(v.estado, w.cat, w.tipoId, A, y || null, v.deps);
if (D.ok) { var E = t.conferirFamilia(v, w, A); if (E) return { ok: false, erro: E }; }
return D.ok ? { ok: true, op: D.op, instancias: D.instancias } : { ok: false, erro: D.motivo };
},
conferirFamilia: function (v, w, x) {
var y = Object.keys(x || {}).filter(function (I) { return I.indexOf("fam:") === 0; });
if (!y.length || !v.deps || typeof v.deps.avaliarFam !== "function") return null;
var z = k(v.estado, w.rep); if (!z || z.famId == null) return null;
var A = a.HidFamBocas;
if (A && A.validarValoresTipo) { var B = {}; y.forEach(function (I) { B[I] = x[I]; }); var C = A.validarValoresTipo(v.estado, v.deps.avaliarFam, z, B); if (C) return C; }
var D = e(z.inst || {}), E = e(D.$tipo || {});
y.forEach(function (I) { E[I.slice(4)] = x[I]; });
D.$tipo = E;
var F = typeof v.deps.familia === "function" ? v.deps.familia(z.famId) : null, G = null;
y.forEach(function (I) {
var J = I.slice(4), K = Number(x[I]);
if (G || typeof x[I] !== "number" || !(K <= 0)) return;
var L = null; b(F && F.parametros).forEach(function (N) { if (N && c(N.nome).toLowerCase() === J.toLowerCase()) L = N; });
if (!L || (L.tipoDado !== "comprimento" && L.tipoDado !== "numero" && L.tipoDado !== "inteiro")) return;
var M = L.valor === 0 || b(F.tipos).some(function (N) { var O = N && N.valores ? N.valores[L.nome] : undefined; return O === 0; });
if (!M && !/(^|_)(pe|peitoril|base|folga|desloc\w*|recuo|offset|piso|inclinacao)($|_)/i.test(J)) G = "\"" + J.replace(/_/g, " ") + "\" não pode ser zero nem negativo: é medida da peça.";
});
if (G) return "A família não aceita esse valor: " + G;
var H = null; try { H = v.deps.avaliarFam(z.famId, z.tipoId, D); } catch (I) { return "A família recusou o valor: " + (I && I.message); }
if (H && H.ok === false) return "A família não aceita esse valor: " + c(b(H.erros)[0] || "medida inválida") + ".";
return null;
},
opDuplicar: function (v, w, x, y) {
var z = g(), A = c(x).trim();
if (!A) return { ok: false, erro: "Dê um nome ao tipo novo." };
if (b(z.tipos(v.estado, w.cat, v.deps)).some(function (E) { return c(E.nome).toLowerCase() === A.toLowerCase(); })) return { ok: false, erro: "Já existe um tipo \"" + A + "\" nesta categoria." };
var B = b(z.tipos(v.estado, w.cat, v.deps)).filter(function (E) { return String(E.id) === w.tipoId; })[0];
var C = B && B.projeto ? e(B.valores) : {};
if ((w.cat === "pilar" || w.cat === "viga") && !Object.keys(C).length) C = t.valoresPerfil(k(v.estado, w.rep)) || {};
Object.keys(C).forEach(function (E) { if (C[E] === null) delete C[E]; });
delete C.marcaTipo;
var D = z.criarTipo(v.estado, w.cat, A, C, y);
return D.ok ? { ok: true, op: D.op } : { ok: false, erro: D.motivo };
},
opRenomear: function (v, w, x) {
var y = g(), z = c(x).trim();
if (!z) return { ok: false, erro: "O tipo precisa de nome." };
if (b(y.tipos(v.estado, w.cat, v.deps)).some(function (B) { return String(B.id) !== w.tipoId && c(B.nome).toLowerCase() === z.toLowerCase(); })) return { ok: false, erro: "Já existe um tipo \"" + z + "\" nesta categoria." };
var A = y.editarTipo(v.estado, w.cat, w.tipoId, {}, z, v.deps);
return A.ok ? { ok: true, op: A.op } : { ok: false, erro: A.motivo };
},
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && g() && a.BIM && a.BIM.editarEstado); } catch (v) { return false; } },
_seq: 0,
_G: null,
_tela: null,
contextoTela: function () {
var v = a.BIM, w = this._G, x = v && v.editarEstado ? v.editarEstado() : null;
if (!x) return null;
var y = this._ctxTarefa, z = this._carimbo(v, w), A = Date.now();
if (y && y.st === x.estado && y.ops === x.ops && A - y.t < this.CTX_VALE && A >= y.t && f(y.fora.t, z.t) && y.fora.o.every(function (C, D) { return C === z.o[D]; })) return y.ctx;
var B = this._contextoTelaNovo(v, w, x);
this._ctxTarefa = { st: x.estado, ops: x.ops, ctx: B, fora: this._carimbo(v, w), t: A };
return B;
},
CTX_VALE: 60000,
_carimbo: function (v, w) {
function x(y) { try { return y(); } catch (z) { return null; } }
return {
o: [w || null, x(function () { return v.parametrosProjeto ? v.parametrosProjeto() : null; }), x(function () { return a.ConcUI && a.ConcUI.ultimoCalculo ? a.ConcUI.ultimoCalculo() : null; }),
x(function () { return w && w._pesoOpts ? w._pesoOpts().densidades : null; }), x(function () { return a.BimMateriaisUI && a.BimMateriaisUI.ativo() ? a.BimMateriaisUI.lista() : null; }),
a.HidFamilias || null, a.ClimFamilias || null, a.AlvTipos || null],
t: [x(function () { return a.BimArqUI && a.BimArqUI.niveis ? JSON.stringify(a.BimArqUI.niveis()) : ""; }), x(function () { return a.AlvTipos ? Object.keys(a.AlvTipos.TIPOS).length : 0; }),
x(function () { return w ? String(w._bimSel || "") : ""; })]
};
},
esquecerContexto: function () { this._ctxTarefa = null; },
_contextoTelaNovo: function (v, w, x) {
try { if (w && w._famConfig) w._famConfig(); } catch (H) {}
var y = a.FamiliaUI, z = h(), A = a.AlvTipos, B = a.BimArqUI;
function C(H) { try { return y && y.olhar ? y.olhar(H) : y && y.obter ? y.obter(H) : null; } catch (I) { return null; } }
var D = {
avaliarFam: function (H, I, J) { return v.familiaAvaliar ? v.familiaAvaliar(H, I, J) : null; },
categoriaFam: function (H) { var I = C(H); return I ? I.categoria : null; },
familia: C, nomeFam: function (H) { var I = C(H); return I ? I.nome : null; },
niveis: B && B.niveis ? B.niveis().map(function (H) { return { id: H.id, nome: H.nome, elevacao: +H.elevacao || 0 }; }) : [],
projeto: v.parametrosProjeto ? v.parametrosProjeto() : null,
concAco: function (H) { try { return a.ConcUI && a.ConcUI.acoDaPeca ? a.ConcUI.acoDaPeca(H, x.estado) : null; } catch (I) { return null; } },
pesoUsuario: function (H) {
try {
var I = w && w._pesoOpts ? w._pesoOpts().densidades : null, J = a.BimPeso ? a.BimPeso.chaveMaterial(H) : null;
return I && J && I[J] ? I[J] : null;
} catch (K) { return null; }
},
nomeMaterialProj: function (H) { try { var I = a.BimMateriaisUI && a.BimMateriaisUI.ativo() ? a.BimMateriaisUI.porId(H) : null; return I ? I.nome : null; } catch (J) { return null; } },
volumes: true,
mep: true
};
var E = {};
try {
if (A && z) E.parede = A.listar().map(function (H) {
var I = { id: H.id, nome: H.rotulo, familia: H.grupo || "" }, J;
Object.defineProperty(I, "campos", { enumerable: true, configurable: true, get: function () {
if (J === undefined) { var K = null; try { K = z.tipoParede(A.tipo(H.id)); } catch (L) { K = null; } J = K ? { tipoParede: K } : null; }
return J;
} });
return I;
});
if (E.parede) { var F = {}, G = 0; E.parede.forEach(function (H, I) { if (!(H.familia in F)) F[H.familia] = G++; H._i = I; });
E.parede.sort(function (H, I) { return F[H.familia] - F[I.familia] || H._i - I._i; }); }
} catch (H) {}
if (z) {
E.laje = z.TIPOS_LAJE.map(function (H) { return { id: H.id, nome: H.rotulo, campos: { tipoLaje: H } }; });
E.escada = z.TIPOS_ESCADA.map(function (H) { return { id: H.id, nome: H.rotulo, campos: { escada: { tipoId: H.id, emax: H.emax, pmin: H.pmin, piso: H.piso, larguraMin: H.larguraMin } } }; });
}
if (a.BimForro) E.forro = a.BimForro.TIPOS.map(function (H) { return { id: H.id, nome: H.rotulo, campos: { forroTipoId: H.id } }; });
if (a.BimTelhado) E.telhado = a.BimTelhado.TIPOS.map(function (H) { return { id: H.id, nome: H.rotulo, campos: { telhadoTipoId: H.id } }; });
E.familia = function (H) { var I = C(H); return I ? b(I.tipos).map(function (J) { return { id: J.id, nome: J.nome, familia: I.nome, legado: !!J.legado }; }) : []; };
E.familiasDaCategoria = function (H) {
var I = []; try { I = y && y.biblioteca ? y.biblioteca({ registro: false }) : []; } catch (J) { I = []; }
return b(I).filter(function (J) { return J && J.id && J.categoria === H && !J.oculta && b(J.tipos).length; });
};
return this.contexto(x.estado, D, { catalogos: E });
},
_idsSelecao: function (v) {
var w = [String(v)];
try {
var x = a.BIM && a.BIM.precisao ? a.BIM.precisao() : null, y = x && x.selecao ? x.selecao().map(String) : [];
try { var z = a.BIM && a.BIM.selecao ? (a.BIM.selecao().uids || []) : []; z.forEach(function (A) { A = String(A); if (/^edit:/.test(A) && y.indexOf(A.slice(5)) < 0) y.push(A.slice(5)); }); } catch (A) {}
if (y.length > 1 && y.indexOf(String(v)) >= 0) w = y;
} catch (A) {}
return w;
},
esquema: function (v, w, x) {
if (!this.ativo() || !v || !/^edit:/.test(String(v.uid || ""))) return null;
this._G = w || this._G;
var y = String(v.uid).slice(5), z = this.contextoTela();
if (!z || !z.res.porId[y]) return null;
var A = this, B = this._idsSelecao(y).filter(function (E) { return !!z.res.porId[E]; });
var C = this._tela && this._tela.uid === v.uid && f(this._tela.idsTodos, B) ? this._tela.filtro : null;
this._tela = { uid: v.uid, info: v, idsTodos: B, filtro: C, extras: (x && x.extras) || [], aoMudarExtra: x && x.aoMudarExtra };
var D = z.res.porId[y];
return { bp1: true, daPeca: true, uid: v.uid, semEditarTipo: true, lote: B.length > 1 ? B.length : 0, titulo: B.length > 1 ? B.length + " selecionados" : D.nomeCategoria, icone: D.categoria === "parede" ? "parede" : (D.categoria === "pilar" ? "pilar" : (D.categoria === "ambiente" ? "ambiente" : "quadrado")), secoes: [],
render: function (E) { A.render(E); },
onMudar: function (E, F) {
if (/^elev:/.test(String(E)) && a.BimElevarUI) { var G = A._md, H = G && G.ids && G.ids.length ? G.ids : (A._tela ? A._tela.idsTodos : []); a.BimElevarUI.mudarCampo(H, E, F); A.aoMudarModelo(); return; }
if (A._tela && typeof A._tela.aoMudarExtra === "function") A._tela.aoMudarExtra(E, F); } };
},
aoMudarModelo: function () {
var v = this;
if (this._agendado) return;
this._agendado = true;
setTimeout(function () { v._agendado = false; v.repintar(); }, 0);
},
repintar: function () {
var v = a.BimShell, w = v && v._estado ? v._estado.props : null;
if (!w || !w.bp1 || !this._tela) return;
var x = v._raiz ? v._raiz.querySelector(".rv-props .rv-doca-corpo") : null;
if (!x) return;
var y = this.contextoTela(), z = String(this._tela.uid).slice(5);
if (!y || !y.res.porId[z]) { try { v.pintarProps(null); } catch (A) {} return; }
this.render(x);
},
_status: function (v) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(v); } catch (w) {} },
despachar: function (v, w) {
var x = a.BIM; if (!x || !v || !v.length) return false;
if (v.length === 1) {
var y = v[0];
if (y.op === "instancia") return x.instanciaAlterar ? x.instanciaAlterar(y.id, { famId: y.famId, tipoId: y.tipoId, inst: y.inst }) : false;
if (y.op === "instAlterar" || y.op === "instSistema") return x.instOp ? x.instOp(y) : false;
if (y.op === "volProps") return x.volumeProps ? x.volumeProps(y.id, y) : false;
return x.b2Op ? x.b2Op(y) : false;
}
return x.editarLote ? x.editarLote(this.empacotar(v, w, ++this._seq + "-" + Date.now().toString(36))) : false;
},
_chaveGrupos: function () {
var v = null;
try { v = a.Auth && a.Auth.usuario ? a.Auth.usuario() : null; } catch (w) { v = null; }
return "orcapro:bim:props-grupos:v1:" + (v ? (v._usuarioId || v.email || "local") : "local");
},
_recolhidos: function () {
try { var v = JSON.parse(a.localStorage.getItem(this._chaveGrupos()) || "{}"); return v && typeof v === "object" ? v : {}; } catch (w) { return {}; }
},
_recolher: function (v, w) {
try { var x = this._recolhidos(); if (w) x[v] = 1; else delete x[v]; a.localStorage.setItem(this._chaveGrupos(), JSON.stringify(x)); } catch (y) {}
},
render: function (v) {
var w = this, x = this.contextoTela(); if (!x || !this._tela) return;
var y = v.ownerDocument || document;
var z = y.activeElement, A = z && v.contains(z) ? z.getAttribute("data-bp1-foco") : null;
var B = this.modelo(x, this._tela.idsTodos, this._tela.filtro);
this._tela.filtro = B.filtro; this._ctx = x; this._md = B;
var C = v.getAttribute("data-bp1-uid") === String(this._tela.uid), D = C ? v.scrollTop : 0;
v.setAttribute("data-bp1-uid", String(this._tela.uid));
v.innerHTML = "";
var E = u(y, "div", "bp1-paleta"); E.setAttribute("data-bp1", "paleta");
v.appendChild(E);
if (b(this._tela.idsTodos).length > 1) { var F = u(y, "div", "bp1-lote", this._tela.idsTodos.length + " selecionados — o que muda aqui vale para todas (um Ctrl+Z)"); F.setAttribute("data-bp1", "lote"); E.appendChild(F); }
E.appendChild(this._topo(y, x, B));
if (a.EleTrocaLuz && B.tipo && B.tipo.cat === "luminaria") { var G = a.EleTrocaLuz.bloco(y, x, B); if (G) E.appendChild(G); }
E.appendChild(this._linhaFiltro(y, x, B));
var H = u(y, "table", "rv-params bp1-params"), I = this._recolhidos();
var J = B.ids.length === 1 && B.pecas[0].id === String(this._tela.uid).slice(5) ? b(typeof this._tela.extras === "function" ? this._tela.extras() : this._tela.extras) : [];
J.forEach(function (Y) { if (Y && Y.topo) H.appendChild(w._grupoExtra(y, Y, !!I["extra:" + Y.nome])); });
B.secoes.forEach(function (Y) { H.appendChild(w._grupo(y, x, B, Y, !!I[Y.grupo])); });
try { var K = a.BimElevarUI, L = K && K.secaoPaleta ? K.secaoPaleta(B.ids) : null; if (L) H.appendChild(w._grupoExtra(y, L, !!I["extra:" + L.nome])); } catch (Y) {}
try { var M = a.MetalCriarUI, N = M && M.secaoPaleta ? M.secaoPaleta(B.ids) : null; if (N) H.appendChild(w._grupoExtra(y, N, !!I["extra:" + N.nome])); } catch (Y) {}
try { var O = a.HidSubirTuboUI, P = O && O.secaoPaleta ? O.secaoPaleta(B.ids) : null; if (P) H.appendChild(w._grupoExtra(y, P, !!I["extra:" + P.nome])); } catch (Y) {}
try { var Q = a.HidKitUI, R = Q && Q.secaoPaleta ? Q.secaoPaleta(B.ids) : null; if (R) H.appendChild(w._grupoExtra(y, R, !!I["extra:" + R.nome])); } catch (Y) {}
try { var S = a.HidCaixaFicha, T = S && S.secaoPaleta ? S.secaoPaleta(B.ids) : null; if (T) H.appendChild(w._grupoExtra(y, T, !!I["extra:" + T.nome])); } catch (Y) {}
try { var U = a.HidFamBocas, V = U && U.secaoPaleta ? U.secaoPaleta(B.ids) : null; if (V) H.appendChild(w._grupoExtra(y, V, !!I["extra:" + V.nome])); } catch (Y) {}
J.forEach(function (Y) { if (!Y || !Y.topo) H.appendChild(w._grupoExtra(y, Y, !!I["extra:" + Y.nome])); });
E.appendChild(H);
if (x.res.avisos && x.res.avisos.length) {
var W = x.res.avisos.filter(function (Y) { return B.pecas.some(function (Z) { return Y.indexOf(Z.id) >= 0; }); });
if (W.length) E.appendChild(u(y, "div", "rv-p-aviso", W.join(" ")));
}
if (a.BimShell && a.BimShell.ordenarProps) a.BimShell.ordenarProps(v);
v.scrollTop = D;
if (A) { var X = E.querySelector('[data-bp1-foco="' + A + '"]'); if (X) try { X.focus({ preventScroll: true }); } catch (Y) {} }
},
_topo: function (v, w, x) {
var y = this, z = u(v, "div", "rv-tipo bp1-topo"), A = u(v, "div", "rv-tipo-mini");
try { A.innerHTML = (a.IconesBim || a.Icones) ? (a.IconesBim || a.Icones).get(x.tipo && x.tipo.cat === "parede" ? "parede" : (x.tipo && x.tipo.cat === "pilar" ? "pilar" : "quadrado"), 32) : ""; } catch (F) {}
var B = this._foto(v, w, x, function (F) { if (F.parentNode === z) { z.replaceChild(A, F); z.className = z.className.replace(" bp1-topo-foto", ""); } });
if (B) z.className += " bp1-topo-foto";
if (!B && x.tipo && x.tipo.cat === "parede" && !x.tipo.varios && a.BimTipoCartoes) {
var C = ""; try { C = a.BimTipoCartoes.miniatura(a.BimTipoCartoes.ler({ id: x.tipo.tipoId, nome: x.tipo.nome, campos: k(w.estado, x.ids[0]) }, a.AlvTipos)); } catch (F) { C = ""; }
if (C) { A.innerHTML = C; A.className += " bp1-mini-parede"; A.title = "Trocar o tipo"; A.onclick = function () { var F = z.querySelector("button.bp1-tipo"); if (F && !F.disabled) F.click(); }; }
}
z.appendChild(B || A);
var D = u(v, "div", "rv-tipo-sel bp1-tipo-sel");
if (!x.tipo) {
D.appendChild(u(v, "div", "bp1-tipo-fam", "Várias categorias"));
D.appendChild(u(v, "div", "bp1-tipo-nome", "Comum (" + x.pecas.length + ")"));
} else {
var E = u(v, "button", "bp1-tipo"); E.type = "button";
E.setAttribute("aria-haspopup", "listbox"); E.setAttribute("aria-expanded", "false"); E.setAttribute("data-bp1-foco", "tipo");
E.setAttribute("data-bp1", "tipo");
E.appendChild(u(v, "span", "bp1-tipo-fam", x.tipo.familia || ""));
E.appendChild(u(v, "span", "bp1-tipo-nome", x.tipo.nome || ""));
E.title = "Trocar o tipo" + (x.pecas.length > 1 ? " das " + x.pecas.length + " peças" : "");
if (!x.tipo.editavel && !x.tipo.varios) E.disabled = true;
E.onclick = function () { y._abrirTipos(v, D, E, w, x); };
if (B && !E.disabled) { B.title = E.title; B.style.cursor = "pointer"; B.onclick = function () { E.click(); }; }
D.appendChild(E);
}
z.appendChild(D);
return z;
},
_foto: function (v, w, x, y) {
var z = a.RetratoPeca, A = x.tipo && !x.tipo.varios && x.pecas.length ? k(w.estado, x.pecas[0].id) : null, B = null;
if (!A || A.famId == null || !z || !z.quadro || !z.disponivel()) return null;
try { B = w.deps && typeof w.deps.familia === "function" ? w.deps.familia(A.famId) : null; } catch (C) { B = null; }
return z.quadro(v, { famId: String(A.famId), tipoId: A.tipoId, inst: A.inst || {}, categoria: B ? B.categoria : "", alt: x.tipo.nome || "", semFoto: y });
},
_fotosTipos: function (v, w, x) {
var y = a.RetratoPeca; if (this._vitrine) { this._vitrine.parar(); this._vitrine = null; }
if (!y || !y.vitrine || !y.disponivel()) return;
function z(A) { try { var B = x.deps && x.deps.familia ? x.deps.familia(A.famId) : null; return B ? B.categoria : ""; } catch (C) { return ""; } }
this._vitrine = y.vitrine(v, { itens: v.querySelectorAll("img[data-bp1-foto]"),
foto: function (A, B) { var C = w[+A.getAttribute("data-bp1-foto")]; return y.pedir(C.famId, C.tipoFam, y.medida("cartao", z(C)), B); },
por: function (A, B) { if (B) A.src = B; } });
},
_linhaFiltro: function (v, w, x) {
var y = this, z = u(v, "div", "rv-tipo-linha bp1-linha");
if (x.cats.length > 1) {
var A = u(v, "select", "bp1-filtro"); A.setAttribute("aria-label", "Categoria das propriedades"); A.setAttribute("data-bp1-foco", "filtro");
var B = u(v, "option", null, "Comum (" + x.cats.reduce(function (I, J) { return I + J.n; }, 0) + ")"); B.value = "comum"; A.appendChild(B);
x.cats.forEach(function (I) { var J = u(v, "option", null, I.nome + " (" + I.n + ")"); J.value = I.cat; A.appendChild(J); });
A.value = x.filtro;
A.onchange = function () { y._tela.filtro = A.value; y.repintar(); };
z.appendChild(A);
} else z.appendChild(u(v, "b", null, x.cats.length ? x.cats[0].nome + " (" + x.cats[0].n + ")" : ""));
var C = u(v, "button", "rv-btn-tipo", "Editar tipo"); C.type = "button"; C.setAttribute("data-bp1", "editar-tipo"); C.setAttribute("data-bp1-foco", "editar-tipo");
C.disabled = !(x.tipo && x.tipo.tipoId && x.tipo.editavel);
if (C.disabled) C.title = x.tipo && x.tipo.varios ? "As peças são de tipos diferentes" : "Esta peça não tem tipo editável";
C.onclick = function () { y.abrirEditarTipo(x.tipo.cat, x.tipo.tipoId); };
z.appendChild(C);
var D = u(v, "button", "rv-btn-tipo bp1-menu-btn", "Menu"); D.type = "button"; D.setAttribute("aria-haspopup", "menu"); D.setAttribute("aria-expanded", "false");
D.setAttribute("data-bp1", "menu"); D.setAttribute("data-bp1-foco", "menu");
var E = u(v, "div", "bp1-menu"); E.setAttribute("role", "menu"); E.hidden = true;
var F = x.filtro === "comum" ? x.cats.map(function (I) { return I.cat; }) : [x.filtro];
F.forEach(function (I) {
var J = g().REGISTRO[I]; if (!J || !J.prefixo || J.virtual) return;
var K = u(v, "button", "bp1-menu-item", "Renumerar marcas de " + J.nome); K.type = "button"; K.setAttribute("role", "menuitem"); K.setAttribute("data-bp1", "renumerar:" + I);
K.onclick = function () { G(); y.renumerar(I); };
E.appendChild(K);
});
if (!E.childNodes.length) D.disabled = true;
function G() { E.hidden = true; D.setAttribute("aria-expanded", "false"); }
D.onclick = function () { var I = E.hidden; E.hidden = !I; D.setAttribute("aria-expanded", I ? "true" : "false"); if (I && E.firstChild) E.firstChild.focus(); };
E.onkeydown = function (I) { if (I.key === "Escape") { I.preventDefault(); I.stopPropagation(); G(); D.focus(); } };
var H = u(v, "span", "bp1-menu-caixa"); H.appendChild(D); H.appendChild(E);
z.appendChild(H);
return z;
},
_cabGrupo: function (v, w, x, y) {
var z = this, A = u(v, "tr", "bp1-g"), B = u(v, "th"); B.colSpan = 2;
var C = u(v, "button", "bp1-g-btn"); C.type = "button"; C.setAttribute("aria-expanded", x ? "false" : "true"); C.setAttribute("data-bp1-foco", "g:" + y);
C.appendChild(u(v, "span", "rv-seta", x ? "►" : "▼")); C.appendChild(v.createTextNode(w));
C.onclick = function () {
var D = A.parentNode, E = C.getAttribute("aria-expanded") === "true";
C.setAttribute("aria-expanded", E ? "false" : "true"); C.firstChild.textContent = E ? "►" : "▼";
if (D) D.classList.toggle("bp1-fechado", E);
z._recolher(y, E);
};
B.appendChild(C); A.appendChild(B);
return A;
},
_grupo: function (v, w, x, y, z) {
var A = this, B = u(v, "tbody", z ? "bp1-fechado" : null); B.setAttribute("data-bp1-grupo", y.grupo);
B.appendChild(this._cabGrupo(v, y.grupo, z, y.grupo));
y.linhas.forEach(function (C) { B.appendChild(A._linha(v, w, x, C)); });
return B;
},
_grupoExtra: function (v, w, x) {
var y = this, z = u(v, "tbody", "bp1-extra" + (x ? " bp1-fechado" : "")); z.setAttribute("data-bp1-grupo", "extra:" + w.nome);
z.appendChild(this._cabGrupo(v, w.nome, x, "extra:" + w.nome));
b(w.params).forEach(function (A) {
var B = u(v, "tr", "bp1-p" + (A.leitura ? " rv-p-off" : ""));
var C = u(v, "td", "rv-p-nome", A.rotulo + (A.unidade ? " (" + A.unidade + ")" : "")); C.title = C.textContent; B.appendChild(C);
var D = u(v, "td", "rv-p-val");
try { D.appendChild(a.BimShell._campo(A)); } catch (E) { D.appendChild(u(v, "span", "rv-p-ro", c(A.valor))); }
B.appendChild(D); z.appendChild(B);
});
return z;
},
_linha: function (v, w, x, y) {
var z = this, A = y.editor, B = u(v, "tr", "bp1-p" + (A.leitura ? " rv-p-off" : ""));
B.setAttribute("data-bp1-param", y.id);
var C = u(v, "td", "rv-p-nome"); C.appendChild(v.createTextNode(y.nome)); C.title = y.nome;
if (y.orc && y.orc.quantidade) { var D = u(v, "span", "bp1-orc", "$"); D.title = "Entra no orçamento como " + (y.unOrc || y.un || "quantidade"); C.appendChild(D); }
B.appendChild(C);
var E = u(v, "td", "rv-p-val"), F = "bp1-c-" + y.id.replace(/[^A-Za-z0-9_-]/g, "_");
C.id = F + "-r";
if (A.leitura) {
var G = u(v, "span", "rv-p-ro", y.varios ? i : (y.texto || "")); G.title = A.motivo || ""; E.appendChild(G);
} else {
var H = this._campo(v, w, x, y, F);
E.appendChild(H);
}
var I = u(v, "div", "bp1-erro"); I.setAttribute("role", "alert"); I.hidden = true; I.id = F + "-e";
E.appendChild(I);
B.appendChild(E);
return B;
},
_campo: function (v, w, x, y, z) {
var A = this, B = y.editor, C;
function D(J, K) {
var L = J.querySelector(".bp1-erro"), M = J.querySelector("[data-bp1-foco]");
if (L) { L.textContent = K || ""; L.hidden = !K; }
if (M) { if (K) { M.setAttribute("aria-invalid", "true"); M.setAttribute("aria-describedby", L.id); } else { M.removeAttribute("aria-invalid"); M.removeAttribute("aria-describedby"); } }
}
function E(J, K) {
var L = K.closest ? K.closest("tr") : null;
var M = A.editar(y.id, J);
if (!M.ok) { if (L) D(L, M.erro); return false; }
if (L) D(L, null);
return true;
}
if (B.tipo === "lista") {
C = u(v, "select");
if (y.varios) { var F = u(v, "option", null, i); F.value = "\u0000"; F.disabled = true; F.selected = true; C.appendChild(F); }
var G = {};
b(B.opcoes).forEach(function (J) {
var K = u(v, "option", null, J.rotulo); K.value = J.id; if (!y.varios && String(y.bruto == null ? "" : y.bruto) === J.id) K.selected = true;
if (!J.grupo) { C.appendChild(K); return; }
if (!G[J.grupo]) { G[J.grupo] = u(v, "optgroup"); G[J.grupo].label = J.grupo; C.appendChild(G[J.grupo]); }
G[J.grupo].appendChild(K);
});
C.onchange = function () { E(C.value, C); };
} else if (B.tipo === "simnao") {
C = u(v, "input"); C.type = "checkbox"; C.checked = !y.varios && !!y.bruto; C.indeterminate = !!y.varios;
C.onchange = function () { E(C.checked, C); };
} else {
C = u(v, "input"); C.type = "text";
if (B.tipo === "numero") C.setAttribute("inputmode", "decimal");
var H = y.varios ? "" : (B.tipo === "numero" ? o(y.bruto, y.def) : c(y.bruto));
C.value = H;
if (y.varios) C.placeholder = i;
C.setAttribute("data-bp1-orig", H);
function confirmar() {
if (C.value === C.getAttribute("data-bp1-orig")) return;
if (E(C.value, C)) C.setAttribute("data-bp1-orig", C.value);
}
C.onkeydown = function (J) {
if (J.key === "Enter") { J.preventDefault(); J.stopPropagation(); if (C.value !== C.getAttribute("data-bp1-orig")) confirmar(); else C.blur(); }
else if (J.key === "Escape") {
J.preventDefault(); J.stopPropagation();
C.value = C.getAttribute("data-bp1-orig"); var K = C.closest ? C.closest("tr") : null; if (K) D(K, null); C.blur();
}
};
C.onchange = confirmar;
}
C.id = z; C.setAttribute("aria-labelledby", z + "-r");
C.setAttribute("data-bp1-foco", "p:" + y.id); C.setAttribute("data-rv-p", "bp1:" + y.id);
if (B.tipoAfeta) C.title = "Parâmetro do tipo: muda todas as peças deste tipo.";
if (B.tipo === "numero" && y.un) {
var I = u(v, "span", "bp1-num"); I.appendChild(C); I.appendChild(u(v, "span", "bp1-un", y.un)); return I;
}
return C;
},
editar: function (v, w) {
var x = this.contextoTela(), y = x && this._tela ? this.modelo(x, this._tela.idsTodos, this._tela.filtro) : null;
if (!y) return { ok: false, erro: "Nada selecionado." };
var z = null; y.secoes.forEach(function (C) { C.linhas.forEach(function (D) { if (D.id === v) z = D; }); });
if (!z) return { ok: false, erro: "Parâmetro não está na paleta: " + v + "." };
if (z.editor.leitura) return { ok: false, erro: z.editor.motivo || "Somente leitura." };
var A = this.lerValor(z.editor, z.def, w);
if (!A.ok) return A;
var B = this.opsEdicao(x, y.ids, z.def, A.valor);
if (!B.ok) return B;
if (!this.despachar(B.ops, z.nome)) return { ok: false, erro: "O editor recusou a mudança." };
if (B.avisos && B.avisos.length) { this._status(z.nome + ": mudou — " + B.avisos.join("; ")); return { ok: true, ops: B.ops, avisos: B.avisos }; }
this._status(z.nome + ": " + (z.editor.tipoAfeta ? "o tipo mudou (todas as peças dele)." : (y.ids.length > 1 ? y.ids.length + " peças mudaram (um Ctrl+Z desfaz tudo)." : "mudou.")));
return { ok: true, ops: B.ops };
},
renumerar: function (v) {
var w = this.contextoTela(); if (!w) return false;
var x = this.opRenumerar(w, v);
if (!x.ok) { this._status(x.motivo); return false; }
var y = this.despachar([x.op], "Renumerar");
if (y) this._status("Marcas renumeradas em " + g().REGISTRO[v].nome + ".");
return y;
},
trocarTipo: function (v, w, x) {
var y = this.contextoTela(), z = y && this._tela ? this.modelo(y, this._tela.idsTodos, this._tela.filtro) : null;
if (!z || !z.tipo) return { ok: false, erro: "Escolha uma categoria." };
var A = x || this._listaTipos(y, z, w || "").filter(function (C) { return C.id === v; })[0];
var B = this.opsTrocarTipo(y, z.ids, z.tipo.cat, A);
if (!B.ok) { this._status(B.erro); return B; }
if (!this.despachar(B.ops, "Trocar tipo")) return { ok: false, erro: "O editor recusou a troca." };
this._status("Tipo: " + A.nome + (z.ids.length > 1 ? " (" + z.ids.length + " peças)" : "") + ".");
return { ok: true, ops: B.ops };
},
_listaTipos: function (v, w, x) {
var y = null, z = k(v.estado, w.ids[0]); if (z && z.famId) y = z.famId;
var A = this.tiposDisponiveis(v, w.tipo.cat, y), B = c(x).trim().toLowerCase();
if (B) A = A.filter(function (E) { var F = c(E.familia) + " " + c(E.nome); return a.BimTipoCartoes ? a.BimTipoCartoes.bate(F, B) : F.toLowerCase().indexOf(B) >= 0; });
else { var C = z && z.tipoId != null ? String(z.tipoId) : ""; A = A.filter(function (E) { return !E.legado || String(E.tipoFam) === C; }); }
var D = a.PerfisAco;
if (B && D && D.buscar && (w.tipo.cat === "pilar" || w.tipo.cat === "viga")) {
b(D.buscar(x, 8)).forEach(function (E) { if (!A.some(function (F) { return F.nome === E; })) A.push({ id: "aisc:" + E, nome: E, familia: "Catálogo AISC", origem: "aisc", perfilCatalogo: E }); });
}
return A;
},
_abrirCartoes: function (v, w, x) {
var y = this, z = a.BimInstTipos, A = a.RetratoPeca, B = x.tipo && !x.tipo.varios ? k(w.estado, x.ids[0]) : null, C = x.tipo ? x.tipo.cat : "", D = null;
if (!B || B.famId == null || !z || !z.abrirLista || !z.categoriaExterna || !A || !A.disponivel || !A.disponivel()) return false;
if (C !== "porta" && C !== "janela") C = "componente";
if (!z.categoriaExterna(C)) return false;
D = z.tipo(C + ":" + B.famId + ":" + c(B.tipoId));
if (!D) return false;
if (q(x.tipo.cat)) return false;
z.abrirLista(v, { cat: C, atual: D, alvo: {}, so: C === "componente" ? function (E) { return E.famId === String(B.famId); } : null,
escolher: function (E) { var F = y.trocarTipo(E.famId + "|" + E.tipoId, ""); if (!F.ok) y._status(F.erro); } });
return true;
},
_abrirTipos: function (v, w, x, y, z) {
if (this._abrirCartoes(x, y, z)) return;
var A = this, B = a.BimTipoCartoes, C = z.pecas.length;
if (this._cartoes) { this._cartoes.fechar(true); return; }
if (!B) return;
function D(E) { return E.famId != null && !!(a.RetratoPeca && a.RetratoPeca.disponivel()); }
x.setAttribute("aria-expanded", "true");
this._cartoes = B.abrir({ doc: v, host: w.parentNode || w, ancora: x, atualId: z.tipo.tipoId, tipoAtual: z.tipo.varios ? "" : z.tipo.nome,
titulo: C > 1 ? "Trocar o tipo das " + C + (z.tipo.cat === "parede" ? " paredes" : " peças") + " selecionadas" : "Trocar o tipo " + (z.tipo.cat === "parede" ? "desta parede" : "desta peça" + (z.tipo.familia ? " (" + c(z.tipo.familia).toLowerCase() + ")" : "")),
rotuloLista: "Tipos de " + z.tipo.familia, dicaBusca: z.tipo.cat === "parede" ? "Buscar, por exemplo: bloco 14 fachada" : "Buscar tipo",
itens: function (E) { return A._listaTipos(y, z, E); }, ler: function (E) { return B.ler(E, z.tipo.cat === "parede" ? a.AlvTipos : null); }, temFoto: D,
fotos: function (E, F) { A._fotosTipos(E, F, y); },
escolher: function (E) { var F = A.trocarTipo(E.id, "", E); if (!F.ok) A._status(F.erro); },
aoFechar: function (E) { A._cartoes = null; if (A._vitrine) { A._vitrine.parar(); A._vitrine = null; } x.setAttribute("aria-expanded", "false"); if (E) x.focus(); } });
},
abrirEditarTipo: function (v, w) {
var x = this, y = this.contextoTela(), z = a.BimShell, A = z && z._raiz;
if (!y || !A) return false;
var B = this.modeloTipo(y, v, w); if (!B) { this._status("Tipo não encontrado."); return false; }
var C = A.ownerDocument || document, D = A.querySelector(".bp1-dlg-fundo");
if (D) D.parentNode.removeChild(D);
var E = C.activeElement, F = {}, G = false;
var H = u(C, "div", "bp1-dlg-fundo"), I = u(C, "div", "bp1-dlg");
I.setAttribute("role", "dialog"); I.setAttribute("aria-modal", "true"); I.setAttribute("aria-labelledby", "bp1-dlg-tit"); I.setAttribute("data-bp1", "dialogo-tipo");
H.appendChild(I); A.appendChild(H);
function J() { if (H.parentNode) H.parentNode.removeChild(H); try { if (E && E.focus) E.focus(); } catch (M) {} }
function K() {
I.innerHTML = "";
var M = u(C, "div", "bp1-dlg-tit", "Propriedades de tipo"); M.id = "bp1-dlg-tit"; I.appendChild(M);
var N = u(C, "div", "bp1-dlg-cab");
N.appendChild(u(C, "div", null, "Família: " + (B.familia || "")));
var O = u(C, "div", "bp1-dlg-tipo"); O.appendChild(u(C, "span", null, "Tipo: ")); O.appendChild(u(C, "b", null, B.nome));
var P = u(C, "button", "rv-btn-tipo", "Duplicar…"); P.type = "button"; P.setAttribute("data-bp1", "duplicar");
var Q = u(C, "button", "rv-btn-tipo", "Renomear…"); Q.type = "button"; Q.setAttribute("data-bp1", "renomear");
O.appendChild(P); O.appendChild(Q); N.appendChild(O);
var R = u(C, "div", "bp1-dlg-afeta", "Afeta " + B.n + (B.n === 1 ? " instância" : " instâncias") + " deste tipo no modelo."); R.setAttribute("data-bp1", "afeta");
N.appendChild(R);
var S = u(C, "div", "bp1-dlg-nome"); S.hidden = true; N.appendChild(S);
I.appendChild(N);
var T = u(C, "div", "bp1-dlg-corpo"), U = u(C, "table", "rv-params bp1-params");
B.secoes.forEach(function (ba) {
var ca = u(C, "tbody"); ca.appendChild(x._cabGrupo(C, ba.grupo, false, "tipo:" + ba.grupo));
ba.linhas.forEach(function (da) {
var ea = da.editor, fa = u(C, "tr", "bp1-p" + (ea.leitura ? " rv-p-off" : "")); fa.setAttribute("data-bp1-param", da.id);
var ga = "bp1-dt-" + da.id.replace(/[^A-Za-z0-9_-]/g, "_");
var ha = u(C, "td", "rv-p-nome", da.nome); ha.id = ga + "-r"; fa.appendChild(ha);
var ia = u(C, "td", "rv-p-val");
if (ea.leitura) { var ja = u(C, "span", "rv-p-ro", da.texto || ""); ja.title = ea.motivo || ""; ia.appendChild(ja); }
else {
var ka;
if (ea.tipo === "lista") {
ka = u(C, "select");
b(ea.opcoes).forEach(function (na) { var oa = u(C, "option", null, na.rotulo); oa.value = na.id; if (String(F[da.id] != null ? F[da.id] : da.bruto) === na.id) oa.selected = true; ka.appendChild(oa); });
} else if (ea.tipo === "simnao") { ka = u(C, "input"); ka.type = "checkbox"; ka.checked = !!(F[da.id] != null ? F[da.id] : da.bruto); }
else { ka = u(C, "input"); ka.type = "text"; ka.value = F[da.id] != null ? (ea.tipo === "numero" ? o(F[da.id], da.def) : c(F[da.id])) : (ea.tipo === "numero" ? o(da.bruto, da.def) : c(da.bruto)); if (ea.tipo === "numero") ka.setAttribute("inputmode", "decimal"); }
ka.id = ga; ka.setAttribute("aria-labelledby", ga + "-r"); ka.setAttribute("data-bp1-tp", da.id);
var la = u(C, "div", "bp1-erro"); la.setAttribute("role", "alert"); la.hidden = true; la.id = ga + "-e";
(function (na, oa, pa, qa) {
na.onchange = function () {
var ra = x.lerValor(pa, oa.def, na.type === "checkbox" ? na.checked : na.value);
if (!ra.ok) { qa.textContent = ra.erro; qa.hidden = false; na.setAttribute("aria-invalid", "true"); na.setAttribute("aria-describedby", qa.id); delete F[oa.id]; return; }
qa.hidden = true; na.removeAttribute("aria-invalid"); na.removeAttribute("aria-describedby");
if (f(ra.valor, oa.bruto)) delete F[oa.id]; else F[oa.id] = ra.valor;
};
})(ka, da, ea, la);
if (ea.tipo === "numero" && da.un) { var ma = u(C, "span", "bp1-num"); ma.appendChild(ka); ma.appendChild(u(C, "span", "bp1-un", da.un)); ia.appendChild(ma); } else ia.appendChild(ka);
ia.appendChild(la);
}
fa.appendChild(ia); ca.appendChild(fa);
});
U.appendChild(ca);
});
T.appendChild(U); I.appendChild(T);
var V = u(C, "div", "bp1-erro bp1-dlg-erro"); V.setAttribute("role", "alert"); V.hidden = true; I.appendChild(V);
var W = u(C, "div", "bp1-dlg-pe");
var X = u(C, "button", "rv-btn-tipo bp1-primario", "OK"); X.type = "button"; X.setAttribute("data-bp1", "ok");
var Y = u(C, "button", "rv-btn-tipo", "Aplicar"); Y.type = "button"; Y.setAttribute("data-bp1", "aplicar");
var Z = u(C, "button", "rv-btn-tipo", "Cancelar"); Z.type = "button"; Z.setAttribute("data-bp1", "cancelar");
W.appendChild(X); W.appendChild(Z); W.appendChild(Y); I.appendChild(W);
function _(ba) { V.textContent = ba || ""; V.hidden = !ba; }
function $() {
var ba = C.activeElement; if (ba && I.contains(ba) && ba.onchange && ba.getAttribute("data-bp1-tp")) ba.onchange();
if (I.querySelector("[aria-invalid=true]")) { _("Corrija o valor marcado."); return false; }
if (!Object.keys(F).length) return true;
if (B.biblioteca) {
aa("Esta família é da biblioteca. Duplicar o tipo para editar? Nome do tipo novo:", B.nome + " (obra)", function (fa) {
var ga = x.contextoTela(), ha = c(fa).trim();
if (!ha) return { ok: false, erro: "Dê um nome ao tipo novo." };
if (b(g().tipos(ga.estado, B.cat, ga.deps)).some(function (ka) { return c(ka.nome).toLowerCase() === ha.toLowerCase(); })) return { ok: false, erro: "Já existe um tipo \"" + ha + "\" nesta categoria." };
var ia = x.opTipo(ga, B, F, ha);
if (!ia.ok) return ia;
if (!x.despachar([ia.op], "Duplicar e editar tipo")) return { ok: false, erro: "O editor recusou a mudança." };
x._status("Tipo " + ha + " criado na obra: " + B.n + (B.n === 1 ? " peça passou" : " peças passaram") + " a ele.");
var ja = x.modeloTipo(x.contextoTela(), B.cat, ia.op.tipoId); if (ja) B = ja;
F = {};
if (G) J();
return { ok: true };
});
return false;
}
var ca = x.contextoTela(), da = x.opTipo(ca, B, F);
if (!da.ok) { _(da.erro); return false; }
if (!x.despachar([da.op], "Editar tipo")) { _("O editor recusou a mudança."); return false; }
x._status("Tipo " + B.nome + ": " + B.n + (B.n === 1 ? " peça mudou." : " peças mudaram."));
var ea = x.modeloTipo(x.contextoTela(), B.cat, da.op.tipoId); if (ea) B = ea;
F = {}; return true;
}
function aa(ba, ca, da) {
S.innerHTML = ""; S.hidden = false;
var ea = u(C, "label", null, ba + " "), fa = u(C, "input"); fa.type = "text"; fa.value = ca; fa.setAttribute("data-bp1", "nome-tipo");
var ga = u(C, "button", "rv-btn-tipo", "OK"); ga.type = "button"; ga.setAttribute("data-bp1", "nome-ok");
ea.appendChild(fa); S.appendChild(ea); S.appendChild(ga);
function ha() { var ia = da(fa.value); if (!ia.ok) { _(ia.erro); fa.focus(); return; } _(null); S.hidden = true; K(); }
ga.onclick = ha;
fa.onkeydown = function (ia) { if (ia.key === "Enter") { ia.preventDefault(); ia.stopPropagation(); ha(); } else if (ia.key === "Escape") { ia.preventDefault(); ia.stopPropagation(); S.hidden = true; P.focus(); } };
fa.focus(); fa.select();
}
P.onclick = function () {
aa("Nome do tipo novo:", B.nome + " 2", function (ba) {
var ca = x.contextoTela(), da = x._tela ? x.modelo(ca, x._tela.idsTodos, x._tela.filtro).ids : [];
var ea = x.opDuplicar(ca, B, ba, da.length ? da : null);
if (!ea.ok) return ea;
if (!x.despachar([ea.op], "Duplicar tipo")) return { ok: false, erro: "O editor recusou o tipo novo." };
var fa = x.modeloTipo(x.contextoTela(), B.cat, ea.op.tipoId);
if (fa) B = fa; else { B.nome = ba; B.tipoId = ea.op.tipoId; }
return { ok: true };
});
};
Q.onclick = function () {
aa("Novo nome:", B.nome, function (ba) {
var ca = x.opRenomear(x.contextoTela(), B, ba);
if (!ca.ok) return ca;
if (!x.despachar([ca.op], "Renomear tipo")) return { ok: false, erro: "O editor recusou o nome." };
var da = x.modeloTipo(x.contextoTela(), B.cat, ca.op.tipoId); if (da) B = da; else B.nome = ba;
return { ok: true };
});
};
X.onclick = function () { G = true; if ($()) J(); };
Y.onclick = function () { G = false; if ($()) K(); };
Z.onclick = J;
}
I.onkeydown = function (M) {
if (M.key === "Escape") { M.preventDefault(); M.stopPropagation(); J(); }
else if (M.key === "Enter" && M.target && M.target.tagName !== "BUTTON" && M.target.getAttribute("data-bp1") !== "nome-tipo") { M.preventDefault(); M.stopPropagation(); var N = I.querySelector('[data-bp1="ok"]'); if (N) N.click(); }
else if (M.key === "Tab") {
var O = Array.prototype.filter.call(I.querySelectorAll("button, input, select"), function (P) { return !P.disabled && P.offsetParent !== null; });
if (!O.length) return;
if (M.shiftKey && C.activeElement === O[0]) { M.preventDefault(); O[O.length - 1].focus(); }
else if (!M.shiftKey && C.activeElement === O[O.length - 1]) { M.preventDefault(); O[0].focus(); }
}
};
K();
var L = I.querySelector("[data-bp1-tp]") || I.querySelector('[data-bp1="ok"]'); if (L) L.focus();
return true;
}
};
function u(v, w, x, y) { var z = v.createElement(w); if (x) z.className = x; if (y != null) z.textContent = y; return z; }
t.lerNumero = m;
t.numCampo = o;
t.elDe = k;
a.BimPropsUI = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
