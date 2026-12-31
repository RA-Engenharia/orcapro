/*RA:a4ca2afd3ba5275f6d1dbe99fa06cede:57a1115f1027dd8111e71aa8955bc353*/
(function (a) {
"use strict";
var b = a.Docx;
if (typeof require === "function" && typeof module !== "undefined") {
if (!b) { try { b = require("./docx.js"); } catch (A) { b = null; } }
}
var c = {
edital: { id: "edital", nome: "Edital" },
tr: { id: "tr", nome: "TR / Projeto básico" },
contrato: { id: "contrato", nome: "Contrato" },
etp: { id: "etp", nome: "ETP — Estudo técnico preliminar" },
dfd: { id: "dfd", nome: "DFD — Documento de formalização da demanda" }
};
var d = ["edital", "tr", "contrato", "etp", "dfd"];
var e = 8 * 1024 * 1024;
var f = "B91C1C";
function g(A) { return Object.prototype.toString.call(A) === "[object Array]" ? A : []; }
function h(A) { return A === null || A === undefined || (typeof A === "string" && A.replace(/\s/g, "") === ""); }
function i(A, B) { return A[B] | (A[B + 1] << 8); }
function j(A, B) { return (A[B] | (A[B + 1] << 8) | (A[B + 2] << 16) | (A[B + 3] << 24)) >>> 0; }
function k(A) {
if (typeof TextDecoder !== "undefined") return new TextDecoder("utf-8").decode(A);
var B = "", C; for (C = 0; C < A.length; C++) B += String.fromCharCode(A[C]);
try { return decodeURIComponent(escape(B)); } catch (D) { return B; }
}
function l(A) {
if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(A);
var B = unescape(encodeURIComponent(A)), C = new Uint8Array(B.length), D; for (D = 0; D < B.length; D++) C[D] = B.charCodeAt(D);
return C;
}
function m(A) {
return String(A).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'")
.replace(/&#(\d+);/g, function (B, C) { return String.fromCharCode(+C); })
.replace(/&#x([0-9a-fA-F]+);/g, function (B, C) { return String.fromCharCode(parseInt(C, 16)); }).replace(/&amp;/g, "&");
}
function n(A) {
return String(A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
}
function o(A, B) {
var C = (A instanceof Uint8Array) ? A : new Uint8Array(A || []);
var D = -1, E;
for (E = C.length - 22; E >= 0 && E > C.length - 66000; E--) { if (j(C, E) === 0x06054b50) { D = E; break; } }
if (D < 0) return Promise.reject(new Error("O arquivo não é um .docx válido (não achei o índice do ZIP). Salve o modelo como «Documento do Word (.docx)»."));
var F = i(C, D + 10), G = j(C, D + 16), H = [], I = G, J;
for (J = 0; J < F; J++) {
if (j(C, I) !== 0x02014b50) return Promise.reject(new Error("O índice do arquivo está corrompido."));
var K = i(C, I + 28), L = i(C, I + 30), M = i(C, I + 32);
H.push({ nome: k(C.subarray(I + 46, I + 46 + K)), metodo: i(C, I + 10), csize: j(C, I + 20), off: j(C, I + 42) });
I += 46 + K + L + M;
}
var N = {}, O = [], P = Promise.resolve();
H.forEach(function (Q) {
P = P.then(function () {
if (j(C, Q.off) !== 0x04034b50) throw new Error("Entrada corrompida no arquivo: " + Q.nome);
var R = i(C, Q.off + 30 - 4), S = i(C, Q.off + 30 - 2), T = Q.off + 30 + R + S, U = C.subarray(T, T + Q.csize);
O.push(Q.nome);
if (/\/$/.test(Q.nome)) return;
if (Q.metodo === 0) { N[Q.nome] = U.slice(0); return; }
if (Q.metodo !== 8) throw new Error("O arquivo usa uma compressão que não leio (" + Q.nome + ").");
if (typeof B !== "function") throw new Error("O arquivo está comprimido e este aparelho não sabe descomprimir.");
return Promise.resolve(B(U.slice(0))).then(function (V) { N[Q.nome] = (V instanceof Uint8Array) ? V : new Uint8Array(V); });
});
});
return P.then(function () { return { arquivos: N, ordem: O.filter(function (Q) { return N[Q]; }) }; });
}
var p = /\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g;
var q = /<w:r(?:\s[^>]*)?>[\s\S]*?<\/w:r>/g;
var r = /^(<w:r(?:\s[^>]*)?>)(<w:rPr>[\s\S]*?<\/w:rPr>)?<w:t(?:\s[^>]*)?>([^<]*)<\/w:t><\/w:r>$/;
var s = /^(\s|<w:proofErr[^>]*\/>|<w:bookmark(?:Start|End)[^>]*\/>)*$/;
function t(A) {
var B = '<w:color w:val="' + f + '"/>', C = "<w:b/>";
if (!A) return "<w:rPr>" + C + B + "</w:rPr>";
var D = A.replace(/<w:color\s[^>]*\/>/g, "");
if (!/<w:b[\s/>]/.test(D)) D = D.replace("</w:rPr>", C + "</w:rPr>");
return D.replace("</w:rPr>", B + "</w:rPr>");
}
function u(A, B, C, D) {
if (C === "") return "";
return A + (D ? t(B) : (B || "")) + '<w:t xml:space="preserve">' + n(C) + "</w:t></w:r>";
}
function v(A) {
var B = [], C, D = new RegExp(p.source, "g");
while ((C = D.exec(A)) !== null) B.push({ ini: C.index, fim: C.index + C[0].length, id: C[1].toLowerCase() });
return B;
}
function w(A, B) {
var C = "", D = [];
A.forEach(function (J, K) { D.push(C.length); C += J.texto; });
var E = v(C);
if (!E.length) return null;
function F(J) { var K = 0; while (K + 1 < A.length && D[K + 1] <= J) K++; return K; }
var G = "", H = 0;
function I(J, K) {
var L = J;
while (L < K) {
var M = F(L), N = M + 1 < A.length ? D[M + 1] : C.length, O = Math.min(K, N);
G += u(A[M].open, A[M].rPr, C.substring(L, O), false);
L = O;
}
}
E.forEach(function (J) {
I(H, J.ini);
var K = A[F(J.ini)], L = B(J.id);
G += u(K.open, K.rPr, L.texto, L.vermelho);
H = J.fim;
});
I(H, C.length);
return { xml: G, campos: E.map(function (J) { return J.id; }) };
}
function x(A, B) {
var C = [];
var D = A.replace(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g, function (E) {
var F = [], G, H = new RegExp(q.source, "g");
while ((G = H.exec(E)) !== null) {
var I = r.exec(G[0]);
F.push({ ini: G.index, fim: G.index + G[0].length, xml: G[0], simples: !!I, open: I ? I[1] : null, rPr: I ? (I[2] || "") : null, texto: I ? m(I[3]) : null });
}
var J = [], K = null;
F.forEach(function (P) {
if (!P.simples) { K = null; return; }
if (K && s.test(E.substring(K[K.length - 1].fim, P.ini))) K.push(P);
else { K = [P]; J.push(K); }
});
var L = E;
for (var M = J.length - 1; M >= 0; M--) {
var N = J[M], O = w(N, B);
if (!O) continue;
L = L.substring(0, N[0].ini) + O.xml + L.substring(N[N.length - 1].fim);
C = O.campos.concat(C);
}
return L;
});
return { xml: D, campos: C };
}
function y(A) { return /^word\/(document|header\d*|footer\d*|footnotes|endnotes)\.xml$/.test(A); }
var z = {
TIPOS: c, TIPOS_ORDEM: d, MAX_BYTES: e,
textoDocx: function (A, B) {
if (!A || !A.length) return Promise.resolve({ ok: false, erro: "O arquivo está vazio." });
return o(A, B).then(function (C) {
if (!C.arquivos["word/document.xml"]) return { ok: false, erro: "O arquivo não é um documento do Word (.docx): falta o texto principal." };
var D = k(C.arquivos["word/document.xml"]);
var E = D.split(/<\/w:p>/), F = [];
E.forEach(function (G) {
var H = "", I = /<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>|<w:tab\/>|<w:br\/>/g, J;
while ((J = I.exec(G)) !== null) H += J[1] !== undefined ? J[1] : " ";
H = H.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
F.push(H);
});
return { ok: true, texto: F.join("\n") };
}, function (C) { return { ok: false, erro: C && C.message ? C.message : String(C) }; });
},
memorialParaEscopo: function (A, B, C, D) {
var E = ((/\.([A-Za-z0-9]+)$/.exec(String(A || "")) || [])[1] || "").toLowerCase();
if (E === "docx") {
return z.textoDocx(B, C).then(function (F) {
if (!F.ok) return F;
var G = String(F.texto || "").replace(/\n{3,}/g, "\n\n").trim();
return G ? { ok: true, texto: G } : { ok: false, erro: "O documento não tem texto legível." };
});
}
if (E === "pdf") {
if (typeof D !== "function") return Promise.resolve({ ok: false, erro: "Leitor de PDF indisponível." });
return new Promise(function (F) {
try {
D(function (G) {
var H = String(G || "").trim();
F(H ? { ok: true, texto: H } : { ok: false, erro: "Não consegui extrair texto deste PDF — se for imagem escaneada, não há texto para ler." });
});
} catch (G) { F({ ok: false, erro: "Falha ao ler o PDF: " + ((G && G.message) || G) }); }
});
}
return Promise.resolve({ ok: false, erro: "Anexe um memorial em .docx ou .pdf." });
},
analisar: function (A, B, C) {
var D = g(B);
if (!A || !A.length) return Promise.resolve({ ok: false, erro: "O arquivo está vazio." });
if (A.length > e) return Promise.resolve({ ok: false, erro: "O arquivo passa de " + Math.round(e / 1048576) + " MB; um modelo de documento não precisa disso." });
return o(A, C).then(function (E) {
if (!E.arquivos["word/document.xml"]) return { ok: false, erro: "O arquivo não é um documento do Word (.docx): falta o texto principal." };
var F = [];
Object.keys(E.arquivos).forEach(function (G) {
if (!y(G)) return;
x(k(E.arquivos[G]), function (H) { if (F.indexOf(H) < 0) F.push(H); return { texto: "", vermelho: false }; });
});
return { ok: true, campos: F, conhecidos: F.filter(function (G) { return D.indexOf(G) >= 0; }), desconhecidos: F.filter(function (G) { return D.indexOf(G) < 0; }) };
}, function (E) { return { ok: false, erro: E && E.message ? E.message : String(E) }; });
},
preencher: function (A, B, C, D) {
B = B || {}; C = C || {};
if (!b || typeof b.zip !== "function") return Promise.resolve({ ok: false, erro: "O gerador de .docx não carregou." });
return o(A, D).then(function (E) {
if (!E.arquivos["word/document.xml"]) return { ok: false, erro: "O arquivo não é um documento do Word (.docx): falta o texto principal." };
var F = [], G = [], H = [], I = 0;
function J(L) {
if (!Object.prototype.hasOwnProperty.call(B, L)) {
if (G.indexOf(L) < 0) G.push(L);
I++;
return { texto: "[CAMPO DESCONHECIDO: " + L + "]", vermelho: true };
}
if (H.indexOf(L) < 0) H.push(L);
if (h(B[L])) {
var M = C[L] || L;
if (!F.some(function (N) { return N.id === L; })) F.push({ id: L, rotulo: M });
I++;
return { texto: "[PREENCHER: " + M + "]", vermelho: true };
}
return { texto: String(B[L]), vermelho: false };
}
var K = E.ordem.map(function (L) {
var M = E.arquivos[L];
if (y(L)) {
var N = x(k(M), J);
M = l(N.xml);
}
return { nome: L, dados: M };
});
return { ok: true, bytes: b.zip(K), pendentes: I, faltando: F, desconhecidos: G, usados: H };
}, function (E) { return { ok: false, erro: E && E.message ? E.message : String(E) }; });
},
exemploHtml: function (A, B, C, D) {
var E = c[A] ? c[A].nome : A, F = "";
F += "<h1>" + n(E) + " — modelo do órgão</h1>";
F += "<p><b>Como usar:</b> apague este bloco, escreva aqui o texto da procuradoria do órgão e, onde o sistema deve entrar com o dado do processo, digite o nome do campo com duas chaves de cada lado (veja a coluna «Campo» da tabela no fim deste arquivo). Esta explicação e a tabela são só orientação: apague-as antes de usar o modelo. Mantenha a formatação do órgão: o sistema só troca os campos.</p>";
F += "<p><b>" + n(D || "{{orgao}}") + "</b></p>";
F += "<p>Processo nº {{processo}} — " + n(E) + " nº {{numero_edital}}</p>";
F += "<p>Objeto: {{objeto}}</p>";
g(C).forEach(function (G) { F += "<h2>" + n(G) + "</h2><p>[texto da procuradoria para esta seção]</p>"; });
F += "<h2>Campos disponíveis</h2><table><thead><tr><th>Campo</th><th>O que entra</th><th>Exemplo</th></tr></thead><tbody>" +
g(B).map(function (G) { return "<tr><td>{{" + n(G.id) + "}}</td><td>" + n(G.rotulo) + "</td><td>" + n(G.exemplo || "") + "</td></tr>"; }).join("") + "</tbody></table>";
return F;
},
_lerZip: o, _processarXml: x
};
a.CplproTpl = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
