/*RA:ed2c1af8da8ee33347223f210d2df35c:62ca9ea19b0fa9736dd3615c6e13cdae*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { return null; } } return null; }
function c(B) {
var C = { DXF: "./dxf.js", ProjClass: "./projclass.js", ProjLer: "./projler.js", ProjPdf: "./projpdf.js", ProjEletr: "./projeletr.js", ProjTriagem: "./projtriagem.js", MorIfcOrc: "./mor/ifcorc.js" };
return b(B, C[B]);
}
function d(B) { return Object.prototype.toString.call(B) === "[object Array]" ? B : []; }
function e(B) { return Math.round((Number(B) || 0) * 100) / 100; }
function f(B) { return String(e(B)).replace(".", ","); }
function g(B) { return String(B == null ? "" : B).replace(/[&<>"']/g, function (C) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[C]; }); }
function h(B) { var C = B.x2 - B.x1, D = B.y2 - B.y1; return Math.sqrt(C * C + D * D); }
var i = "DWG é formato fechado: exporte em DXF no AutoCAD (Salvar como → DXF) e solte aqui";
var j = 30;
function k(B) {
var C = /\.([a-z0-9]+)$/i.exec(String(B || "")), D = C ? C[1].toLowerCase() : "";
return D === "ifc" || D === "dxf" || D === "pdf" || D === "dwg" ? D : "outro";
}
function l(B, C, D) {
var E = d(B.elementos).filter(function (Q) { return Q.pavimento === C.nome; });
var F = E.filter(function (Q) { return Q.papel === "parede-alvenaria"; });
var G = d(B.espacos).filter(function (Q) { return Q.pavimento === C.nome; });
var H = G.filter(function (Q) { return !Q.pendente && Q.areaPiso > 0; }).length;
var I = G.filter(function (Q) { return !Q.semNome; }).length;
if (F.length < 2 || H > 0 || I > 0) return { tipo: "planta" };
var J = 0, K = 0, L = 0;
F.forEach(function (Q) { var R = Q.geo || {}, S = h(R); L += S; if (Math.abs(R.y2 - R.y1) < 0.1 * S) J += S; else if (Math.abs(R.x2 - R.x1) < 0.1 * S) K += S; });
var M = L - J - K;
var N = C.bbox || {}, O = Math.max(1e-6, (N.x1 - N.x0) * (N.y1 - N.y0)), P = 0;
d(D).forEach(function (Q) { var R = d(Q.contornos)[0] || []; if (!R.length) return; var S = R[0]; if (S && S[0] >= N.x0 && S[0] <= N.x1 && S[1] >= N.y0 && S[1] <= N.y1) P += Math.abs(Q.area || 0); });
if (P > 0.08 * O) return { tipo: "corte", porque: "hachura (laje/terreno) cobre " + Math.round(100 * P / O) + " % da vista e nenhum recinto fecha" };
if (L > 0 && M / L >= 0.5) return { tipo: "corte", porque: Math.round(100 * M / L) + " % dos «pares» são diagonais (hachura de laje/terreno em traço) e nenhum recinto fecha" };
if (L > 0 && J / L >= 0.7) return { tipo: "fachada", porque: Math.round(100 * J / L) + " % dos traços são horizontais longos e nenhum par fecha recinto" };
if (L >= 30) return { tipo: "fachada/corte", porque: f(L) + " m de pares paralelos sem nenhum recinto fechado nem nome de ambiente" };
return { tipo: "planta" };
}
function m(B, C) {
var D = [];
d(B.plantas).forEach(function (F) {
var G = l(B, F, C); if (G.tipo === "planta") return;
D.push({ nome: F.nome, tipo: G.tipo, porque: G.porque });
});
if (!D.length) return D;
var E = {}; D.forEach(function (F) { E[F.nome] = 1; });
B.elementos = d(B.elementos).filter(function (F) { return !E[F.pavimento]; });
B.espacos = d(B.espacos).filter(function (F) { return !E[F.pavimento]; });
B.plantas = d(B.plantas).filter(function (F) { return !E[F.nome]; });
if (B.modelo) B.modelo.pavimentos = d(B.modelo.pavimentos).filter(function (F) { return !E[F.nome]; });
D.forEach(function (F) { d(B.avisos).push("vista «" + F.nome + "» parece " + F.tipo.toUpperCase() + " (" + F.porque + "): fora do orçamento, para não virar parede falsa"); });
return D;
}
function n(B) {
var C = { paredePorEsp: {}, paredeM: 0, portas: 0, janelas: 0, ambientes: 0, ambientesSemNome: 0, ambientesPendentes: 0, loucas: {}, eletrica: { luz: 0, tomadas: 0, interruptores: 0, quadros: 0, disjuntores: 0, cabos: 0 } };
d(B.elementos).forEach(function (D) {
var E = D.papel;
if (E === "parede-alvenaria") { var F = Math.round((D.qto.largura || 0) * 100) + " cm"; C.paredePorEsp[F] = e((C.paredePorEsp[F] || 0) + (D.qto.comprimento || 0)); C.paredeM = e(C.paredeM + (D.qto.comprimento || 0)); }
else if (E === "porta") C.portas++;
else if (E === "janela") C.janelas++;
else if (E === "louca") C.loucas[D.sub || "?"] = (C.loucas[D.sub || "?"] || 0) + 1;
else if (E === "luminaria") C.eletrica.luz++;
else if (E === "tomada") C.eletrica.tomadas++;
else if (E === "interruptor") C.eletrica.interruptores++;
else if (E === "quadro-eletrico") C.eletrica.quadros++;
else if (E === "disjuntor") C.eletrica.disjuntores++;
else if (E === "cabo") C.eletrica.cabos++;
});
d(B.espacos).forEach(function (D) { C.ambientes++; if (D.semNome) C.ambientesSemNome++; if (D.pendente) C.ambientesPendentes++; });
return C;
}
function o(B, C) { return { arquivo: B, tipo: C, ok: false, erro: "", disciplinas: [], porqueDisciplina: "", escala: "", escalaComo: "", pavimentos: [], partes: [], plantas: [], avisos: [], naoReconhecidos: [], resumo: null, vistasFora: [] };
}
function p(B, C, D) {
B.partes.push({ modelo: C, origem: D });
d(C.plantas).forEach(function (E) {
if (!d(E.paredes).length) return;
B.plantas.push({ nome: E.nome, folha: D.folha || "", bbox: E.bbox, paredes: d(E.paredes),
vaos: d(C.elementos).filter(function (F) { return F.pavimento === E.nome && (F.papel === "porta" || F.papel === "janela"); }).map(function (F) { return { tipo: F.papel, geo: F.geo }; }),
loucas: d(C.elementos).filter(function (F) { return F.pavimento === E.nome && F.papel === "louca" && F.geo && F.geo.x != null; }).map(function (F) { return { x: F.geo.x, y: F.geo.y, sub: F.sub }; }),
ambientes: d(C.espacos).filter(function (F) { return F.pavimento === E.nome && F.x != null; }).map(function (F) { return { x: F.x, y: F.y, nome: F.nome, area: F.areaPiso, pendente: !!F.pendente }; }) });
});
d(C.modelo && C.modelo.pavimentos).forEach(function (E) { if (B.pavimentos.indexOf(E.nome) < 0) B.pavimentos.push(E.nome); });
}
function q(B) {
var C = { elementos: [], espacos: [] };
B.partes.forEach(function (D) { C.elementos = C.elementos.concat(d(D.modelo.elementos)); C.espacos = C.espacos.concat(d(D.modelo.espacos)); });
B.resumo = n(C);
if (B.partes.length && !C.elementos.length && !B.erro) B.avisos.push("nada mensurável saiu deste arquivo");
B.ok = B.partes.length > 0 && C.elementos.length > 0;
return B;
}
function r(B, C, D) {
D = D || {};
var E = o(C, "dxf"), F = c("DXF"), G = c("ProjClass"), H = c("ProjLer"), I = c("ProjTriagem");
if (!F || !G || !H || !I) { E.erro = "os motores do DXF não carregaram"; return q(E); }
var J;
try { J = F.parse(String(B || ""), { blocos: true }); } catch (K) { E.erro = "não consegui ler o DXF: " + K.message; return q(E); }
return t(J, E, C, D, F, G, H, I);
}
function s(B, C, D, E, F, G) {
D = D || {};
var H = o(C, "dxf"), I = c("DXF"), J = c("ProjClass"), K = c("ProjLer"), L = c("ProjTriagem");
if (!I || !J || !K || !L) { H.erro = "os motores do DXF não carregaram"; F(q(H)); return; }
if (!I.parseAsync) { F(r(B, C, D)); return; }
I.parseAsync(String(B || ""), { blocos: true }, E, function (M, N) {
if (!M) { if (N === "cancelado") { H.erro = "leitura cancelada"; F(q(H), "cancelado"); return; } H.erro = "não consegui ler o DXF: " + N; F(q(H)); return; }
if (E) E(null, "medir");
setTimeout(function () {
try { F(t(M, H, C, D, I, J, K, L)); } catch (O) { H.erro = "não consegui ler o DXF: " + (O && O.message || O); F(q(H)); }
}, 20);
}, G);
}
function t(B, C, D, E, F, G, H, I) {
if (!B || !d(B.segmentos).length) { C.erro = "o DXF não tem linhas legíveis (LINE, LWPOLYLINE, ARC…)"; return q(C); }
var J = I.triar({ nomeArquivo: D, texto: d(B.textos).slice(0, 4000).map(function (P) { return P.txt; }), camadas: Object.keys(B.layers || {}) });
C.disciplinas = J.disciplinas; C.porqueDisciplina = J.porque;
var K = G.classificar(B, { mem: E.mem });
var L = H.ler(B, K, {});
if (!L.ok) { C.erro = L.erro; return q(C); }
C.vistasFora = m(L, B.hachuras);
var M = L.escala || {};
C.escala = M.corrige && M.corrige !== 1 ? "×" + f(M.corrige) + " sobre a unidade do arquivo" : "unidade do arquivo (" + ((B.unidade && B.unidade.origem) || "?") + ")";
C.escalaComo = M.nota || ("sem cotas suficientes para conferir: vale a unidade declarada no arquivo");
C.avisos = C.avisos.concat(d(L.avisos));
d(K.naoReconhecidos && K.naoReconhecidos.blocos).forEach(function (P) { C.naoReconhecidos.push({ classe: "bloco", nome: P.nome, n: P.n, motivo: P.motivo + (P.layer ? " (camada «" + P.layer + "»)" : "") }); });
var N = L.naoUsados || {};
if (N.portaSemVao) C.naoReconhecidos.push({ classe: "porta", nome: "bloco de porta", n: N.portaSemVao, motivo: "sem vão de parede reconhecido" });
if (N.insercoesForaDePlanta) C.naoReconhecidos.push({ classe: "louça/metal", nome: "fora das plantas", n: N.insercoesForaDePlanta, motivo: "em corte, detalhe ou fachada" });
C.vistasFora.forEach(function (P) { C.naoReconhecidos.push({ classe: "vista", nome: P.nome, n: 1, motivo: P.tipo + ": " + P.porque }); });
var O = J.disciplinas.indexOf("arquitetura") >= 0 || !J.disciplinas.length ? "arquitetura" : J.principal;
if (d(L.plantas).length) p(C, L, { arquivo: D, folha: "modelo", vista: d(L.plantas).map(function (P) { return P.nome; }).join(", "), disciplina: O });
else C.erro = C.erro || "nenhuma planta de pavimento reconhecida";
return q(C);
}
function u(B, C, D) {
D = D || {};
var E = o(C, "pdf"), F = c("ProjPdf"), G = c("ProjEletr"), H = c("ProjTriagem");
if (!F || !G || !H) { E.erro = "os motores do PDF não carregaram"; return q(E); }
var I = d(B);
if (!I.length) { E.erro = "o PDF não abriu (protegido ou corrompido?)"; return q(E); }
if (D.totalPaginas > I.length) E.avisos.push("o PDF tem " + D.totalPaginas + " páginas; li as " + I.length + " primeiras");
var J = [];
I.forEach(function (K, L) {
var M = "folha " + (L + 1), N = d(K.linhas), O = d(K.segmentos);
var P = H.triar({ nomeArquivo: C, texto: N });
var Q = P.disciplinas.slice();
if (!Q.length && O.length) Q = ["arquitetura"];
Q.forEach(function (R) { if (E.disciplinas.indexOf(R) < 0) E.disciplinas.push(R); });
E.porqueDisciplina += (E.porqueDisciplina ? " · " : "") + M + ": " + (P.disciplinas.length ? P.porque : (O.length ? "sem texto: tentada como planta pela geometria" : P.porque));
if (!N.join("").trim()) E.avisos.push(M + ": PDF sem texto (fonte virada em traço ou página escaneada) — sem cotas, títulos, nomes de ambiente nem quadro de cargas legíveis");
Q.forEach(function (R) {
if (R === "eletrica") {
var S = G.ler(N);
if (S.ok && d(S.elementos).length) p(E, S, { arquivo: C, folha: M, vista: "texto da folha", disciplina: "eletrica" });
else E.avisos.push(M + ": elétrica sem quadro de cargas nem pontos legíveis no texto");
d(S.avisos).forEach(function (W) { E.avisos.push(M + ": " + W); });
} else if (R === "arquitetura") {
if (!O.length) { E.avisos.push(M + ": arquitetura sem traço vetorial (imagem escaneada): não medida"); E.naoReconhecidos.push({ classe: "folha", nome: M, n: 1, motivo: "sem traço vetorial" }); return; }
var T = F.lerPagina({ segmentos: O, textos: d(K.textos) }, {});
if (!T.ok) { E.avisos.push(M + ": " + T.erro); E.naoReconhecidos.push({ classe: "folha", nome: M, n: 1, motivo: T.erro }); return; }
var U = m(T, []);
U.forEach(function (W) { W.nome = M + " — " + W.nome; E.vistasFora.push(W); E.naoReconhecidos.push({ classe: "vista", nome: W.nome, n: 1, motivo: W.tipo + ": " + W.porque }); });
T.plantas.forEach(function (W) { W.nome = M + " — " + W.nome; });
T.elementos.forEach(function (W) { W.pavimento = M + " — " + W.pavimento; });
T.espacos.forEach(function (W) { W.pavimento = M + " — " + W.pavimento; });
if (T.modelo) T.modelo.pavimentos.forEach(function (W) { W.nome = M + " — " + W.nome; });
J.push(T.pdf.escala + " (" + (T.pdf.origemEscala === "carimbo" ? "carimbo, conferido pelas paredes" : "pela espessura das paredes, caneta " + T.pdf.caneta + " pt") + ")");
d(T.avisos).forEach(function (W) { E.avisos.push(M + ": " + W); });
if (d(T.plantas).length) p(E, T, { arquivo: C, folha: M, vista: d(T.plantas).map(function (W) { return W.nome; }).join(", "), disciplina: "arquitetura" });
} else {
var V = H.DADOS.suportadas[R];
E.avisos.push(M + ": disciplina «" + R + "» " + (V ? "pede outro leitor (" + V + ")" : "ainda sem leitor") + ": fora do orçamento");
E.naoReconhecidos.push({ classe: "folha", nome: M + " (" + R + ")", n: 1, motivo: "disciplina sem leitor nesta tela" });
}
});
});
E.escala = J.length ? J[0] : (E.disciplinas.indexOf("eletrica") >= 0 ? "não se aplica (lido pelo texto)" : "");
E.escalaComo = J.length > 1 ? "por folha: " + J.join("; ") : (J.length ? "a cota/carimbo manda; sem eles, a espessura de parede comum (9–25 cm)" : "");
if (!E.partes.length && !E.erro) E.erro = "nada mensurável no PDF";
return q(E);
}
function v(B, C) {
var D = o(C, "ifc");
if (!B || !B.ok) { D.erro = (B && B.erro) || "IFC não lido"; return q(D); }
D.disciplinas = ["modelo IFC"]; D.porqueDisciplina = "IFC: as disciplinas vêm das classes do modelo"; D.escala = "metros (IFC)"; D.escalaComo = "unidade do arquivo IFC";
D.partes.push({ modelo: B, origem: { arquivo: C, folha: "modelo", vista: "IFC", disciplina: "arquitetura" }, ifc: true });
d(B.modelo && B.modelo.pavimentos).forEach(function (E) { if (E && E.nome) D.pavimentos.push(E.nome); });
d(B.cobertura && B.cobertura.semRegra).forEach(function (E) { D.naoReconhecidos.push({ classe: E.classe, nome: E.nome, n: 1, motivo: E.motivo }); });
return q(D);
}
function w(B) { var C = o(B, "dwg"); C.erro = i; return C; }
function x(B) { var C = o(B, "outro"); C.erro = "formato não lido aqui (aceitos: .ifc, .dxf, .pdf)"; return C; }
function y(B, C) {
C = C || {};
var D = c("ProjTriagem"), E = c("MorIfcOrc");
if (!D || !E) return { ok: false, erro: "os motores de junção/orçamento não carregaram", lidos: B };
var F = [], G = [];
d(B).forEach(function (M) {
M.partes.forEach(function (N) { F.push({ modelo: N.modelo, origem: N.origem }); });
M.naoReconhecidos.forEach(function (N) { G.push({ classe: N.classe, nome: M.arquivo + ": " + N.nome + (N.n > 1 ? " (×" + N.n + ")" : ""), predef: "", material: "", motivo: N.motivo, n: N.n || 1 }); });
});
if (!F.length) {
var H = d(B).map(function (M) { return M.arquivo + ": " + (M.erro || "nada mensurável"); });
return { ok: false, erro: "Nenhum arquivo deu medida para orçar. " + H.join(" · "), lidos: B };
}
var I = D.juntar(F);
var J = {}; I.elementos.forEach(function (M) { J[M.id] = M.origem; });
var K = G.reduce(function (M, N) { return M + (N.n || 1); }, 0);
I.cobertura = { fonte: "projeto", lidos: I.elementos.length + K, classificados: I.elementos.length, semRegra: G, naoReconhecidos: K, completa: true, ambientes: I.espacos.length };
var L = E.orcar(I, { padrao: C.padrao || "medio", params: C.params || {}, obter: C.obter });
if (!L.ok) return { ok: false, erro: L.erro, lidos: B };
d(I.duplicados).forEach(function (M) { L.avisos.push("junção: " + M.motivo); });
return { ok: true, res: L, modelo: I, origemPorId: J, lidos: B, naoReconhecidos: K };
}
function z(B, C) {
C = C || {};
var D = B.bbox || { x0: 0, y0: 0, x1: 1, y1: 1 }, E = 0.5, F = Math.max(0.1, D.x1 - D.x0 + 2 * E), G = Math.max(0.1, D.y1 - D.y0 + 2 * E);
var H = C.largura || 640, I = Math.round(H * G / F), J = "";
function K(N) { return Math.round(N * 1000) / 1000; }
function L(N, O, P) { return '<line x1="' + K(N.x1) + '" y1="' + K(-N.y1) + '" x2="' + K(N.x2) + '" y2="' + K(-N.y2) + '" stroke="' + O + '" stroke-width="' + K(P) + '" stroke-linecap="butt"/>'; }
d(B.paredes).forEach(function (N) { J += L(N, "#d32f2f", Math.max(0.08, N.espessura || 0.15)); });
d(B.vaos).forEach(function (N) { if (N.geo) J += L(N.geo, N.tipo === "porta" ? "#2e7d32" : "#1565c0", 0.28); });
d(B.loucas).forEach(function (N) { J += '<circle cx="' + K(N.x) + '" cy="' + K(-N.y) + '" r="0.22" fill="#6a1b9a"><title>' + g(N.sub) + "</title></circle>"; });
var M = Math.max(0.25, Math.min(F, G) / 40);
d(B.ambientes).forEach(function (N) { J += '<text x="' + K(N.x) + '" y="' + K(-N.y) + '" font-size="' + K(M) + '" fill="' + (N.pendente ? "#c62828" : "#333") + '" text-anchor="middle">' + g(N.nome) + (N.area ? " " + f(N.area) + " m²" : "") + "</text>"; });
return '<svg xmlns="http://www.w3.org/2000/svg" data-proj-svg="1" style="display:block;width:100%;height:auto;max-width:' + H + 'px;max-height:' + Math.min(I, 520) + 'px;background:#fff;border:1px solid #ccc" viewBox="' + K(D.x0 - E) + " " + K(-D.y1 - E) + " " + K(F) + " " + K(G) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Prévia da planta «' + g(B.nome) + '»">' + J + "</svg>";
}
var A = { AVISO_DWG: i, MAX_PAGINAS: j, tipo: k, lerDxf: r, lerDxfAsync: s, lerPdf: u, deIfc: v, dwg: w, outro: x, orcar: y, resumo: n, svgPlanta: z, tipoVista: l, filtrarVistas: m };
a.ProjOrcar = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : globalThis);
