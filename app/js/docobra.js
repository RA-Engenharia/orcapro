/*RA:9a4b05775bc21a235539fa596b5f0242:02eecd0b2d469c735f056a7fb8fb73b1*/
(function (a) {
"use strict";
var b = [
["proposta", "Proposta comercial"],
["contrato", "Contrato"],
["aditivo", "Aditivo contratual"],
["art_rrt", "ART / RRT"],
["projeto", "Projeto / prancha"],
["memorial_calculo", "Memorial de cálculo"],
["memorial_descritivo", "Memorial descritivo"],
["laudo", "Laudo / parecer técnico"],
["alvara", "Alvará / licença"],
["relatorio", "Relatório"],
["rdo", "Diário de obra (RDO)"],
["medicao", "Boletim de medição"],
["nota", "Nota fiscal / recibo"],
["manual", "Manual do fabricante"],
["termo_garantia", "Termo de garantia"],
["apolice", "Apólice de seguro"],
["ata", "Ata de reunião"],
["outro", "Outro"]
];
var c = [
["", "—"], ["arquitetura", "Arquitetura"], ["estrutura", "Estrutura"], ["fundacao", "Fundação"],
["hidrossanitario", "Hidrossanitário"], ["eletrico", "Elétrico"], ["climatizacao", "Climatização"],
["incendio", "Incêndio"], ["topografia", "Topografia"], ["geotecnia", "Geotecnia / sondagem"],
["orcamento", "Orçamento"], ["outra", "Outra"]
];
var d = [["rascunho", "Rascunho"], ["emitido", "Emitido"], ["enviado", "Enviado ao cliente"], ["cancelado", "Cancelado"]];
var e = 60;
var f = 12;
function g(P, Q) {
for (var R = 0; R < P.length; R++) if (P[R][0] === Q) return P[R][1];
return "";
}
function h(P) { var Q = {}; P.forEach(function (R) { Q[R[0]] = 1; }); return Q; }
var i = h(b), j = h(c), k = h(d);
function l(P, Q) { P = (P == null) ? "" : String(P); P = P.replace(/[\u0000-\u001f]+/g, " ").trim(); return Q ? P.slice(0, Q) : P; }
function m(P) { return /^\d{4}-\d{2}-\d{2}$/.test(String(P || "")); }
function n(P) { return String(P || "").replace(/\.[a-z0-9]{1,5}$/i, ""); }
function o(P) {
var Q = n(P);
var R = Q.match(/(?:^|[_\s.\-])R(?:EV)?\.?\s?(\d{1,3})(?=$|[_\s.\-])/i);
if (!R) return "";
var S = parseInt(R[1], 10);
return "R" + (S < 10 ? "0" + S : String(S));
}
function p(P) {
var Q = n(P);
var R = Q.match(/^([A-Z0-9]{2,}(?:-[A-Z0-9]+)+)/);
return R ? R[1] : "";
}
function q(P) {
var Q = n(P);
var R = p(P);
if (R) Q = Q.slice(R.length);
Q = Q.replace(/(?:^|[_\s.\-])R(?:EV)?\.?\s?\d{1,3}(?=$|[_\s.\-])/i, " ");
Q = Q.replace(/[_]+/g, " ").replace(/\s+-\s+/g, " — ").replace(/\s+/g, " ").replace(/^[\s\-—]+|[\s\-—]+$/g, "");
return Q || n(P);
}
function r(P) {
var Q = n(P).replace(/_/g, " ");
if (/memorial.{0,6}c[aá]lculo/i.test(Q)) return "memorial_calculo";
if (/memorial/i.test(Q)) return "memorial_descritivo";
if (/aditivo/i.test(Q)) return "aditivo";
if (/contrato/i.test(Q)) return "contrato";
if (/proposta/i.test(Q)) return "proposta";
if (/(^|\W)(ART|RRT)(\W|$)/.test(Q)) return "art_rrt";
if (/laudo|parecer/i.test(Q)) return "laudo";
if (/alvar[aá]|licen[cç]a/i.test(Q)) return "alvara";
if (/(^|\W)RDO(\W|$)|di[aá]rio de obra/i.test(Q)) return "rdo";
if (/boletim|medi[cç][aã]o/i.test(Q)) return "medicao";
if (/prancha|planta|corte|fachada|detalhe|projeto|loca[cç][aã]o/i.test(Q)) return "projeto";
if (/(^|\W)ata(\W|$)/i.test(Q)) return "ata";
if (/ap[oó]lice|seguro/i.test(Q)) return "apolice";
if (/nota fiscal|(^|\W)NF(-?e)?(\W|$)|recibo/i.test(Q)) return "nota";
if (/(termo|certificado).{0,4}garantia/i.test(Q)) return "termo_garantia";
if (/(^|\W)manual(\W|$)/i.test(Q)) return "manual";
if (/relat[oó]rio/i.test(Q)) return "relatorio";
return "outro";
}
function s(P) {
var Q = String(P || "").match(/(\d+)\s*$/);
if (!Q) return "R01";
var R = parseInt(Q[1], 10) + 1;
return "R" + (R < 10 ? "0" + R : String(R));
}
function t(P) {
P = P || {};
var Q = {};
for (var R in P) if (Object.prototype.hasOwnProperty.call(P, R)) Q[R] = P[R];
Q.obraId = l(Q.obraId, 80);
Q.obraNome = l(Q.obraNome, 160);
Q.tipo = i[Q.tipo] ? Q.tipo : "outro";
Q.disciplina = j[Q.disciplina] ? Q.disciplina : "";
Q.titulo = l(Q.titulo, 200);
Q.codigo = l(Q.codigo, 80);
Q.revisao = l(Q.revisao, 20);
Q.data = m(Q.data) ? Q.data : "";
Q.observacao = l(Q.observacao, 500);
Q.situacao = k[Q.situacao] ? Q.situacao : "emitido";
Q.arquivo = Q.arquivo && typeof Q.arquivo === "object" ? Q.arquivo : null;
Q.versoes = Array.isArray(Q.versoes) ? Q.versoes.slice(-f) : [];
Q.assinaturas = Array.isArray(Q.assinaturas) ? Q.assinaturas : [];
Q.manuscritas = Array.isArray(Q.manuscritas) ? Q.manuscritas : [];
Q.historico = Array.isArray(Q.historico) ? Q.historico.slice(-e) : [];
Q.substitui = l(Q.substitui, 80);
Q.substituidoPor = l(Q.substituidoPor, 80);
Q.vinculo = (Q.vinculo && Q.vinculo.docTipo && Q.vinculo.docId) ? { docTipo: l(Q.vinculo.docTipo, 40), docId: l(Q.vinculo.docId, 80) } : null;
return Q;
}
function u(P) {
var Q = [];
if (!P.obraId) Q.push("Escolha a obra: todo documento pertence a uma obra.");
if (!P.titulo) Q.push("Informe o título do documento.");
if (P.data && !m(P.data)) Q.push("A data precisa estar no formato dia/mês/ano.");
if (!P.arquivo || !P.arquivo.chave || !P.arquivo.sha256) Q.push("Falta o arquivo do documento.");
return Q;
}
function v(P, Q, R, S, T) {
P.historico = (P.historico || []).concat([{ em: T || "", por: l(R, 80), acao: l(Q, 40), detalhe: l(S, 300) }]).slice(-e);
return P;
}
function w(P, Q, R, S, T) {
var U = { chave: l(Q.chave, 200), nome: l(Q.nome, 200), tipo: l(Q.tipo, 80),
tam: +Q.tam || 0, sha256: l(Q.sha256, 64).toLowerCase() };
P.arquivo = U;
P.versoes = (P.versoes || []).concat([{ chave: U.chave, nome: U.nome, tam: U.tam, sha256: U.sha256,
em: T || "", por: l(R, 80), motivo: l(S, 120) }]).slice(-f);
return P;
}
function x(P, Q, R, S) {
var T = (Q || []).map(function (U) {
return {
titular: l(U.titular, 160), documento: l(U.documento, 30), responsavel: l(U.responsavel, 160),
emissor: l(U.emissor, 160), icp: U.icp_brasil === true || U.icp === true,
data: l(U.data, 40), integra: U.integra === true, confiavel: U.confiavel === true, ok: U.ok === true,
problema: l(U.problema_confianca || U.erro || "", 120)
};
});
P.assinaturas = T;
P.verificadoEm = S || "";
P.verificadoPor = l(R, 80);
return P;
}
function y(P) {
if (!P) return { codigo: "", rotulo: "" };
if (P.situacao === "cancelado") return { codigo: "cancelado", rotulo: "Cancelado" };
if (P.substituidoPor) return { codigo: "substituido", rotulo: "Substituído por revisão" };
var Q = P.assinaturas || [];
if (Q.length) {
var R = Q.filter(function (S) { return S.ok; }).length;
if (R === Q.length) return { codigo: "assinado", rotulo: Q.length === 1 ? "Assinado" : "Assinado (" + Q.length + ")" };
return { codigo: "pendencia", rotulo: "Assinatura com pendência (" + R + " de " + Q.length + " válidas)" };
}
return { codigo: P.situacao || "emitido", rotulo: g(d, P.situacao || "emitido") || "Emitido" };
}
function z(P) {
var Q = {}, R = [];
(P.assinaturas || []).forEach(function (S) {
var T = (S.titular || "") + "|" + (S.documento || "");
if (Q[T]) { Q[T].n++; if (!S.ok) Q[T].ok = false; return; }
Q[T] = { titular: S.titular, documento: S.documento, ok: !!S.ok, n: 1, icp: S.icp };
R.push(Q[T]);
});
(P.manuscritas || []).forEach(function (S) {
R.push({ titular: S.nome, documento: "", ok: true, n: (S.paginas || []).length || 1, manuscrita: true });
});
return R;
}
function A(P, Q, R) {
var S = String(R || "").toLowerCase();
if (!S) return null;
for (var T = 0; T < (P || []).length; T++) {
var U = P[T];
if (String(U.obraId) !== String(Q)) continue;
var V = (U.versoes || []).concat(U.arquivo ? [U.arquivo] : []);
for (var W = 0; W < V.length; W++) if (String(V[W].sha256 || "").toLowerCase() === S) return U;
}
return null;
}
function B(P, Q) {
var R = t(P);
return t({ obraId: R.obraId, obraNome: R.obraNome, tipo: R.tipo, disciplina: R.disciplina,
titulo: R.titulo, codigo: R.codigo, revisao: Q || s(R.revisao), situacao: "emitido",
substitui: P.id || "" });
}
function C(P, Q) {
Q = Q || {};
var R = l(Q.busca).toLowerCase();
return (P || []).filter(function (S) {
if (Q.obraId && Q.obraId !== "todas" && String(S.obraId) !== String(Q.obraId)) return false;
if (Q.tipo && S.tipo !== Q.tipo) return false;
if (Q.situacao) {
var T = y(S).codigo;
if (Q.situacao === "vigentes" ? (T === "substituido" || T === "cancelado") : T !== Q.situacao) return false;
}
if (R) {
var U = [S.titulo, S.codigo, S.revisao, S.observacao, S.arquivo && S.arquivo.nome,
g(b, S.tipo)].concat((S.assinaturas || []).map(function (V) { return V.titular; })).join(" ").toLowerCase();
if (U.indexOf(R) < 0) return false;
}
return true;
});
}
function D(P) {
return (P || []).slice().sort(function (Q, R) {
var S = String(Q.codigo || "~").localeCompare(String(R.codigo || "~"));
if (S) return S;
S = String(Q.titulo || "").localeCompare(String(R.titulo || ""));
if (S) return S;
return String(R.revisao || "").localeCompare(String(Q.revisao || ""));
});
}
function E(P, Q, R, S) {
return "docobra:" + P + ":" + Q + ":" + R + ":" + String(S || "").slice(0, 16);
}
function F(P) {
var Q = ((P.arquivo && P.arquivo.nome) || "").match(/\.[a-z0-9]{1,5}$/i);
var R = [P.codigo, P.revisao].filter(Boolean).join(" ");
R = (R ? R + " - " : "") + (P.titulo || "documento");
R = R.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_").replace(/\s+/g, " ").trim().slice(0, 150);
return R + (Q ? Q[0] : ".pdf");
}
function G(P) {
P = P || {};
var Q = {};
for (var R in P) if (Object.prototype.hasOwnProperty.call(P, R)) Q[R] = P[R];
Q.modo = Q.modo === "manuscrita" ? "manuscrita" : "certificado";
Q.nome = l(Q.nome, 160);
Q.papel = l(Q.papel, 120);
Q.ancora = l(Q.ancora, 160);
Q.cert = l(Q.cert, 20).replace(/\D/g, "");
Q.imagem = Q.imagem && Q.imagem.chave ? { chave: l(Q.imagem.chave, 200), nome: l(Q.imagem.nome, 160) } : null;
var S = Q.autorizacao || {};
Q.autorizacao = { texto: l(S.texto, 400), por: l(S.por, 120), em: m(S.em) ? S.em : "" };
Q.ativo = Q.ativo !== false;
return Q;
}
function H(P) {
var Q = [];
if (!P.nome) Q.push("Informe o nome de quem assina.");
if (!P.ancora) Q.push("Informe o texto que fica debaixo da linha de assinatura (normalmente o nome, como está no documento).");
if (P.modo === "certificado" && !(P.cert.length === 11 || P.cert.length === 14)) Q.push("Escolha o certificado (CPF ou CNPJ).");
if (P.modo === "manuscrita") {
if (!P.imagem) Q.push("Falta a imagem da assinatura (PNG sem fundo).");
if (!P.autorizacao.texto) Q.push("Registre a autorização: quem autorizou o uso da assinatura e para quê.");
if (!P.autorizacao.por) Q.push("Registre quem confirmou a autorização.");
if (!P.autorizacao.em) Q.push("Registre a data da autorização.");
}
return Q;
}
function I(P) {
var Q = P.autorizacao || {};
return [P.nome + " autorizou o uso da assinatura manuscrita", Q.texto, "confirmado por " + Q.por, "em " + Q.em].filter(Boolean).join(" — ");
}
var J = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
function K(P) {
var Q = P instanceof Uint8Array ? P : new Uint8Array(P);
var R = 0x6a09e667, S = 0xbb67ae85, T = 0x3c6ef372, U = 0xa54ff53a, V = 0x510e527f, W = 0x9b05688c, X = 0x1f83d9ab, Y = 0x5be0cd19;
var Z = new Int32Array(64);
var _ = Q.length, $ = ((_ + 9 + 63) >> 6) << 6;
var aa = new Uint8Array($ - (_ & ~63));
aa.set(Q.subarray(_ & ~63));
aa[_ & 63] = 0x80;
var ba = _ * 8, ca = Math.floor(ba / 0x100000000), da = ba >>> 0, ea = aa.length;
aa[ea - 8] = ca >>> 24; aa[ea - 7] = ca >>> 16; aa[ea - 6] = ca >>> 8; aa[ea - 5] = ca;
aa[ea - 4] = da >>> 24; aa[ea - 3] = da >>> 16; aa[ea - 2] = da >>> 8; aa[ea - 1] = da;
function fa(ia, ja) {
var ka, la, ma, na, oa, pa, qa, ra, sa, ta, ua, va, wa;
for (ka = 0; ka < 16; ka++, ja += 4) Z[ka] = (ia[ja] << 24) | (ia[ja + 1] << 16) | (ia[ja + 2] << 8) | ia[ja + 3];
for (ka = 16; ka < 64; ka++) {
ta = ((Z[ka - 15] >>> 7) | (Z[ka - 15] << 25)) ^ ((Z[ka - 15] >>> 18) | (Z[ka - 15] << 14)) ^ (Z[ka - 15] >>> 3);
ua = ((Z[ka - 2] >>> 17) | (Z[ka - 2] << 15)) ^ ((Z[ka - 2] >>> 19) | (Z[ka - 2] << 13)) ^ (Z[ka - 2] >>> 10);
Z[ka] = (Z[ka - 16] + ta + Z[ka - 7] + ua) | 0;
}
la = R; ma = S; na = T; oa = U; pa = V; qa = W; ra = X; sa = Y;
for (ka = 0; ka < 64; ka++) {
ua = ((pa >>> 6) | (pa << 26)) ^ ((pa >>> 11) | (pa << 21)) ^ ((pa >>> 25) | (pa << 7));
va = (sa + ua + ((pa & qa) ^ (~pa & ra)) + J[ka] + Z[ka]) | 0;
ta = ((la >>> 2) | (la << 30)) ^ ((la >>> 13) | (la << 19)) ^ ((la >>> 22) | (la << 10));
wa = (ta + ((la & ma) ^ (la & na) ^ (ma & na))) | 0;
sa = ra; ra = qa; qa = pa; pa = (oa + va) | 0; oa = na; na = ma; ma = la; la = (va + wa) | 0;
}
R = (R + la) | 0; S = (S + ma) | 0; T = (T + na) | 0; U = (U + oa) | 0;
V = (V + pa) | 0; W = (W + qa) | 0; X = (X + ra) | 0; Y = (Y + sa) | 0;
}
var ga;
for (ga = 0; ga + 64 <= (_ & ~63); ga += 64) fa(Q, ga);
for (ga = 0; ga < aa.length; ga += 64) fa(aa, ga);
var ha = "";
[R, S, T, U, V, W, X, Y].forEach(function (ia) { ha += ("00000000" + (ia >>> 0).toString(16)).slice(-8); });
return ha;
}
function L(P, Q) {
var R = P instanceof Uint8Array ? P : new Uint8Array(P);
var S = [], T = 0x8000;
for (var U = 0; U < R.length; U += T) S.push(String.fromCharCode.apply(null, R.subarray(U, U + T)));
return (Q || a.btoa)(S.join(""));
}
function M(P, Q) {
var R = (Q || a.atob)(String(P || ""));
var S = new Uint8Array(R.length);
for (var T = 0; T < R.length; T++) S[T] = R.charCodeAt(T);
return S;
}
function N(P) {
var Q = P instanceof Uint8Array ? P : new Uint8Array(P);
return Q.length > 5 && Q[0] === 0x25 && Q[1] === 0x50 && Q[2] === 0x44 && Q[3] === 0x46 && Q[4] === 0x2d;
}
var O = {
TIPOS: b, DISCIPLINAS: c, SITUACOES: d,
rotuloTipo: function (P) { return g(b, P) || "Outro"; },
rotuloDisciplina: function (P) { return g(c, P); },
rotuloSituacao: function (P) { return g(d, P); },
revisaoDoNome: o, codigoDoNome: p, tituloDoNome: q, tipoDoNome: r,
proximaRevisao: s,
normalizar: t, validar: u, evento: v, trocarArquivo: w,
aplicarVerificacao: x, estado: y, signatarios: z,
duplicado: A, novaRevisao: B, filtrar: C, ordenar: D,
chaveArquivo: E, nomeParaBaixar: F,
normalizarAssinante: G, validarAssinante: H, textoAutorizacao: I,
sha256Bytes: K, bytesParaBase64: L, base64ParaBytes: M, ehPdf: N,
MAX_HIST: e
};
a.DocObra = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : this);
