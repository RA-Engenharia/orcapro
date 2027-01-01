/*RA:6a4f88c933b8b3b3fd0af8efd083c86c:1af42d6f0cd2dc49b420529c658ca861*/
(function (a) {
"use strict";
function b(y) { return Array.isArray(y) ? y : []; }
function c(y) { return y == null ? "" : String(y); }
function d(y) { return typeof y === "number" && isFinite(y); }
function e(y, z) { if (y == null || y === "") return z; var A = Number(y); return isFinite(A) ? A : z; }
function f(y) { return Math.round(y * 1e6) / 1e6; }
function g(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) {} }
return null;
}
function h() { return g("BimAmbiente", "./bimambiente.js"); }
function i() { return g("Desenho2D", "./desenho2d.js"); }
function j() { return a.BIM || null; }
function k(y) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(y); } catch (z) {} }
function l(y, z) { try { if (a.UI && a.UI.toast) a.UI.toast(y, z || "info"); } catch (A) {} }
function m(y, z) {
var A = i(); if (A && A.fmtNum) return A.fmtNum(y, z);
var B = (Math.round(y * Math.pow(10, z)) / Math.pow(10, z)).toFixed(z), C = B.charAt(0) === "-"; if (C) B = B.slice(1);
var D = B.split("."); return (C ? "-" : "") + D[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (D[1] ? "," + D[1] : "");
}
function n(y) { return m(y, 2) + " m²"; }
var o = "Ambiente";
var p = { naoDelimitado: "Não delimitado", redundante: "Redundante" };
var q = [
{ token: "--d2-amb-1", cor: "#f6c9a8" }, { token: "--d2-amb-2", cor: "#b9dcf2" }, { token: "--d2-amb-3", cor: "#c8e6b5" },
{ token: "--d2-amb-4", cor: "#f3e3a2" }, { token: "--d2-amb-5", cor: "#dcc8ef" }, { token: "--d2-amb-6", cor: "#f5bfcf" },
{ token: "--d2-amb-7", cor: "#b5e3dc" }, { token: "--d2-amb-8", cor: "#e8d3b9" }, { token: "--d2-amb-9", cor: "#c9d3f5" },
{ token: "--d2-amb-10", cor: "#e2efa8" }, { token: "--d2-amb-11", cor: "#f2c2b0" }, { token: "--d2-amb-12", cor: "#c4e0ee" }
];
var r = { token: "--d2-amb-0", cor: "#e3e5e8" };
var s = { nenhum: "Nenhum", nome: "Por nome", departamento: "Por departamento" };
var t = { nome: "Nome", departamento: "Departamento" };
function u(y) { var z = 5381; y = String(y); for (var A = 0; A < y.length; A++) z = ((z << 5) + z + y.charCodeAt(A)) | 0; return z < 0 ? -z : z; }
function v(y, z) { try { return String(y).localeCompare(String(z), "pt-BR", { sensitivity: "base", numeric: true }); } catch (A) { return y < z ? -1 : y > z ? 1 : 0; } }
function w(y, z) {
var A = parseFloat(y), B = parseFloat(z);
if (isFinite(A) && isFinite(B) && A !== B) return A - B;
return v(y, z);
}
var x = {
PALETA: q, SEM_VALOR: r, ESQUEMAS: s, AVISOS: p, NOME_PADRAO: o,
fmtArea: n,
numero: function (y) {
var z = h(); if (z && z.numero) return z.numero(y) || "";
return y ? c(y.numero || (y.calc && y.calc.numeroAuto) || "") : "";
},
textoIdentificador: function (y) {
var z = (y && y.calc) || {}, A = c(y && y.nome).trim() || o, B = this.numero(y);
var C = z.estado === "delimitado" && d(z.area);
var D = C ? null : (p[z.estado] || p.naoDelimitado);
var E = C ? n(z.area) : D, F = (B ? B + " · " : "") + E;
return { nome: A, numero: B, area: C ? z.area : null, aviso: D, linha1: A, linha2: F, texto: A + " · " + F };
},
rotuloNavegador: function (y) {
var z = this.textoIdentificador(y);
return (z.numero ? z.numero + " – " : "") + z.nome + " – " + (z.area != null ? n(z.area) : z.aviso);
},
valorEsquema: function (y, z) {
if (z === "departamento") { var A = c(y && y.departamento).trim(); return A || null; }
return c(y && y.nome).trim() || o;
},
esquemaCores: function (y, z) {
if (z !== "nome" && z !== "departamento") return null;
var A = this, B = {}, C = [], D = null;
b(y).forEach(function (I) {
if (!I || I.id == null) return;
var J = A.valorEsquema(I, z), K = I.calc || {};
var L;
if (J == null) L = D || (D = { valor: null, rotulo: "(sem " + t[z].toLowerCase() + ")", n: 0, area: 0, ids: [] });
else { if (!B[J]) { B[J] = { valor: J, rotulo: J, n: 0, area: 0, ids: [] }; C.push(J); } L = B[J]; }
L.n++; L.ids.push(String(I.id));
if (K.estado === "delimitado" && d(K.area)) L.area = Math.round((L.area + K.area) * 1e4) / 1e4;
});
C.sort(v);
var E = {}, F = q.length, G = [];
C.forEach(function (I) {
var J = u(I.toLowerCase()) % F, K = 0;
while (E[J] && K < F) { J = (J + 1) % F; K++; }
E[J] = 1;
var L = B[I]; L.cor = q[J].cor; L.token = q[J].token; G.push(L);
});
if (D) { D.cor = r.cor; D.token = r.token; G.push(D); }
var H = {};
G.forEach(function (I) { I.ids.forEach(function (J) { H[J] = I; }); });
return { por: z, titulo: "Esquema de cores — " + t[z], itens: G, porId: H };
},
_niveis: function (y) {
return b(y).filter(function (z) { return z && z.id != null; })
.map(function (z) { return { id: String(z.id), nome: c(z.nome) || String(z.id), y: e(z.y != null ? z.y : z.elevacao, 0) }; })
.sort(function (z, A) { return z.y - A.y; });
},
nivelDe: function (y, z) {
var A = this._niveis(z); if (!A.length) return null;
if (y && y.nivelId != null && A.some(function (D) { return D.id === String(y.nivelId); })) return String(y.nivelId);
var B = y && y.calc && d(y.calc.base) ? y.calc.base : e(y && y.deslocBase, 0), C = A[0];
A.forEach(function (D) { if (D.y <= B + 0.01) C = D; });
return C.id;
},
ambientesDoNivel: function (y, z, A) {
var B = this, C = this._niveis(z);
if (!C.length) return b(y).filter(function (D) { return D && D.id != null; });
return b(y).filter(function (D) { return D && D.id != null && B.nivelDe(D, C) === String(A); });
},
separadoresDoNivel: function (y, z, A) {
var B = this._niveis(z), C = {}; B.forEach(function (D) { C[D.id] = 1; });
return b(y).filter(function (D) {
if (!D) return false;
if (!B.length) return true;
var E = D.nivelId != null && C[String(D.nivelId)] ? String(D.nivelId) : B[0].id;
return E === String(A);
});
},
planta: function (y, z, A, B, C) {
var D = this, E = B || {}, F = this.ambientesDoNivel(b(y && y.ambientes), A, z && z.id);
var G = this.separadoresDoNivel(y && y.separadores, A, z && z.id).map(function (J) { return [J.x0, J.z0, J.x1, J.z1]; });
if (!F.length && !G.length) return null;
var H = this.esquemaCores(F, E.esquemaCores);
var I = F.map(function (J) {
var K = J.calc || {}, L = D.textoIdentificador(J), M = K.estado === "delimitado";
var N = { id: String(J.id), pts: M ? b(K.contorno).map(function (P) { return [P.x, P.z]; }) : [],
furos: M ? b(K.furos).map(function (P) { return b(P).map(function (Q) { return [Q.x, Q.z]; }); }) : [],
linha1: L.linha1, linha2: L.linha2, aviso: L.aviso, x: J.ponto ? e(J.ponto.x, NaN) : NaN, y: J.ponto ? e(J.ponto.z, NaN) : NaN,
sel: C != null && String(C) === String(J.id) };
if (H && M) { var O = H.porId[String(J.id)]; if (O) { N.cor = O.cor; N.token = O.token; } }
return N;
});
return { itens: I, separadores: G, legenda: H ? { titulo: H.titulo, itens: H.itens.map(function (J) { return { rotulo: J.rotulo, cor: J.cor, token: J.token }; }) } : null };
},
arvore: function (y, z, A) {
var B = this, C = this._niveis(z), D = b(y).filter(function (J) { return J && J.id != null; });
var E = {}, F = [];
D.forEach(function (J) {
var K = B.nivelDe(J, C), L = K == null ? "" : K;
if (!E[L]) { E[L] = []; F.push(L); }
E[L].push(J);
});
var G = {}; C.forEach(function (J, K) { G[J.id] = K; });
F.sort(function (J, K) { return (G[J] != null ? G[J] : -1) - (G[K] != null ? G[K] : -1); });
var H = {}; C.forEach(function (J) { H[J.id] = J.nome; });
var I = F.map(function (J) {
var K = E[J].slice().sort(function (L, M) { return w(B.numero(L), B.numero(M)); });
return { id: "ambn:" + (J || "sem"), rotulo: J ? (H[J] || J) : "Sem nível", icone: "niveis", n: K.length, aberto: true,
filhos: K.map(function (L) { return { id: "amb:" + L.id, rotulo: B.rotuloNavegador(L), icone: "ambiente", ambId: String(L.id), selecionado: A != null && String(A) === String(L.id) }; }) };
});
return { id: "ambientes", rotulo: "Ambientes", icone: "ambiente", n: D.length, aberto: D.length > 0,
filhos: I.length ? I : [{ id: "amb:vazio", rotulo: "Nenhum — Arquitetura › Ambiente", icone: "ambiente", vazio: true }] };
},
opSeparador: function (y, z, A, B) {
if (!z || !A || !d(e(z.x, NaN)) || !d(e(z.z, NaN)) || !d(e(A.x, NaN)) || !d(e(A.z, NaN))) return { ok: false, motivo: "Clique os dois pontos da linha de separação." };
var C = Math.sqrt(Math.pow(A.x - z.x, 2) + Math.pow(A.z - z.z, 2));
if (!(C >= 0.05)) return { ok: false, motivo: "Linha de separação curta demais (mínimo 5 cm)." };
var D = h(), E = D ? D.novoId(y, "sep") : "sep" + Date.now().toString(36);
var F = { op: "separador", id: E, x0: f(+z.x), z0: f(+z.z), x1: f(+A.x), z1: f(+A.z) };
if (B != null && B !== "") F.nivelId = String(B);
return { ok: true, op: F, comprimento: C };
},
opAmbiente: function (y, z, A, B, C) {
var D = h(); if (!D) return { ok: false, motivo: "O motor do ambiente não carregou." };
var E = {};
if (c(C).trim() && c(C).trim() !== o) E.nome = c(C).trim();
if ((A == null || A === "") && d(B) && Math.abs(B) > 1e-9 && Math.abs(B) <= 100) E.deslocBase = f(B);
return D.opAmbiente(y, z, A, E);
},
previa: function (y, z, A, B, C) {
var D = h(); if (!D || !y || !z) return null;
var E = A == null ? "" : String(A);
var F = b(y.ambientes).filter(function (K) { return K && (K.nivelId == null ? "" : String(K.nivelId)) === E; })
.map(function (K) { var L = { id: K.id, ponto: K.ponto }; if (K.nivelId != null) L.nivelId = K.nivelId; if (d(K.deslocBase)) L.deslocBase = K.deslocBase; return L; });
var G = { id: "__previa", ponto: { x: +z.x, z: +z.z } };
if (E) G.nivelId = E; else if (d(C) && Math.abs(C) > 1e-9) G.deslocBase = C;
var H = { caixas: y.caixas, separadores: y.separadores, ambienteRegra: y.ambienteRegra, ambientes: F.concat([G]) };
var I = D.calcular(H, { niveis: B }).porId.__previa;
if (!I) return null;
if (I.estado === "redundante") {
H.ambientes = [G];
var J = D.calcular(H, { niveis: B }).porId.__previa;
if (J && J.estado === "delimitado") { J.estado = "redundante"; J.area = null; I = J; }
}
return { estado: I.estado, area: I.area, regraNome: I.regraNome,
contorno: b(I.contorno).map(function (K) { return [K.x, K.z]; }), furos: b(I.furos).map(function (K) { return K.map(function (L) { return [L.x, L.z]; }); }) };
},
resumoColocado: function (y) {
var z = this.textoIdentificador(y), A = (y && y.calc) || {};
if (z.area != null) return "Ambiente " + z.numero + " colocado: " + n(z.area) + " (" + (A.regraNome || "Na face da parede") + "), perímetro " + m(A.perimetro || 0, 2) + " m.";
if (A.estado === "redundante") return "Ambiente " + z.numero + " redundante: esta região já tem um ambiente (aviso). Ctrl+Z desfaz.";
return "Ambiente " + z.numero + " não delimitado: o ponto não está numa região fechada por paredes, pilares ou separadores. Ctrl+Z desfaz.";
},
_G: null, _api: null, _m3d: null, _sel: null, _sep: null, _cfg: { nome: "" },
_ver3d: null, _assArv: "", _tPlanta: 0, _ultMov: 0,
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && h()); } catch (y) { return false; } },
estado: function () { var y = j(); var z = y && y.editarEstado ? y.editarEstado() : null; return z ? z.estado : null; },
niveisObra: function () {
try { return a.BimArqUI && a.BimArqUI.niveis ? a.BimArqUI.niveis().map(function (y) { return { id: y.id, nome: y.nome, elevacao: +y.elevacao || 0 }; }) : []; } catch (y) { return []; }
},
ambiente: function (y) { var z = String(y); return b((this.estado() || {}).ambientes).filter(function (A) { return String(A.id) === z; })[0] || null; },
ver3d: function () {
if (this._ver3d == null) { var y = false; try { y = a.localStorage.getItem("orcapro:bim:ambientes3d") === "1"; } catch (z) { y = false; } this._ver3d = y; }
return this._ver3d;
},
registrar: function (y, z) {
this._G = z || this._G;
if (!this.ativo() || !a.BimRibbon) return false;
var A = this, B = a.BimRibbon;
B.acrescentar("arquitetura", "Arquitetura", "Ambiente e área", [
{ id: "gerar-ambientes", rotulo: "Gerar\nambientes", icone: "ambiente", grande: true, dica: "Gerar ambientes: acha toda região fechada por paredes, pilares e separadores (cômodo, corredor, área externa) e coloca um ambiente em cada, com nome sugerido pelas peças que estão dentro (louças → Banheiro, bancada → Cozinha, cama → Quarto/Suíte, estreita e longa → Circulação). Onde já tem ambiente não coloca outro; rodar de novo não empilha. Ctrl+Z desfaz tudo; é só renomear o que a sugestão errou." },
{ id: "ambiente", rotulo: "Ambiente", icone: "ambiente", grande: true, tipo: "alterna", dica: "Ambiente (RM): passe o mouse e a região fechada pelas paredes, pilares e separadores fica realçada; clique dentro para colocar. Área, perímetro e volume saem das paredes e acompanham quando elas mudam. Funciona no 3D e na planta baixa." },
{ id: "separador-ambiente", rotulo: "Separador\nde ambiente", icone: "regua", grande: true, tipo: "alterna", dica: "Linha de separação de ambiente: dois cliques. Divide uma região sem parede (sala e cozinha integradas) em dois ambientes." },
{ id: "identificador-ambiente", rotulo: "Identificador\nde ambiente", icone: "alvo", grande: true, dica: "Liga e desliga o identificador dos ambientes nas plantas (nome; número · área)." },
{ id: "esquema-cores", rotulo: "Esquema\nde cores", icone: "paleta", grande: true, dica: "Pinta a planta por ambiente — por Nome ou por Departamento — com a legenda ao lado." }
]);
B.acrescentar("vista", "Vista", "Exibir", [
{ id: "ambientes-3d", rotulo: "Ambientes\nno 3D", icone: "camadas", tipo: "alterna", dica: "Liga e desliga o volume azul de todos os ambientes no 3D. Desligado, só o ambiente selecionado aparece. No estilo Realista o volume não é pintado." }
]);
["ambiente", "separador-ambiente"].forEach(function (D) { if (B._EXCLUSIVOS && B._EXCLUSIVOS.indexOf(D) < 0) B._EXCLUSIVOS.push(D); });
function C(D) {
return function (E) {
var F = j(); if (!F || !F.editarArmar) return false;
if (E && E.ligado === false) { F.editarArmar(null); k("Ferramenta desligada."); return true; }
try { if (a.BimArqUI && a.BimArqUI.enviar) a.BimArqUI.enviar(); } catch (H) {}
var G = F.editarArmar(D);
try { if (a.BimShell) a.BimShell.pintarProps(A.esquemaFerramenta(D)); } catch (H) {}
k(D === "ambiente" ? "Ambiente: passe o mouse sobre a região e clique dentro dela (no 3D ou na planta). Esc encerra." : "Separador de ambiente: clique as duas pontas da linha. Esc encerra.");
return G !== false;
};
}
y.ambiente = C("ambiente");
y["separador-ambiente"] = C("separador");
y["gerar-ambientes"] = function () { return A.gerarAmbientes(); };
y["identificador-ambiente"] = function () {
var D = !A.identLigado();
A.definirPlantas({ identAmbiente: D });
k(D ? "Identificadores de ambiente ligados nas plantas." : "Identificadores de ambiente desligados nas plantas.");
return true;
};
y["esquema-cores"] = function () { A.escolherEsquema(); return true; };
this._acende3d();
if (typeof a.addEventListener === "function" && !this._ouveEstilo) { this._ouveEstilo = true; a.addEventListener("bim:estilo", function () { try { if (A._m3d) A._m3d.desenhar(); } catch (D) {} }); }
y["ambientes-3d"] = function () {
A._ver3d = !A.ver3d();
try { a.localStorage.setItem("orcapro:bim:ambientes3d", A._ver3d ? "1" : "0"); } catch (D) {}
if (A._m3d) A._m3d.desenhar();
A._acende3d();
k(A._ver3d ? "Ambientes no 3D: todos os volumes, translúcidos." : "Ambientes no 3D: só o ambiente selecionado.");
return true;
};
try { if (a.BimPrecisao && a.BimPrecisao.ATALHOS && !a.BimPrecisao.ATALHOS.RM) a.BimPrecisao.ATALHOS.RM = "ambiente"; } catch (D) {}
return true;
},
calcularGerar: function (y, z) {
var A = a.BimAmbAuto, B = this.estado(); if (!A || !B) return null;
var C = { niveis: this.niveisObra() };
if (z) Object.keys(z).forEach(function (F) { C[F] = z[F]; });
if (y === "nivel") {
var D = null; try { D = a.BimArqUI && a.BimArqUI.nivelAtivo ? a.BimArqUI.nivelAtivo() : null; } catch (F) { D = null; }
if (D && D.id != null) C.nivelId = String(D.id);
else if (!C.niveis.length) { var E = this._api && this._api.edit; C.base = E && d(+E.base) ? +E.base : 0; }
}
return A.gerar(B, C);
},
aplicarGerar: function (y) {
var z = this.calcularGerar(y), A = j();
if (!z) { l("Abra o editor do modelo primeiro.", "aviso"); return false; }
if (!z.ok) { l(z.motivo || "Não consegui gerar os ambientes.", "aviso"); return false; }
var B = z.resumo;
if (!z.ops.length) {
var C = B.detectadas ? "Todas as " + B.detectadas + " regiões fechadas já têm ambiente: nada a gerar." : "Não achei região fechada por paredes, pilares ou separadores" + (y === "nivel" ? " neste nível" : "") + ".";
k(C); l(C, "info"); return false;
}
var D = !!(A && A.editarLote && A.editarLote({ op: "lote", id: "lamb" + Date.now().toString(36), origem: "ambientes", pedido: "Gerar ambientes", ops: z.ops }));
if (!D) { l("Não consegui aplicar os ambientes gerados.", "erro"); return false; }
this._ultimoGerar = B;
var E = Object.keys(B.porNome).map(function (F) { return B.porNome[F] > 1 ? F + " ×" + B.porNome[F] : F; }).join(", ");
k("Gerados " + B.novas + " ambientes" + (B.jaTinham ? " (" + B.jaTinham + " região(ões) já tinham)" : "") + (B.externas ? ", " + B.externas + " externo(s)" : "") + (B.circulacao ? ", " + B.circulacao + " circulação" : "") +
": " + E + ". Renomeie o que a sugestão errou; Ctrl+Z desfaz tudo.");
return true;
},
gerarAmbientes: function () {
var y = this, z = this.niveisObra();
if (z.length < 2 || !a.UI || !a.UI.modal) return this.aplicarGerar(z.length > 1 ? "projeto" : "nivel");
a.UI.modal("Gerar ambientes",
"<p>Coloca um ambiente em cada região fechada por paredes, pilares e separadores (cômodos, corredores e áreas externas), com nome sugerido pelo que há dentro. Onde já existe ambiente, não coloca outro. Ctrl+Z desfaz.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Só este nível", classe: "ghost", onClick: function () { a.UI.fecharModal(); y.aplicarGerar("nivel"); } },
{ texto: "Projeto todo", classe: "primary", onClick: function () { a.UI.fecharModal(); y.aplicarGerar("projeto"); } }]);
return true;
},
esquemaFerramenta: function (y) {
var z = this, A = h(), B = this.estado(), C = (B && B.ambienteRegra) || (A ? A.REGRA_PADRAO : "face");
var D = null; try { D = a.BimArqUI && a.BimArqUI.nivelAtivo ? a.BimArqUI.nivelAtivo() : null; } catch (F) { D = null; }
var E = [];
if (y === "ambiente") E.push({ id: "p2d:nome", rotulo: "Nome do próximo ambiente", tipo: "texto", valor: this._cfg.nome || o });
E.push({ id: "p2d:regra", rotulo: "Cálculos de área e volume", tipo: "lista", valor: C,
opcoes: A ? Object.keys(A.REGRAS).map(function (F) { return { id: F, rotulo: A.REGRAS[F] }; }) : [] });
return { titulo: "Ferramenta: " + (y === "ambiente" ? "Ambiente" : "Separador de ambiente"), icone: "ambiente", semEditarTipo: true,
secoes: [{ nome: "Nível", params: [{ id: "p2d:nivel", rotulo: "Nível", leitura: true, valor: D ? D.nome : "sem níveis (plano de trabalho)" }] },
{ nome: y === "ambiente" ? "Ambiente" : "Separador", params: E }],
onMudar: function (F, G) {
if (F === "p2d:nome") z._cfg.nome = c(G).trim();
if (F === "p2d:regra" && j() && j().b2Op) j().b2Op({ op: "ambienteRegra", regra: String(G) });
return z.esquemaFerramenta(y);
} };
},
_plantaIds: function () {
var y = a.Bim2D; if (!y) return [];
try { return y.niveis().map(function (z) { return y.idPlanta(z.id); }); } catch (z) { return []; }
},
identLigado: function () {
var y = a.Bim2D, z = this._plantaIds(); if (!y || !z.length) return true;
try { return y.estilo(z[0]).identAmbiente !== false; } catch (A) { return true; }
},
definirPlantas: function (y) {
var z = a.Bim2D, A = i(); if (!z || !A) return false;
try { if (this._G && this._G._d2Config) this._G._d2Config(); } catch (C) {}
var B = z.estado();
this._plantaIds().forEach(function (C) {
var D = B.estilos[C] || z.estilo(C);
Object.keys(y).forEach(function (E) { D[E] = y[E]; });
B.estilos[C] = A.normEstilo(D);
});
z._gravar();
this._redesenharPlantas(false);
return true;
},
aplicarEsquema: function (y) {
if (!s[y]) y = "nenhum";
this.definirPlantas({ esquemaCores: y });
try { var z = a.Bim2D; if (y !== "nenhum" && z) z.plantasAbertas().forEach(function (D) { z.ajustar(D); }); } catch (D) {}
try {
var A = this._G, B = a.Bim2D;
if (y !== "nenhum" && A && A._d2PlantaPadrao && B && !B.plantasAbertas().length) {
var C = A._d2PlantaPadrao(); if (C) A._d2Abrir(C, (B.def(C) || {}).nome || "Planta baixa");
}
} catch (D) {}
k(y === "nenhum" ? "Esquema de cores desligado nas plantas." : "Esquema de cores " + s[y].toLowerCase() + " nas plantas, com a legenda ao lado.");
return true;
},
escolherEsquema: function () {
var y = this, z = a.Bim2D, A = "nenhum";
try { var B = this._plantaIds(); if (z && B.length) A = z.estilo(B[0]).esquemaCores || "nenhum"; } catch (D) {}
if (!a.UI || !a.UI.modal) { this.aplicarEsquema(A === "nome" ? "departamento" : (A === "nenhum" ? "nome" : "nenhum")); return; }
var C = '<p class="muted" style="margin:0 0 10px">Esquema de cores: cada ambiente da planta é pintado pela cor do valor escolhido, com a legenda ao lado. A cor de um valor é sempre a mesma.</p>' +
Object.keys(s).map(function (D) {
return '<label style="display:flex;gap:8px;align-items:center;padding:6px 0"><input type="radio" name="p2d-esq" value="' + D + '"' + (D === A ? " checked" : "") + "> " + s[D] + "</label>";
}).join("");
a.UI.modal("Esquema de cores", C, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar nas plantas", classe: "primary", onClick: function () {
var D = document.querySelector('input[name="p2d-esq"]:checked'); var E = D ? D.value : "nenhum";
a.UI.fecharModal(); y.aplicarEsquema(E);
} }
]);
},
secaoVista: function (y) {
if (!this.ativo()) return null;
return { nome: "Ambientes", params: [
{ id: "esquemaCores", rotulo: "Esquema de cores", tipo: "lista", valor: y.esquemaCores || "nenhum", opcoes: Object.keys(s).map(function (z) { return { id: z, rotulo: s[z] }; }) },
{ id: "identAmbiente", rotulo: "Identificadores de ambiente", tipo: "sim-nao", valor: y.identAmbiente !== false }
] };
},
anotarPlanta: function (y, z, A) {
if (!this.ativo() || !y || !y.nivel) return null;
var B = this.estado(); if (!B || (!b(B.ambientes).length && !b(B.separadores).length)) return null;
var C = this.planta(B, y.nivel, A, z, this._sel);
if (C) this._chamarExtras("anotarPlanta", [C, B, y, z, A]);
return C;
},
_extras: [],
registrarExtra: function (y) {
if (!y || this._extras.indexOf(y) >= 0) return false;
this._extras.push(y);
if (this._api && typeof y.montar3d === "function") { try { y.montar3d(this._api); } catch (z) {} }
return true;
},
_chamarExtras: function (y, z) {
this._extras.forEach(function (A) { if (A && typeof A[y] === "function") { try { A[y].apply(A, z || []); } catch (B) {} } });
},
_redesenharPlantas: function (y) {
var z = a.Bim2D; if (!z || !z.plantasAbertas) return;
if (!y && this._tPlanta) return;
var A = z.plantasAbertas();
if (y && z._cache) Object.keys(z._cache).forEach(function (B) { if (/^d2[cv]-/.test(B) && A.indexOf(B) < 0) A.push(B); });
if (y && z.mudou) { try { z.mudou(); } catch (B) {} }
A.forEach(function (B) {
try {
var C = z._cache && z._cache[B];
if (y && C && C.el && z.visivel && !z.visivel(B)) { if (z.sujar) z.sujar(B); else C.sujo = true; return; }
if (y) z.atualizar(B); else z.redesenhar(B, false);
} catch (D) {}
});
},
_agendarPlantas: function () {
var y = this, z = a.requestAnimationFrame;
if (this._tPlanta) {
if (this._tPlantaCorrida) { if (a.cancelAnimationFrame) a.cancelAnimationFrame(this._tPlantaCorrida.raf); clearTimeout(this._tPlantaCorrida.to); this._tPlantaCorrida = null; }
else if (this._tPlantaRaf && a.cancelAnimationFrame) a.cancelAnimationFrame(this._tPlanta); else clearTimeout(this._tPlanta);
}
var A = function () {
var G = y._tPlantaCorrida; y._tPlantaCorrida = null;
if (G) { if (a.cancelAnimationFrame) a.cancelAnimationFrame(G.raf); clearTimeout(G.to); }
y._tPlanta = 0; y._plantaEm = Date.now(); y._redesenharPlantas(true);
};
var B = this.PLANTA_DEB_MS || 250, C = Date.now();
if (this._plantaEm && C - this._plantaEm < B) { this._tPlantaRaf = false; this._plantaEm = C; this._tPlanta = setTimeout(A, B); return; }
var D = a.HidSombra, E = !!(D && D._as && D._as.w && !D._as.falhou);
if (E && typeof z === "function" && a.document && !a.document.hidden) {
var F = { raf: 0, to: 0 }; this._tPlantaRaf = false; this._tPlantaCorrida = F;
F.raf = z(A); F.to = setTimeout(A, 16); this._tPlanta = F.to;
return;
}
if (typeof z === "function" && a.document && !a.document.hidden) { this._tPlantaRaf = true; this._tPlanta = z(A); }
else { this._tPlantaRaf = false; this._tPlanta = setTimeout(A, 0); }
},
_info: function (y) {
var z = this.textoIdentificador(y);
return { uid: "edit:" + y.id, id: String(y.id), mid: "edit", expressID: String(y.id), tipo: "IFCSPACE", nome: z.nome + " " + z.numero, ambiente: true };
},
selecionar: function (y, z) {
var A = this.ambiente(y); if (!A) return false;
if (this._api && this._api.pick) this._api.pick(this._info(A)); else this.aoSelecionar(this._info(A));
if (this._sel !== String(A.id)) this.aoSelecionar(this._info(A));
if (z && z.enquadrar) this.enquadrar(A.id);
k("Selecionado: " + this.textoIdentificador(A).texto + ". As propriedades estão em Propriedades.");
return true;
},
_acende3d: function () { try { var y = a.BimRibbon; if (y && y.comando("ambientes-3d")) y.setAtivo("ambientes-3d", this.ver3d()); } catch (z) {} },
selecionado: function () { return this._sel; },
aoSelecionar: function (y) {
var z = y && y.uid ? String(y.uid) : "", A = /^edit:/.test(z) ? z.slice(5) : null;
var B = A && this.ambiente(A) ? A : null;
if (B === this._sel) return;
this._sel = B;
if (this._m3d) this._m3d.desenhar();
this._redesenharPlantas(false);
this._arvoreSeMudou();
},
enquadrar: function (y) {
var z = this.ambiente(y); if (!z) return false;
var A = z.calc || {}, B = b(A.contorno).map(function (N) { return [N.x, N.z]; });
if (!B.length && z.ponto) B = [[z.ponto.x - 1.5, z.ponto.z - 1.5], [z.ponto.x + 1.5, z.ponto.z + 1.5]];
if (!B.length) return false;
var C = Infinity, D = Infinity, E = -Infinity, F = -Infinity;
B.forEach(function (N) { C = Math.min(C, N[0]); E = Math.max(E, N[0]); D = Math.min(D, N[1]); F = Math.max(F, N[1]); });
var G = this._G, H = null;
try { H = G && G._bimVxEst ? G._bimVxEst().ativa : null; } catch (N) { H = null; }
var I = a.Bim2D;
if (H && I && (I.ehPlanta ? I.ehPlanta(H) : /^d2p-/.test(H)) && I._cache[H] && I._cache[H].svg) {
var J = Math.max(1.5, (E - C) * 0.4, (F - D) * 0.4);
I._aplicarVb(H, { x: C - J, y: D - J, w: E - C + 2 * J, h: F - D + 2 * J });
return true;
}
if (this._api && this._api.enquadrar && this._api.THREE) {
var K = this._api.THREE, L = d(A.base) ? A.base : 0, M = d(A.topo) ? A.topo : L + 2.8;
this._api.enquadrar(new K.Box3(new K.Vector3(C, L, D), new K.Vector3(E, M, F)));
return true;
}
return false;
},
separadoresDoAmbiente: function (y, z, A) {
if (!z) return [];
var B = z.calc || {}, C = {}, D = b(B.contorno).map(function (L) { return [L.x, L.z]; });
b(B.lados).forEach(function (L) { if (L && L.fonte && L.fonte.tipo === "separador") C[String(L.fonte.id)] = 1; });
if (!D.length && z.ponto) D = [[z.ponto.x, z.ponto.z]];
var E = Infinity, F = Infinity, G = -Infinity, H = -Infinity, I = 0.5;
D.forEach(function (L) { E = Math.min(E, L[0]); G = Math.max(G, L[0]); F = Math.min(F, L[1]); H = Math.max(H, L[1]); });
if (!B.contorno || !B.contorno.length) I = 2;
function J(L, M) { return L >= E - I && L <= G + I && M >= F - I && M <= H + I; }
var K = this.nivelDe(z, this._niveis(A));
return this.separadoresDoNivel(y && y.separadores, A, K).filter(function (L) {
return C[String(L.id)] || J(L.x0, L.z0) || J(L.x1, L.z1) || J((L.x0 + L.x1) / 2, (L.z0 + L.z1) / 2);
});
},
opAcompanhar: function (y, z) {
var A = y.clicado || y, B = { op: "separador", id: y.id, x0: A.x0, z0: A.z0, x1: A.x1, z1: A.z1 };
if (y.nivelId != null && y.nivelId !== "") B.nivelId = String(y.nivelId);
if (!z) B.acompanhar = false;
return B;
},
secoesAcoes: function (y) {
var z = this, A = this.ambiente(y); if (!A) return [];
var B = this.separadoresDoAmbiente(this.estado(), A, this.niveisObra()), C = [];
B.forEach(function (E, F) {
var G = Math.sqrt(Math.pow(E.x1 - E.x0, 2) + Math.pow(E.z1 - E.z0, 2)), H = "Separador " + (F + 1) + " (" + m(G, 2) + " m)";
C.push({ id: "p2d-sep:acomp:" + E.id, rotulo: H + " — acompanhar paredes", tipo: "sim-nao", valor: E.acompanhar !== false });
C.push({ id: "p2d-sep:apagar:" + E.id, rotulo: H, tipo: "botao", rotuloBotao: "Apagar linha", fn: function () { z.apagarSeparador(E.id); } });
});
var D = [];
if (C.length) D.push({ nome: "Separadores de ambiente", params: C });
D.push({ nome: "Excluir", params: [{ id: "p2d-amb:excluir", rotulo: "Ambiente", tipo: "botao", rotuloBotao: "Excluir ambiente", fn: function () { z.excluir(y); } }] });
return D;
},
mudarExtra: function (y, z) {
var A = /^p2d-sep:acomp:(.+)$/.exec(String(y)); if (!A) return false;
var B = b((this.estado() || {}).separadores).filter(function (F) { return String(F.id) === A[1]; })[0], C = j();
if (!B || !C || !C.b2Op) return false;
var D = z === true || z === "sim" || z === "true" || z === 1;
var E = C.b2Op(this.opAcompanhar(B, D));
k(D ? "Separador acompanha as paredes: a ponta solta vai até a parede mais próxima." : "Separador fixo: as pontas ficam onde foram clicadas.");
return E;
},
apagarSeparador: function (y) {
var z = j(); if (!z || !z.b2Op) return false;
var A = z.b2Op({ op: "apagar", id: String(y) });
if (A !== false) { k("Linha de separação apagada (Ctrl+Z volta)."); l("Linha de separação apagada.", "ok"); }
return A;
},
excluir: function (y) {
var z = j(), A = this.ambiente(y); if (!z || !z.b2Op || !A) return false;
var B = this.textoIdentificador(A).texto;
try { if (z.selecionar) z.selecionar([], "trocar"); } catch (D) {}
this._sel = null;
var C = z.b2Op({ op: "apagar", id: String(y) });
if (C !== false) { k("Ambiente " + B + " excluído (Ctrl+Z volta)."); l("Ambiente excluído.", "ok"); }
return C;
},
ramoNavegador: function () {
if (!this.ativo()) return null;
var y = this, z = this.estado(), A = this.arvore(b(z && z.ambientes), this.niveisObra(), this._sel);
(function B(C) { C.forEach(function (D) { if (D.ambId) D.fn = function () { y.selecionar(D.ambId, { enquadrar: true }); }; else if (D.vazio) D.fn = function () { try { a.BimShell.executar("ambiente"); } catch (E) {} }; if (D.filhos) B(D.filhos); }); })([A]);
return A;
},
_arvoreSeMudou: function () {
var y = this.estado(), z = "";
try { z = JSON.stringify(this.arvore(b(y && y.ambientes), this.niveisObra(), this._sel)); } catch (A) { z = ""; }
if (z === this._assArv) return;
this._assArv = z;
try { if (this._G && this._G._nivArvore) this._G._nivArvore(); } catch (A) {}
},
_colocar: function (y, z, A) {
var B = this._api, C = this.estado(); if (!B || !C) return false;
var D = B.edit, E = A || (D.b2 && D.b2.nivel ? { id: D.b2.nivel.id, elevacao: +D.b2.nivel.elevacao } : null);
var F = E && E.id != null && E.id !== "" ? E.id : null, G = E && d(E.elevacao) ? E.elevacao : D.base;
if (y === "ambiente") {
var H = this.opAmbiente(C, z, F, G, this._cfg.nome);
if (!H.ok) { B.hint(H.motivo); return false; }
B.op(H.op); if (B.fechou) B.fechou();
var I = this.ambiente(H.op.id);
var J = I ? this.resumoColocado(I) : "Ambiente colocado.";
B.hint(J + " Clique em outra região, ou Esc."); k(J);
return true;
}
if (y === "separador") {
if (!this._sep) { this._sep = { x: z.x, z: z.z, nivel: E }; B.hint("Separador de ambiente: agora a outra ponta da linha."); return true; }
var K = this._sep; this._sep = null;
var L = this.opSeparador(C, K, z, K.nivel && K.nivel.id != null ? K.nivel.id : F);
this._limparPrevias();
if (!L.ok) { B.hint(L.motivo); return true; }
B.op(L.op); if (B.fechou) B.fechou();
B.hint("Separador de ambiente criado (" + m(L.comprimento, 2) + " m). Clique o início do próximo, ou Esc.");
k("Separador de ambiente criado: as regiões dos dois lados viram ambientes diferentes.");
return true;
}
return false;
},
ferramenta: function () { return this._m3d ? this._m3d.ferramenta() : null; },
_nivelPlanta: function (y) {
var z = a.Bim2D, A = z && z.def ? z.def(y) : null; if (!A || !A.nivel) return null;
var B = this.niveisObra(), C = B.some(function (D) { return String(D.id) === String(A.nivel.id); });
return { id: C ? A.nivel.id : null, elevacao: e(A.nivel.y, 0) };
},
clique2d: function (y, z, A) {
var B = a.Bim2D; if (!this.ativo() || !(B && B.ehPlanta ? B.ehPlanta(y) : /^d2p-/.test(String(y)))) return false;
var C = this.ferramenta();
if (C) {
if (!A) return true;
var D = this._nivelPlanta(y);
this._colocar(C, { x: A[0], z: A[1] }, D);
return true;
}
var E = z && z.target && z.target.closest ? z.target.closest("[data-d2-amb]") : null;
if (E) { this.selecionar(E.getAttribute("data-d2-amb")); return true; }
return false;
},
mover2d: function (y, z, A) {
var B = a.Bim2D, C = B && B._cache ? B._cache[y] : null; if (!C || !C.svg) return;
var D = this.ativo() ? this.ferramenta() : null;
if (!D || !(B.ehPlanta ? B.ehPlanta(y) : /^d2p-/.test(String(y)))) { if (C.el && C.el.hasAttribute("data-d2-amb-ferr")) { C.el.removeAttribute("data-d2-amb-ferr"); this._limparPrevia2d(C); } return; }
C.el.setAttribute("data-d2-amb-ferr", D);
if (!A) return;
var E = Date.now(); if (E - this._ultMov < 50) return; this._ultMov = E;
var F = "http://www.w3.org/2000/svg", G = C.svg.querySelector(".d2-amb-previa");
if (D === "separador") {
if (!this._sep) { if (G) G.parentNode.removeChild(G); return; }
if (!G || G.tagName.toLowerCase() !== "line") { if (G) G.parentNode.removeChild(G); G = document.createElementNS(F, "line"); G.setAttribute("class", "d2-amb-previa"); G.setAttribute("vector-effect", "non-scaling-stroke"); C.svg.appendChild(G); }
G.setAttribute("x1", this._sep.x); G.setAttribute("y1", this._sep.z); G.setAttribute("x2", A[0]); G.setAttribute("y2", A[1]);
return;
}
var H = this._nivelPlanta(y), I = null;
try { I = this.previa(this.estado(), { x: A[0], z: A[1] }, H ? H.id : null, this.niveisObra(), H ? H.elevacao : 0); } catch (K) { I = null; }
if (!I || I.estado === "naoDelimitado" || !I.contorno.length) { if (G) G.parentNode.removeChild(G); return; }
if (!G || G.tagName.toLowerCase() !== "path") { if (G) G.parentNode.removeChild(G); G = document.createElementNS(F, "path"); G.setAttribute("class", "d2-amb-previa"); G.setAttribute("vector-effect", "non-scaling-stroke"); G.setAttribute("fill-rule", "evenodd"); C.svg.appendChild(G); }
var J = ""; [I.contorno].concat(I.furos).forEach(function (K) { K.forEach(function (L, M) { J += (M ? "L" : "M") + L[0] + " " + L[1]; }); J += "Z"; });
G.setAttribute("d", J); G.setAttribute("data-estado", I.estado);
},
_limparPrevia2d: function (y) { var z = y && y.svg ? y.svg.querySelector(".d2-amb-previa") : null; if (z) z.parentNode.removeChild(z); },
_limparPrevias: function () {
var y = a.Bim2D, z = this; if (!y || !y._cache) return;
Object.keys(y._cache).forEach(function (A) { var B = y._cache[A]; z._limparPrevia2d(B); if (B && B.el) B.el.removeAttribute("data-d2-amb-ferr"); });
if (this._m3d) this._m3d.limparPrevia();
},
montar3d: function (y) {
if (!this.ativo() || !y || !y.THREE || !y.scene) return null;
var z = this, A = y.THREE, B = y.edit;
this._api = y;
var C = new A.Group(); C.name = "p2d-ambientes"; y.scene.add(C);
var D = new A.Group(); D.name = "p2d-previa"; y.scene.add(D);
var E = {};
function F(M) {
if (E[M]) return E[M];
var N = {
vol: function () { return new A.MeshBasicMaterial({ color: 0x4a90d9, transparent: true, opacity: 0.10, depthWrite: false, side: A.DoubleSide }); },
volSel: function () { return new A.MeshBasicMaterial({ color: 0x1a6cb5, transparent: true, opacity: 0.24, depthWrite: false, side: A.DoubleSide }); },
aresta: function () { return new A.LineBasicMaterial({ color: 0x1a6cb5, transparent: true, opacity: 0.85, depthTest: false }); },
previa: function () { return new A.MeshBasicMaterial({ color: 0x1a6cb5, transparent: true, opacity: 0.22, depthWrite: false, depthTest: false, side: A.DoubleSide }); },
previaRed: function () { return new A.MeshBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.26, depthWrite: false, depthTest: false, side: A.DoubleSide }); },
linha: function () { return new A.LineBasicMaterial({ color: 0x1a6cb5, depthTest: false }); },
separador: function () { return new A.LineBasicMaterial({ color: 0x5b6b7c }); }
};
E[M] = N[M](); return E[M];
}
function G(M) { M.children.slice().forEach(function (N) { M.remove(N); if (N.geometry) N.geometry.dispose(); }); }
function H(M) { M.raycast = function () {}; return M; }
function I(M, N, O, P) {
var Q = function (Z) { return new A.Vector2(Z[0], Z[1]); }, R = M.concat.apply(M.slice(), N), S = M.length, T = [];
var U = []; try { U = A.ShapeUtils.triangulateShape(M.map(Q), N.map(function (Z) { return Z.map(Q); })); } catch (Z) { U = []; }
function V(Z, _) { T.push(R[Z][0], _, R[Z][1]); }
U.forEach(function (Z) { V(Z[0], O); V(Z[1], O); V(Z[2], O); if (P != null) { V(Z[0], P); V(Z[2], P); V(Z[1], P); } });
if (P != null) {
var W = [[0, S]], X = S; N.forEach(function (Z) { W.push([X, Z.length]); X += Z.length; });
W.forEach(function (Z) { for (var _ = 0; _ < Z[1]; _++) { var $ = Z[0] + _, aa = Z[0] + (_ + 1) % Z[1]; V($, O); V(aa, O); V(aa, P); V($, O); V(aa, P); V($, P); } });
}
var Y = new A.BufferGeometry(); Y.setAttribute("position", new A.Float32BufferAttribute(T, 3)); return Y;
}
function J(M, N, O, P) {
var Q = [];
[M].concat(N).forEach(function (S) {
for (var T = 0; T < S.length; T++) {
var U = S[T], V = S[(T + 1) % S.length];
Q.push(U[0], O, U[1], V[0], O, V[1]);
if (P != null) { Q.push(U[0], P, U[1], V[0], P, V[1], U[0], O, U[1], U[0], P, U[1]); }
}
});
var R = new A.BufferGeometry(); R.setAttribute("position", new A.Float32BufferAttribute(Q, 3)); return R;
}
var K = null;
var L = {
ferramenta: function () { return B && B.on && (B.sub === "ambiente" || B.sub === "separador") ? B.sub : null; },
dica: function (M) {
if (M === "ambiente") return "Ambiente: passe o mouse — a região fechada fica realçada — e clique dentro dela. Esc encerra.";
if (M === "separador") return "Separador de ambiente: clique as duas pontas da linha de separação. Esc encerra.";
return "";
},
desenhar: function (M) {
G(C);
M = M || B.estado;
var N = z.ver3d(), O = false;
try { var P = a.BIM && a.BIM.estiloVisualModo ? a.BIM.estiloVisualModo() : null; O = !!(P && P.modo === "realista"); } catch (U) {}
if (O) return;
b(M && M.ambientes).forEach(function (U) {
var V = U.calc || {}, W = z._sel != null && String(U.id) === String(z._sel);
if (V.estado !== "delimitado" || !(N || W)) return;
var X = b(V.contorno).map(function (ba) { return [ba.x, ba.z]; }), Y = b(V.furos).map(function (ba) { return ba.map(function (ca) { return [ca.x, ca.z]; }); });
if (X.length < 3) return;
var Z = d(V.base) ? V.base : 0, _ = d(V.topo) && V.topo > Z ? V.topo : Z + 0.1;
if (d(V.alturaVolume) && V.alturaVolume > 0.01) _ = Math.min(_, Z + V.alturaVolume);
var $ = H(new A.Mesh(I(X, Y, Z + 0.002, _), F(W ? "volSel" : "vol"))); $.renderOrder = 990; $.userData.ambienteId = String(U.id);
C.add($);
if (W) { var aa = H(new A.LineSegments(J(X, Y, Z + 0.002, _), F("aresta"))); aa.renderOrder = 991; C.add(aa); }
});
var Q = {}; z.niveisObra().forEach(function (U) { Q[String(U.id)] = U.elevacao; });
var R = [];
b(M && M.separadores).forEach(function (U) {
var V = (U.nivelId != null && d(Q[String(U.nivelId)]) ? Q[String(U.nivelId)] : (B.base || 0)) + 0.012;
R.push(U.x0, V, U.z0, U.x1, V, U.z1);
});
if (R.length) {
var S = new A.BufferGeometry(); S.setAttribute("position", new A.Float32BufferAttribute(R, 3));
var T = H(new A.LineSegments(S, F("separador"))); T.renderOrder = 992; T.name = "p2d-separadores"; C.add(T);
}
},
limparPrevia: function () { G(D); K = null; },
clique: function (M, N, O, P) {
if (M !== "ambiente" && M !== "separador") return false;
if (!P) { y.hint("Não achei o ponto no plano de trabalho: clique no chão do nível."); return true; }
L.limparPrevia();
z._colocar(M, { x: P.x, z: P.z }, null);
return true;
},
mover: function (M) {
var N = L.ferramenta(); if (!N) return false;
var O = Date.now(); if (O - z._ultMov < 50) return true; z._ultMov = O;
var P = y.planoPonto(M.clientX, M.clientY); if (!P) return true;
var Q = (B.base || 0) + 0.02;
if (N === "separador") {
G(D); K = null;
if (z._sep) { var R = H(new A.Line(new A.BufferGeometry().setFromPoints([new A.Vector3(z._sep.x, Q, z._sep.z), new A.Vector3(P.x, Q, P.z)]), F("linha"))); R.renderOrder = 998; D.add(R); }
return true;
}
var S = B.b2 && B.b2.nivel ? B.b2.nivel : null, T = null;
try { T = z.previa(B.estado, { x: P.x, z: P.z }, S ? S.id : null, z.niveisObra(), B.base); } catch (X) { T = null; }
var U = T && T.contorno.length ? T.estado + "|" + T.area + "|" + T.contorno.length : null;
if (U === K) return true;
G(D); K = U;
if (!U) { y.hint("Ambiente: aqui não há região fechada (o ambiente ficaria não delimitado). Passe o mouse dentro de uma sala."); return true; }
var V = H(new A.Mesh(I(T.contorno, T.furos, Q, null), F(T.estado === "redundante" ? "previaRed" : "previa"))); V.renderOrder = 997; D.add(V);
var W = H(new A.LineSegments(J(T.contorno, T.furos, Q, null), F("linha"))); W.renderOrder = 998; D.add(W);
y.hint(T.estado === "redundante" ? "Esta região já tem ambiente: o novo seria redundante (aviso de ambiente redundante)." : "Ambiente: " + n(T.area) + " (" + (T.regraNome || "Na face da parede") + "). Clique para colocar.");
return true;
},
aposRebuild: function (M) {
if (z._sel && !b(M && M.ambientes).some(function (N) { return String(N.id) === String(z._sel); })) z._sel = null;
L.limparPrevia();
L.desenhar(M);
z._chamarExtras("aposRebuild", [M]);
if (b(M && M.ambientes).length || z._assArv) z._arvoreSeMudou();
z._agendarPlantas();
},
aoSub: function (M) {
z._sep = null;
z._limparPrevias();
if (M !== "ambiente" && M !== "separador") {
try { if (a.BimRibbon) { a.BimRibbon.setAtivo("ambiente", false); a.BimRibbon.setAtivo("separador-ambiente", false); } } catch (N) {}
}
}
};
this._m3d = L;
this._ligarDelete();
this._chamarExtras("montar3d", [y]);
return L;
},
_ligarDelete: function () {
if (this._delLigado || typeof document === "undefined") return; this._delLigado = true;
var y = this;
document.addEventListener("keydown", function (z) {
if (z.key !== "Delete" && z.key !== "Del") return;
if (z.ctrlKey || z.metaKey || z.altKey || z.shiftKey || !y._sel || !y.ativo() || y.ferramenta()) return;
var A = z.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(A.tagName || "") || A.isContentEditable) return;
var B = document.querySelector(".bim-revit"); if (!B || !B.getClientRects().length) return;
if (!y.ambiente(y._sel)) { y._sel = null; return; }
z.preventDefault(); z.stopPropagation();
y.excluir(y._sel);
}, true);
}
};
a.BimAmbienteUI = x;
try {
if (a.BimNavegador) a.BimNavegador.registrar({ id: "ambientes", depois: "tabelas", montar: function () { return x.ativo() ? x.ramoNavegador() : null; } });
} catch (y) {}
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
