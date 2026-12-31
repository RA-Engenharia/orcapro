/*RA:5d9ab4f50790cdf0e3a250f82946b6f8:d33416623351f1085deb53f317b7d758*/
(function (a) {
"use strict";
var b = 60000;
var c = "orcapro:teste1h:v1";
var d = 15000;
var e = 5000;
var f = 60000;
var g = 5 * b;
var h = { ligado: false, minutos: 60, ociosoSegundos: 120, avisosMinutos: [10, 1], substituiTeste7Dias: true,
aposTeste7Dias: true, offlineHoras: 72, pendenteMax: 5, planos: { orcamento: "anual", gestao: "plus_anual", bim: "bim_anual" } };
var i = ["civil", "estrutura", "hidraulica", "eletrica", "metalica", "marcenaria"];
var j = { civil: "Arquitetura & Civil", estrutura: "Estrutura", hidraulica: "Hidráulica & Sanitária", eletrica: "Elétrica & Dados", metalica: "Metálica & Mecânica", marcenaria: "Carpintaria & Marcenaria" };
var k = [
{ id: "orcamento", nome: "Orçamentos", area: "orcamento", tipo: "plano",
oque: "Orçamento com SINAPI, composições, BDI, cronograma e a proposta comercial." },
{ id: "gestao", nome: "Gestão de Obras", area: "gestao", tipo: "plano",
oque: "Obras, contratos, medições, financeiro, compras, estoque, diário (RDO), equipe, ponto e frota." },
{ id: "bim", nome: "BIM", area: "bim", tipo: "plano",
oque: "Abrir e compatibilizar IFC, conferir interferências e gerar o orçamento do modelo." }
];
i.forEach(function (v) {
k.push({ id: "modela:" + v, nome: "NativBIM · " + j[v], area: "bim", tipo: "disciplina", disciplina: v,
oque: "A modelagem da disciplina " + j[v] + " no BIM: as ferramentas da fita, as pranchas e os documentos dela." });
});
k.push({ id: "blocok", nome: "Blocok — paredes prontas", area: "bim", tipo: "extra", extra: "blocok",
oque: "Paginação das placas, executivo, memorial, orçamento e pranchas do sistema Blocok." });
k.push({ id: "marmoraria", nome: "Marmoraria", area: "bim", tipo: "extra", extra: "marmoraria",
oque: "Bancadas de pedra, executivo, plano de chapa, tabela de preços, orçamento e proposta do marmorista." });
k.push({ id: "pranchaviva", nome: "Prancha Viva", area: "bim", tipo: "extra", extra: "pranchaviva", soVisualiza: true,
oque: "A prancha do projeto que abre o 3D no ponto tocado: corte na cota, disciplinas, medir, a peça com o item do orçamento e a etapa, e o pacote para o celular." });
var l = {};
k.forEach(function (v) { l[v.id] = v; });
var m = k.map(function (v) { return v.id; });
var n = /\.(pdf|dxf|ifc|svg|html?|dwg|xlsx|docx|pptx|png|jpe?g|csv)$/i;
var o = "VERSAO DE TESTE - ";
var p = "Versão de teste";
function q(v) { v = Number(v); return isFinite(v) ? v : 0; }
function r(v) { return (v && typeof v === "object") ? v : {}; }
function s(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
function t(v) { try { return JSON.parse(JSON.stringify(v || {})); } catch (w) { return {}; } }
var u = {
MIN: b, KEY: c, PADRAO: h, MODULOS: k, IDS: m, DISC: i, MAX_DELTA: d,
PREFIXO: o, TEXTO_MARCA: p, ENTREGAVEL: n,
modulo: function (v) { return l[String(v || "")] || null; },
nome: function (v) { var w = l[v]; return w ? w.nome : String(v || ""); },
idDisciplina: function (v) { return v === "marmoraria" || v === "blocok" ? v : (i.indexOf(v) >= 0 ? "modela:" + v : ""); },
cfgDe: function (v) {
v = r(v);
var w = t(h);
w.ligado = v.ligado === true;
var x = q(v.minutos); if (x >= 1 && x <= 24 * 60) w.minutos = x;
var y = q(v.ociosoSegundos); if (y >= 30 && y <= 3600) w.ociosoSegundos = y;
if (s(v.avisosMinutos).length) w.avisosMinutos = s(v.avisosMinutos).map(q).filter(function (C) { return C > 0 && C < w.minutos; });
if (v.substituiTeste7Dias === false) w.substituiTeste7Dias = false;
if (v.aposTeste7Dias === false) w.aposTeste7Dias = false;
var z = q(v.offlineHoras); if (z >= 1 && z <= 24 * 30) w.offlineHoras = z;
var A = q(v.pendenteMax); if (A >= 2 && A <= 240) w.pendenteMax = A;
var B = r(v.planos);
Object.keys(B).forEach(function (C) { if (/^[a-z0-9_]{2,60}$/.test(String(B[C]))) w.planos[C] = String(B[C]); });
return w;
},
calcular: function (v) {
v = r(v);
var w = q(v.agora) || Date.now(), x = this.cfgDe(v.cfg), y = q(v.cfgEm);
var z = x.minutos * b, A = { regime: false, pausado: false, motivo: "", cfg: x, mods: {} };
var B = r(v.direitos), C = r(v.uso), D = r(v.srv), E = r(v.foraDoTeste), F = r(v.pendentes);
function G(I) { m.forEach(function (J) { A.mods[J] = { estado: I, usadoMs: 0, restanteMs: z, limiteMs: z }; }); }
if (!x.ligado || !y) { A.motivo = "desligado"; G("fora"); return A; }
if (v.demo) { A.motivo = "demo"; G("fora"); return A; }
if (!v.licencaPaga) { A.motivo = "licenca"; G("fora"); return A; }
A.regime = true;
A.pausado = y > w + b || w > y + x.offlineHoras * 3600000;
var H = q(v.pendMaisAntigo);
if (H > 0 && H * b < w - x.offlineHoras * 3600000) A.pausado = true;
m.forEach(function (I) {
var J = Math.max(q(C[I]), q(D[I]) * b), K = Math.max(0, z - J), L;
if (B[I]) L = "comprado";
else if (E[I]) L = "fora";
else if (v.soComprados) L = "oculto";
else if (A.pausado) L = "pausado";
else if (K > 0 && q(F[I]) >= x.pendenteMax) L = "pausado";
else L = K > 0 ? "teste" : "vencido";
A.mods[I] = { estado: L, usadoMs: J, restanteMs: K, limiteMs: z };
});
return A;
},
acumular: function (v, w) {
v = v || {}; w = r(w);
var x = q(w.agora) || Date.now(), y = w.calc || { mods: {}, cfg: h }, z = y.cfg || h;
var A = Object.prototype.hasOwnProperty.call(w, "antTab");
var B = A ? q(w.antTab) : q(v.ultTick), C = q(v.ultConta), D = [];
v.uso = r(v.uso); v.srv = r(v.srv); v.pend = r(v.pend); v.mins = r(v.mins);
v.inicio = r(v.inicio); v.fim = r(v.fim); v.avisos = r(v.avisos);
v.ultTick = x;
if (!y.regime || y.pausado) return { st: v, eventos: D };
var E = Math.max(B, C > 0 && C <= x ? C : 0);
var F = E > 0 && x > E ? Math.min(x - E, d) : 0;
var G = false;
var H = !!w.visivel && (x - q(w.ultimaInteracao)) <= z.ociosoSegundos * 1000;
var I = {}, J = z.minutos * b;
s(w.ativos).forEach(function (K) {
if (I[K]) return; I[K] = 1;
var L = y.mods && y.mods[K];
if (!L || L.estado !== "teste" || !H || !F) return;
var M = Math.max(q(v.uso[K]), q(v.srv[K]) * b), N = Math.min(J, M + F);
v.uso[K] = N; G = true;
if (!v.inicio[K]) { v.inicio[K] = x; D.push({ tipo: "inicio", modulo: K }); }
var O = Math.floor(N / b), P = Math.max(q(v.mins[K]), q(v.srv[K]));
if (O > P) {
var Q = s(v.pend[K]).slice(), R = Math.floor(x / b);
for (var S = O - P - 1; S >= 0; S--) { var T = R - S; if (Q.indexOf(T) < 0) Q.push(T); }
v.pend[K] = Q; v.mins[K] = O;
}
var U = J - N, V = v.avisos[K] = r(v.avisos[K]);
var W = s(z.avisosMinutos).filter(function (X) { return U > 0 && U <= X * b && !V[X]; });
if (W.length) {
W.forEach(function (X) { V[X] = 1; });
D.push({ tipo: "aviso", modulo: K, min: Math.min.apply(null, W) });
}
if (U <= 0 && !v.fim[K]) { v.fim[K] = x; D.push({ tipo: "fim", modulo: K }); }
});
if (G) v.ultConta = x;
return { st: v, eventos: D };
},
aplicarServidor: function (v, w, x) {
v = v || {}; v.srv = r(v.srv); v.mins = r(v.mins); v.uso = r(v.uso); v.pend = r(v.pend);
var y = r(w && w.zerados);
v.zeradoVisto = r(v.zeradoVisto);
Object.keys(y).forEach(function (B) {
if (!l[B] || !(q(y[B]) > q(v.zeradoVisto[B]))) return;
v.zeradoVisto[B] = q(y[B]);
delete v.uso[B]; delete v.srv[B]; delete v.mins[B]; delete v.pend[B];
if (v.inicio) delete v.inicio[B]; if (v.fim) delete v.fim[B]; if (v.avisos) delete v.avisos[B];
});
var z = r(w && w.uso);
Object.keys(z).forEach(function (B) {
if (!l[B]) return;
var C = Math.max(0, Math.floor(q(z[B])));
if (C > q(v.srv[B])) v.srv[B] = C;
if (q(v.srv[B]) > q(v.mins[B])) v.mins[B] = q(v.srv[B]);
if (q(v.srv[B]) * b > q(v.uso[B])) v.uso[B] = q(v.srv[B]) * b;
});
var A = r(x);
Object.keys(A).forEach(function (B) {
v.pend[B] = s(v.pend[B]).filter(function (C) { return s(A[B]).indexOf(C) < 0; });
if (!v.pend[B].length) delete v.pend[B];
});
return v;
},
marcarConteudo: function (v, w, x) {
v = String(v || "arquivo");
if (v.indexOf(o) === 0) return { nome: v, dados: w, ja: true };
var y = o + v, z = (v.match(/\.([a-z0-9]+)$/i) || [])[1] || "";
z = z.toLowerCase();
if (z === "pdf" && typeof w !== "string") { var A = this.marcarPdf(w); return { nome: y, dados: A || w, soNome: !A }; }
if (typeof w !== "string") return { nome: y, dados: w };
if (w.indexOf('data-teste-marca="1"') >= 0) return { nome: y, dados: w };
var B = w, C = "VERSAO DE TESTE - OrcaPRO (teste de 1 hora do modulo; compre para tirar a marca)";
if (z === "dxf") {
var D = B.indexOf("\r\n") >= 0 ? "\r\n" : "\n";
var E = B.split(/\r?\n/), F = 0, G = 0, H = 0, I = 1;
for (var J = 0; J < E.length - 6; J++) {
if (/^\s*\$EXTMIN\s*$/.test(E[J])) { F = q(E[J + 2]); G = q(E[J + 4]); }
if (/^\s*\$EXTMAX\s*$/.test(E[J])) { H = q(E[J + 2]); }
}
if (H > F) I = Math.max((H - F) * 0.04, 0.01);
var K = ["0", "TEXT", "8", "VERSAO_DE_TESTE", "62", "1", "10", String(F), "20", String(G), "30", "0", "40", String(Math.round(I * 1000) / 1000), "1", "VERSAO DE TESTE - OrcaPRO"].join(D) + D;
var L = -1;
for (var M = 0; M < E.length - 1; M++) { if (/^\s*2\s*$/.test(E[M]) && /^\s*ENTITIES\s*$/.test(E[M + 1])) { L = M + 1; break; } }
if (L >= 0) { E.splice(L + 1, 0, K.replace(new RegExp(D + "$"), "")); B = E.join(D); }
B = "999" + D + C + D + B;
return { nome: y, dados: B };
}
if (z === "ifc" || /^ISO-10303-21;/.test(B)) {
B = B.replace(/HEADER;/, "HEADER;\n/* " + C + " */");
B = B.replace(/FILE_DESCRIPTION\s*\(\s*\(/, "FILE_DESCRIPTION(('VERSAO DE TESTE - OrcaPRO',");
return { nome: y, dados: B };
}
if (z === "svg") {
var N = '<text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial,sans-serif" font-size="64" font-weight="700" fill="#c0392b" fill-opacity="0.22" transform="rotate(-30)" transform-origin="center" data-teste-marca="1">VERSÃO DE TESTE</text>';
B = B.lastIndexOf("</svg>") >= 0 ? B.slice(0, B.lastIndexOf("</svg>")) + N + "</svg>" : B;
return { nome: y, dados: B };
}
if (z === "html" || z === "htm") {
var O = '<div data-teste-marca="1" style="position:fixed;top:0;left:0;right:0;z-index:99999;background:#c0392b;color:#fff;font:700 12px Arial,sans-serif;text-align:center;padding:3px">VERSÃO DE TESTE — OrçaPRO</div>';
B = /<body[^>]*>/i.test(B) ? B.replace(/<body[^>]*>/i, function (P) { return P + O; }) : O + B;
return { nome: y, dados: B };
}
if (z === "csv") return { nome: y, dados: C + "\n" + B };
return { nome: y, dados: B };
},
marcarPdf: function (v) {
var w = null;
try {
if (typeof ArrayBuffer !== "undefined" && v instanceof ArrayBuffer) w = new Uint8Array(v);
else if (v && v.BYTES_PER_ELEMENT === 1 && typeof v.subarray === "function") w = v;
} catch (W) { w = null; }
if (!w || w.length < 40) return null;
try {
var x = "";
for (var y = 0; y < w.length; y += 8192) x += String.fromCharCode.apply(null, w.subarray(y, Math.min(w.length, y + 8192)));
if (!/^%PDF-1\.\d/.test(x)) return null;
var z = /startxref\s+(\d+)\s+%%EOF\s*$/.exec(x), A = x.lastIndexOf("trailer");
if (!z || A < 0) return null;
var B = x.slice(A, z.index), C = /\/Size\s+(\d+)/.exec(B), D = /\/Root\s+(\d+\s+\d+\s+R)/.exec(B), E = /\/Info\s+(\d+\s+\d+\s+R)/.exec(B);
if (!C || !D) return null;
var F = {}, G = /(\d+)\s+0\s+obj\b([\s\S]*?)endobj/g, H;
while ((H = G.exec(x))) F[H[1]] = H[2];
var I = Object.keys(F).filter(function (W) { var X = F[W]; return /\/Type\s*\/Page(?![A-Za-z])/.test(X) && X.indexOf("stream") < 0; });
if (!I.length) return null;
var J = Math.floor(q(C[1])), K = J++, L = J++, M = J++, N = [], O = false;
N.push([K, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"]);
N.push([L, "<< /Type /ExtGState /ca 0.16 /CA 0.16 >>"]);
N.push([M, "<< /Length 1 >>\nstream\nq\nendstream"]);
var P = function (W) { return String(Math.round(W * 100) / 100); };
I.forEach(function (W) {
if (O) return;
var X = F[W].replace(/^\s+|\s+$/g, "");
var Y = /\/MediaBox\s*\[\s*([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s*\]/.exec(X);
var Z = Y ? q(Y[1]) : 0, _ = Y ? q(Y[2]) : 0, $ = Y ? q(Y[3]) : 595, aa = Y ? q(Y[4]) : 842, ba = $ - Z, ca = aa - _;
if (!(ba > 0 && ca > 0) || /\/Font\s+\d+\s+\d+\s+R/.test(X) || /\/ExtGState\s+\d+\s+\d+\s+R/.test(X)) { O = true; return; }
var da = X.search(/\/Resources\s*<</); if (da < 0) { O = true; return; }
var ea = Math.atan2(ca, ba), fa = Math.cos(ea), ga = Math.sin(ea), ha = Math.sqrt(ba * ba + ca * ca) * 0.62 / 9.391, ia = ha * 9.391;
var ja = Z + ba / 2 - (ia / 2) * fa + (ha * 0.35) * ga, ka = _ + ca / 2 - (ia / 2) * ga - (ha * 0.35) * fa, la = Math.max(5, Math.min(9, ba / 70));
var ma = "Q\nq /GSvt gs 0.75 0.11 0.11 rg BT /FVt " + P(ha) + " Tf " + P(fa) + " " + P(ga) + " " + P(-ga) + " " + P(fa) + " " + P(ja) + " " + P(ka) + " Tm (VERS\xc3O DE TESTE) Tj ET Q\n" +
"q 0.75 0.11 0.11 rg BT /FVt " + P(la) + " Tf 1 0 0 1 " + P(Z + 8) + " " + P(aa - la - 4) + " Tm (VERS\xc3O DE TESTE - Or\xe7aPRO - teste de 1 hora do m\xf3dulo; compre para tirar a marca) Tj ET Q";
var na = J++;
N.push([na, "<< /Length " + ma.length + " >>\nstream\n" + ma + "\nendstream"]);
var oa = /\/Contents\s+(\d+\s+\d+\s+R)/.exec(X), pa = /\/Contents\s*\[([^\]]*)\]/.exec(X);
if (oa) X = X.replace(oa[0], "/Contents [" + M + " 0 R " + oa[1] + " " + na + " 0 R]");
else if (pa) X = X.replace(pa[0], "/Contents [" + M + " 0 R " + pa[1] + " " + na + " 0 R]");
else { O = true; return; }
da = X.search(/\/Resources\s*<</);
var qa = X.indexOf("<<", da) + 2, ra = X.slice(qa);
ra = /\/Font\s*<</.test(ra) ? ra.replace(/\/Font\s*<</, "/Font << /FVt " + K + " 0 R") : " /Font << /FVt " + K + " 0 R >>" + ra;
ra = /\/ExtGState\s*<</.test(ra) ? ra.replace(/\/ExtGState\s*<</, "/ExtGState << /GSvt " + L + " 0 R") : " /ExtGState << /GSvt " + L + " 0 R >>" + ra;
N.push([Math.floor(q(W)), X.slice(0, qa) + ra]);
});
if (O) return null;
var Q = w.length, R = x.charAt(x.length - 1) === "\n" ? "" : "\n", S = [];
N.forEach(function (W) { S.push([W[0], Q + R.length]); R += W[0] + " 0 obj\n" + W[1] + "\nendobj\n"; });
var T = Q + R.length;
R += "xref\n";
S.sort(function (W, X) { return W[0] - X[0]; }).forEach(function (W) { R += W[0] + " 1\n" + ("0000000000" + W[1]).slice(-10) + " 00000 n \n"; });
R += "trailer\n<< /Size " + J + " /Root " + D[1] + (E ? " /Info " + E[1] : "") + " /Prev " + z[1] + " >>\nstartxref\n" + T + "\n%%EOF\n";
var U = new Uint8Array(Q + R.length); U.set(w, 0);
for (var V = 0; V < R.length; V++) U[Q + V] = R.charCodeAt(V) & 255;
return U;
} catch (W) { return null; }
},
marcarZip: function (v, w) {
var x = String(v).indexOf(o) === 0 ? String(v) : o + v, y = a.BimBcf, z = this, A = null;
try { A = (w && w.BYTES_PER_ELEMENT === 1) ? w : ((typeof ArrayBuffer !== "undefined" && w instanceof ArrayBuffer) ? new Uint8Array(w) : null); } catch (U) { A = null; }
if (!A || !y || !y.zipEscrever || typeof TextDecoder === "undefined") return { nome: x, dados: w };
try {
var B = function (U) { return A[U] | (A[U + 1] << 8); }, C = function (U) { return (A[U] | (A[U + 1] << 8) | (A[U + 2] << 16)) + A[U + 3] * 16777216; };
var D = -1; for (var E = A.length - 22; E >= 0 && E > A.length - 66000; E--) if (C(E) === 0x06054b50) { D = E; break; }
if (D < 0) return { nome: x, dados: w };
var F = B(D + 10), G = C(D + 16), H = {}, I = new TextDecoder("utf-8");
for (var J = 0; J < F; J++) {
if (C(G) !== 0x02014b50) return { nome: x, dados: w };
var K = B(G + 10), L = C(G + 20), M = B(G + 28), N = B(G + 30), O = B(G + 32), P = C(G + 42);
var Q = I.decode(A.subarray(G + 46, G + 46 + M));
G += 46 + M + N + O;
if (K !== 0 || C(P) !== 0x04034b50) return { nome: x, dados: w };
var R = P + 30 + B(P + 26) + B(P + 28), S = A.subarray(R, R + L), T = ((Q.match(/\.([a-z0-9]+)$/i) || [])[1] || "").toLowerCase();
if (/^(dxf|svg|html?|csv|ifc)$/.test(T)) H[Q] = z.marcarConteudo(Q, I.decode(S)).dados;
else if (T === "pdf") H[Q] = z.marcarPdf(S.slice(0)) || S.slice(0);
else H[Q] = S.slice(0);
}
return { nome: x, dados: y.zipEscrever(H) };
} catch (U) { return { nome: x, dados: w }; }
},
marcarHtml: function (v, w) {
var x = this.marcarArquivo("documento.html", String(v == null ? "" : v), "text/html", w || "");
return x ? x.dados : null;
},
_ultimaInteracao: 0,
_ler: function () { try { return JSON.parse(a.localStorage.getItem(c) || "null") || {}; } catch (v) { return {}; } },
_gravar: function (v) { this._memo = null; try { a.localStorage.setItem(c, JSON.stringify(v)); } catch (w) {} },
_lic: function () { return a.Licenca || null; },
_chaveRef: function () { var v = this._lic(); try { var w = (v && v.chave && v.chave()) || ""; return w ? w.slice(-16) : ""; } catch (x) { return ""; } },
_estado: function () {
var v = this._ler(), w = this._chaveRef();
if (String(v.chaveRef || "") !== w) v = { chaveRef: w };
return v;
},
_demo: function () {
try { if (/[?&]demo=1\b/.test((a.location && a.location.search) || "")) return true; } catch (v) {}
try { return !!(a.App && a.App._demo); } catch (v) { return false; }
},
licencaPaga: function () {
var v = this._lic(); if (!v || !v.status) return false;
try { var w = v.status() || {}; return !!(w.ativo && !w.trial && !w.suspensa && !w.expirada && v.chave && v.chave()); } catch (x) { return false; }
},
_direitos: function () {
var v = {}, w = a.Gestao, x = a.Modela, y = this._lic(), z = false, A = false, B = null;
try { z = !!(y && y.soModela && y.soModela()); } catch (E) {}
try { A = !!(w && (w.podeGestaoComprada ? w.podeGestaoComprada() : (w.podeGestao && w.podeGestao()))); } catch (E) {}
try { B = x && x.statusBase ? x.statusBase() : null; } catch (E) { B = null; }
v.orcamento = !z;
v.gestao = A;
var C = !!(B && B.liberado);
i.forEach(function (E) { v["modela:" + E] = !!(B && B.liberado && s(B.disciplinas).indexOf(E) >= 0); });
var D = function (E) { try { return a.localStorage.getItem(E) === "1"; } catch (F) { return false; } };
v.blocok = D("orcapro:blocok:owner") || !!(B && B.extras && B.extras.blocok) || this._blocokEmail();
v.marmoraria = D("orcapro:marmoraria:owner") || !!(B && B.extras && B.extras.marmoraria);
v.pranchaviva = D("orcapro:pranchaviva:owner") || !!(B && B.extras && B.extras.pranchaviva);
v.bim = z || A || C || v.blocok || v.marmoraria || v.pranchaviva;
return v;
},
_blocokEmail: function () {
try {
if (typeof a.blocokEmailLiberado !== "function") return false;
var v = [];
try { var w = a.Auth; if (w && w.usuario && w.usuario() && w.usuario().email) v.push(w.usuario().email); } catch (y) {}
try { var x = a.Nuvem; if (x && x.auth && x.auth.currentUser && x.auth.currentUser.email) v.push(x.auth.currentUser.email); } catch (y) {}
return v.some(function (y) { return a.blocokEmailLiberado(y); });
} catch (y) { return false; }
},
_foraDoTeste: function (v) {
var w = {}, x = a.Modela, y = false;
try { var z = x && x.statusBase ? x.statusBase() : null; y = !!(z && z.teste && z.teste.encerrado); } catch (A) {}
if (!v.substituiTeste7Dias || (!v.aposTeste7Dias && y)) {
i.forEach(function (A) { w["modela:" + A] = true; }); w.blocok = true; w.marmoraria = true; w.pranchaviva = true;
}
return w;
},
regimeInfo: function () {
var v = this._estado(), w = this.cfgDe(v.cfg), x = Date.now();
var y = !!(w.ligado && v.cfgEm && !this._demo() && this.licencaPaga());
var z = y && (q(v.cfgEm) > x + b || x > q(v.cfgEm) + w.offlineHoras * 3600000);
return { regime: y, pausado: z, substitui: w.substituiTeste7Dias, aposTeste7: w.aposTeste7Dias, cfg: w };
},
_pendentes: function (v) { var w = {}, x = r(v && v.pend); Object.keys(x).forEach(function (y) { w[y] = s(x[y]).length; }); return w; },
_pendMaisAntigo: function (v) {
var w = 0, x = r(v && v.pend);
Object.keys(x).forEach(function (y) { s(x[y]).forEach(function (z) { z = q(z); if (z > 0 && (!w || z < w)) w = z; }); });
return w;
},
soComprados: function () {
var v = this._pref(); return !!(v && v.ler && v.ler());
},
_pref: function () { return a.TesteModuloPref || null; },
_memo: null,
status: function () {
var v = Date.now(), w = this._memo;
if (w && v - w.t < 1000 && v >= w.t) return w.s;
if (this._dentro) return this.calcular({ agora: v, cfg: null, cfgEm: 0 });
var x = this._estado(), y = this.cfgDe(x.cfg), z = this.regimeInfo(), A;
this._dentro = true;
try {
if (!z.regime) A = this.calcular({ agora: v, cfg: x.cfg, cfgEm: x.cfgEm, demo: this._demo(), licencaPaga: this.licencaPaga() });
else A = this.calcular({ agora: v, cfg: x.cfg, cfgEm: x.cfgEm, demo: false, licencaPaga: true, uso: x.uso, srv: x.srv, pendMaisAntigo: this._pendMaisAntigo(x), pendentes: this._pendentes(x),
direitos: this._direitos(), soComprados: this.soComprados(), foraDoTeste: this._foraDoTeste(y) });
} finally { this._dentro = false; }
this._memo = { t: v, s: A };
return A;
},
estado: function (v) { var w = this.status().mods[v]; return w ? w.estado : "fora"; },
info: function (v) { return this.status().mods[v] || null; },
liberado: function (v) { var w = this.estado(v); return w === "comprado" || w === "teste"; },
visivel: function (v) { var w = this.estado(v); return w === "comprado" || w === "teste" || w === "vencido" || w === "pausado"; },
emTeste: function (v) { return this.estado(v) === "teste"; },
bloqueado: function (v) { var w = this.estado(v); return w === "vencido" || w === "pausado"; },
estadosModela: function () {
var v = this.status(), w = {};
i.forEach(function (x) { w[x] = (v.mods["modela:" + x] || {}).estado || "fora"; });
w.blocok = (v.mods.blocok || {}).estado || "fora";
w.marmoraria = (v.mods.marmoraria || {}).estado || "fora";
w.pranchaviva = (v.mods.pranchaviva || {}).estado || "fora";
return w;
},
moduloDaView: function (v) {
v = String(v || "");
if (!v) return "";
if (v === "orcamentos") return "orcamento";
if (v === "bim") return "bim";
if (v === "ajuda") return "";
return "gestao";
},
_view: function () {
var v = a.App; if (!v || v.tela === "login") return "";
try { return v.view || (v.viewPadrao ? v.viewPadrao() : "orcamentos"); } catch (w) { return v.view || ""; }
},
moduloDaTela: function () { return this.moduloDaView(this._view()); },
_tocados: {},
tocar: function (v) { if (l[v]) this._tocados[v] = Date.now(); },
ativos: function () {
var v = this.moduloDaTela(), w = [];
if (!v) return w;
if (v !== "bim") { w.push(v); return w; }
var x = this.status(), y = x.cfg, z = Date.now(), A = this, B = false;
try {
var C = a.BimDisciplinas, D = C && C.atual ? C.atual() : "";
var E = this.idDisciplina(D);
if (E) w.push(E);
} catch (F) {}
Object.keys(this._tocados).forEach(function (F) { if (z - A._tocados[F] <= y.ociosoSegundos * 1000 && w.indexOf(F) < 0) w.push(F); });
w.forEach(function (F) { if (F !== "bim" && x.mods[F] && x.mods[F].estado === "teste") B = true; });
if (!B) w.unshift("bim");
return w;
},
marcaAtiva: function (v) {
var w = this.status(); if (!w.regime) return false;
v = v || ((this.modulo(this.moduloDaTela()) || {}).area || "");
if (!v) return false;
var x = w.mods[v];
if (x && x.estado === "comprado") {
var y = []; try { y = this.ativos(); } catch (z) { y = []; }
return k.some(function (z) {
var A = w.mods[z.id];
return z.area === v && z.id !== v && !z.soVisualiza && A && A.estado === "teste" && A.usadoMs > 0 && y.indexOf(z.id) >= 0;
});
}
return k.some(function (z) {
var A = w.mods[z.id];
return z.area === v && !z.soVisualiza && A && (A.estado === "teste" || A.estado === "vencido") && A.usadoMs > 0;
});
},
bloqueiaTela: function () {
var v = this.moduloDaTela(); if (!v || !this.bloqueado(v)) return "";
if (v === "bim") {
var w = this.status(), x = k.some(function (y) { return y.area === "bim" && y.id !== "bim" && w.mods[y.id] && (w.mods[y.id].estado === "teste" || w.mods[y.id].estado === "comprado"); });
if (x) return "";
}
return v;
},
_oferta: function (v, w) {
try { if (a.TesteModuloUI && TesteModuloUI.oferta) { TesteModuloUI.oferta(v, w); return true; } } catch (x) {}
try { if (a.UI && UI.toast) UI.toast(w || ("O teste de " + this.nome(v) + " terminou."), "erro"); } catch (x) {}
return false;
},
_abaDe: function (v) {
var w = a.BimRibbon; if (!w || !w.ABAS) return "";
for (var x = 0; x < w.ABAS.length; x++) {
var y = s(w.ABAS[x].paineis);
for (var z = 0; z < y.length; z++) {
var A = s(y[z].comandos);
for (var B = 0; B < A.length; B++) {
if (A[B].id === v) return w.ABAS[x].id;
var C = s(A[B].itens);
for (var D = 0; D < C.length; D++) if (C[D].id === v) return w.ABAS[x].id;
}
}
}
return "";
},
EDITA_MODELO: (function () {
var v = {};
["mover-preciso", "copiar", "espelhar", "girar", "matriz", "alinhar", "deslocamento", "aparar-canto", "aparar-varios", "dividir-elemento",
"fixar", "desafixar", "criar-similar", "escala", "elevar", "demolir", "criar-grupo", "colar-niveis", "editar-grupo", "desagrupar",
"extrusao", "revolucao", "varredura", "unir", "subtrair", "empurrar", "editar-tipo", "combinar", "componente", "eixo"].forEach(function (w) { v[w] = 1; });
return v;
})(),
CMD_MODULO: { "blocok-exec": "blocok", "blocok-pecas": "blocok", "blocok-docs": "blocok", "prancha-viva": "pranchaviva" },
modulosDoComando: function (v) {
if (this.CMD_MODULO[v]) return { aba: this._abaDe(v), mods: [this.CMD_MODULO[v]] };
var w = a.BimDisciplinas, x = this._abaDe(v), y = null, z = this;
try { y = w && w.disciplinasDe ? w.disciplinasDe(v, x) : null; } catch (B) { y = null; }
var A = (y && y !== "comum" && s(y).length) ? s(y).map(function (B) { return z.idDisciplina(B); }).filter(Boolean) : [];
return { aba: x, mods: A };
},
guardaComando: function (v, w) {
w = w || {};
var x = this.status(); if (!x.regime) return { ok: true };
var y = this.modulosDoComando(v), z = this;
var A = function (J) { return (x.mods[J] || {}).estado || "fora"; };
var B = function (J) { var K = A(J); return K === "comprado" || K === "teste" || K === "fora"; };
function C(J) {
var K = A(J) === "pausado" ? "O teste de " + z.nome(J) + " está pausado: conecte à internet para continuar."
: (A(J) === "oculto" ? z.nome(J) + " não faz parte das suas compras (você escolheu mostrar só o que comprou)."
: "O teste de 1 hora de " + z.nome(J) + " terminou. O que você fez continua salvo; para editar e exportar, compre o módulo.");
if (w.mostrar !== false) z._oferta(J, K);
return { ok: false, modulo: J, motivo: K };
}
if (y.mods.length) {
if (y.mods.some(function (J) { return A(J) === "comprado" || A(J) === "fora"; })) return { ok: true };
var D = y.mods.filter(function (J) { return A(J) === "teste"; });
if (D.length) {
var E = ""; try { E = this.idDisciplina(a.BimDisciplinas.atual()); } catch (J) {}
this.tocar(D.indexOf(E) >= 0 ? E : D[0]);
return { ok: true };
}
return C(y.mods[0]);
}
var F = k.some(function (J) { return J.area === "bim" && !J.soVisualiza && B(J.id) && A(J.id) !== "fora"; }) || A("bim") === "fora";
if (F && this.EDITA_MODELO[v]) {
var G = k.some(function (J) { return J.area === "bim" && J.id !== "bim" && !J.soVisualiza && (A(J.id) === "comprado" || A(J.id) === "teste" || A(J.id) === "fora"); });
if (!G) {
var H = k.filter(function (J) { return J.area === "bim" && J.id !== "bim" && !J.soVisualiza && (A(J.id) === "vencido" || A(J.id) === "pausado"); })[0];
if (H) return C(H.id);
}
}
if (F || y.aba === "vista") return { ok: true };
var I = ["bim"].concat(k.filter(function (J) { return J.area === "bim"; }).map(function (J) { return J.id; }))
.filter(function (J) { return A(J) === "vencido" || A(J) === "pausado"; })[0] || "bim";
return C(I);
},
OPS_CLASSICAS: { criar: 1, apagar: 1, mover: 1, renomear: 1, orcar: 1 },
travaEdicao: function () {
var v = this.status(); if (!v.regime || this.moduloDaTela() !== "bim") return null;
var w = function (A) { return (v.mods[A] || {}).estado || "fora"; };
var x = this.bloqueiaTela();
if (x) return { modulo: x, classicas: false };
var y = k.some(function (A) { var B = w(A.id); return A.area === "bim" && A.id !== "bim" && !A.soVisualiza && (B === "comprado" || B === "teste" || B === "fora"); });
if (y) return null;
var z = k.filter(function (A) { var B = w(A.id); return A.area === "bim" && A.id !== "bim" && !A.soVisualiza && (B === "vencido" || B === "pausado"); })[0];
return z ? { modulo: z.id, classicas: true } : null;
},
guardaEdicao: function (v, w) {
w = w || {};
var x = this.travaEdicao(); if (!x) return { ok: true };
v = s(v); if (!v.length) return { ok: true };
var y = this;
if (x.classicas && v.every(function (B) { return !!(B && y.OPS_CLASSICAS[B.op]); })) return { ok: true };
var z = this.estado(x.modulo);
var A = z === "pausado" ? "O teste de " + this.nome(x.modulo) + " está pausado: conecte à internet para continuar. A edição foi desfeita; nada foi gravado."
: "O teste de 1 hora de " + this.nome(x.modulo) + " terminou: a edição foi desfeita e nada foi gravado. O que você já fez continua salvo; para editar, compre o módulo.";
if (w.mostrar !== false) this._oferta(x.modulo, A);
return { ok: false, modulo: x.modulo, motivo: A };
},
guardaGravacao: function () { var v = this.status(); if (!v.regime) return ""; return this.bloqueiaTela(); },
marcarArquivo: function (v, w, x, y) {
v = String(v || "");
var z = this.status();
var A = !!y && /\.zip$/i.test(v);
if (!z.regime || !(n.test(v) || A)) return { nome: v, dados: w };
if (y) {
var B = this.estado(y);
if (B === "vencido" || B === "pausado") { this._oferta(y, B === "pausado" ? "O teste de " + this.nome(y) + " está pausado: conecte à internet." : "O teste de 1 hora de " + this.nome(y) + " terminou: o entregável sai depois da compra. O seu trabalho continua salvo."); return null; }
if (B === "teste") { this._registrar("exportacao", y, { arquivo: v.slice(0, 80) }); return A ? this.marcarZip(v, w) : this.marcarConteudo(v, w, x); }
if (B === "comprado" || B === "fora") { this._liberado = { nome: v, t: Date.now() }; return { nome: v, dados: w }; }
}
if (!y && this._liberado && this._liberado.nome === v && Date.now() - this._liberado.t < 3000) return { nome: v, dados: w };
if (!y) { var C = this.guardaGravacao(); if (C) { this._oferta(C, "O teste de 1 hora de " + this.nome(C) + " terminou: o entregável sai depois da compra. O seu trabalho continua salvo."); return null; } }
if (this.marcaAtiva((this.modulo(y) || {}).area || "")) return this.marcarConteudo(v, w, x);
return { nome: v, dados: w };
},
_visivel: function () {
try { var v = a.document; if (v && v.visibilityState && v.visibilityState !== "visible") return false; } catch (w) {}
return true;
},
tique: function () {
var v = this.status(); if (!v.regime) return null;
var w = this._estado(), x = Date.now();
var y = this.acumular(w, { agora: x, antTab: q(this._ultTickTab), ativos: this.ativos(), visivel: this._visivel(), ultimaInteracao: this._ultimaInteracao, calc: v });
this._ultTickTab = x;
this._gravar(y.st);
var z = this;
y.eventos.forEach(function (A) { z._evento(A); });
try { if (a.TesteModuloUI && TesteModuloUI.pintar) TesteModuloUI.pintar(); } catch (A) {}
if (Object.keys(y.st.pend || {}).length && Date.now() - q(this._ultSync) >= f) this.sincronizar();
this._detectarCompra();
return y;
},
_evento: function (v) {
this._registrar(v.tipo, v.modulo, v.min ? { min: v.min } : null);
try { if (a.TesteModuloUI && TesteModuloUI.aoEvento) TesteModuloUI.aoEvento(v); } catch (w) {}
},
_registrar: function (v, w, x) {
var y = this._estado(), z = { tipo: String(v), modulo: String(w || ""), em: Date.now() };
if (x) z.extra = x;
y.log = s(y.log); y.log.push(z); if (y.log.length > 60) y.log = y.log.slice(-60);
y.filaEv = s(y.filaEv); y.filaEv.push(z); if (y.filaEv.length > 100) y.filaEv = y.filaEv.slice(-100);
this._gravar(y);
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("teste-modulo", v, { modulo: w, extra: x || null }); } catch (A) {}
return z;
},
_detectarCompra: function () {
var v = this.status(); if (!v.regime) return;
var w = this._estado(), x = false, y = this;
w.compra = r(w.compra);
m.forEach(function (z) {
var A = v.mods[z];
if (A && A.estado === "comprado" && (q(w.uso[z]) > 0 || q((w.srv || {})[z]) > 0) && !w.compra[z]) {
w.compra[z] = Date.now(); x = true;
setTimeout(function () { y._registrar("compra", z, null); }, 0);
}
});
if (x) this._gravar(w);
},
_servidor: function () { return (typeof a.CONFIG !== "undefined" && a.CONFIG && a.CONFIG.licencaServer) ? String(a.CONFIG.licencaServer).replace(/\/$/, "") : ""; },
_cab: function (v) {
var w = {}; if (v) w["Content-Type"] = "application/json";
var x = this._lic(); try { var y = x && x.chave ? x.chave() : ""; if (y) w["x-licenca"] = y; } catch (z) {}
return w;
},
_device: function () { var v = this._lic(); try { return (v && v.deviceId && v.deviceId()) || ""; } catch (w) { return ""; } },
_aplicarStatus: function (v) {
if (!v || v.ok !== true) return false;
var w = this._estado();
w.cfg = r(v.cfg); w.cfgEm = Date.now();
this.aplicarServidor(w, v, null);
this._gravar(w);
return true;
},
atualizar: function (v) {
v = v || function () {};
var w = this, x = this._servidor();
if (!x || typeof a.fetch === "undefined" || !this.licencaPaga()) { v({ ok: false, offline: true }); return; }
try {
a.fetch(x + "/api/teste-modulo/status?deviceId=" + encodeURIComponent(this._device()), { headers: this._cab(false), cache: "no-store" })
.then(function (y) { return y.json(); })
.then(function (y) { var z = w._aplicarStatus(y); w._avisarMudanca(); v({ ok: z }); }, function () { v({ ok: false, offline: true }); });
} catch (y) { v({ ok: false, offline: true }); }
},
sincronizar: function (v) {
v = v || function () {};
var w = this, x = this._servidor();
this._ultSync = Date.now();
var y = this._estado(), z = t(y.pend || {}), A = s(y.filaEv).slice();
if (!x || typeof a.fetch === "undefined" || (!Object.keys(z).length && !A.length)) { v({ ok: false, vazio: true }); return; }
try {
a.fetch(x + "/api/teste-modulo/uso", { method: "POST", headers: this._cab(true), body: JSON.stringify({ deviceId: this._device(), minutos: z, eventos: A, agora: Date.now() }) })
.then(function (B) { return B.json(); })
.then(function (B) {
if (!B || B.ok !== true) { v({ ok: false }); return; }
var C = w._estado();
if (B.cfg) { C.cfg = r(B.cfg); C.cfgEm = Date.now(); }
w.aplicarServidor(C, B, z);
C.filaEv = s(C.filaEv).filter(function (D) { return !A.some(function (E) { return E.em === D.em && E.tipo === D.tipo && E.modulo === D.modulo; }); });
w._gravar(C); w._avisarMudanca();
v({ ok: true });
}, function () { v({ ok: false, offline: true }); });
} catch (B) { v({ ok: false, offline: true }); }
},
_antes: "",
_avisarMudanca: function () {
this._memo = null;
try { if (a.Modela) a.Modela._memo = null; if (a.Modela) a.Modela._memoBase = null; } catch (x) {}
var v = ""; try { var w = this.status(); v = JSON.stringify(m.map(function (x) { return w.mods[x].estado; })); } catch (x) {}
if (v === this._antes) return false;
this._antes = v;
try { if (typeof a.CustomEvent === "function" && a.dispatchEvent) a.dispatchEvent(new a.CustomEvent("orcapro:teste-modulo", { detail: this.status() })); } catch (x) {}
return true;
},
redesenhar: function () {
this._memo = null;
try { if (a.Modela) { a.Modela._memo = null; a.Modela._memoBase = null; } } catch (v) {}
this._avisarMudanca();
try { if (a.App && App.render && App.tela !== "login") (App.renderFundo || App.render).call(App); } catch (v) {}
},
_ligado: false,
ligar: function () {
if (this._ligado || typeof window === "undefined" || !a.document) return;
this._ligado = true;
var v = this;
var w = function () { v._ultimaInteracao = Date.now(); };
["pointerdown", "keydown", "wheel", "touchstart", "input"].forEach(function (y) { try { a.document.addEventListener(y, w, true); } catch (z) {} });
var x = 0;
try { a.document.addEventListener("pointermove", function () { var y = Date.now(); if (y - x > 3000) { x = y; w(); } }, true); } catch (y) {}
try { a.document.addEventListener("visibilitychange", function () { if (a.document.visibilityState === "visible") v.atualizar(); else v.sincronizar(); }); } catch (y) {}
try { a.addEventListener("pagehide", function () { v.sincronizar(); }); } catch (y) {}
setInterval(function () { try { v.tique(); } catch (y) {} }, e);
setInterval(function () { try { v.atualizar(); } catch (y) {} }, g);
setTimeout(function () { try { v.atualizar(); } catch (y) {} }, 3000);
}
};
a.TesteModulo = u;
try {
if (typeof window !== "undefined" && a.setTimeout) a.setTimeout(function () { try { u.ligar(); } catch (v) {} }, 1500);
} catch (v) {}
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
