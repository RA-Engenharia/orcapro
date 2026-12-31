/*RA:0e16714a477fc48944ef89406be48164:32cf2393f00edd410c4bcde89bbc2f1c*/
(function (a) {
'use strict';
var b = 'orcapro-pacote-obra';
function c(w) { return w == null ? '' : String(w); }
function d(w) { return Array.isArray(w) ? w : []; }
function e(w) { var x = c(w).indexOf(','); return x < 0 ? 0 : Math.floor((w.length - x - 1) * 3 / 4); }
function f(w) {
var x = d(w && w.modelos).filter(function (y) { return y && c(y.arquivo).trim(); });
if (x.length) return x;
return w && w.modelo && c(w.modelo.arquivo).trim() ? [w.modelo] : [];
}
function g(w) {
var x = [], y = [];
if (!w || typeof w !== 'object') return { ok: false, erros: ['o arquivo não é um pacote (JSON vazio ou inválido)'], avisos: [], resumo: null };
if (w.tipo !== b) x.push('o arquivo não é um pacote da obra do OrçaPRO (tipo "' + c(w.tipo) + '")');
if (!(w.versao >= 1)) x.push('versão do pacote ausente');
var z = d(w.vistas), A = d(w.pranchas), B = d(w.sondagens);
var C = w.imagens && typeof w.imagens === 'object' ? w.imagens : {}, D = w.arquivos && typeof w.arquivos === 'object' ? w.arquivos : {};
var E = 0; Object.keys(C).forEach(function (N) { E += e(C[N]); });
Object.keys(D).forEach(function (N) { E += Math.floor(c(D[N] && D[N].base64).length * 3 / 4); });
var F = 0, G = 0;
z.forEach(function (N) { if (N && N.referencia && N.referencia.chave) { F++; if (!C[N.referencia.chave] && !D[N.referencia.chave]) G++; } });
if (G) y.push(G + ' vista(s) apontam um desenho que não veio no pacote — elas abrem sem o desenho original');
var H = z.filter(function (N) { return !N || !c(N.nome).trim(); }).length;
if (H) y.push(H + ' vista(s) sem nome — ficam de fora');
var I = {}; z.forEach(function (N) { if (N && N.pasta) I[c(N.pasta)] = 1; });
var J = 0; A.forEach(function (N) { J += d(N && N.folhas).length; });
var K = l(w), L = d(w.detalhes).filter(function (N) { return !!k(N && N.chave); }).length;
if (L > K.length) y.push((L - K.length) + ' ficha(s) de detalhe repetem o carimbo de outra — vale a última');
var M = K.filter(function (N) { return N.desenho && !C[N.desenho] && !D[N.desenho]; }).length;
if (M) y.push(M + ' ficha(s) de detalhe apontam um desenho que não veio no pacote — abrem sem o desenho');
if (!z.length && !A.length && !B.length && !K.length) x.push('o pacote não traz vistas, pranchas, sondagem nem fichas de detalhe');
return {
ok: !x.length, erros: x, avisos: y,
resumo: { nome: c(w.nome), modelo: f(w).map(function (N) { return c(N.arquivo); }).join(', '),
revisao: f(w).map(function (N) { return c(N.revisao); }).filter(Boolean).join(', '),
modelos: f(w).map(function (N) { return { arquivo: c(N.arquivo), revisao: c(N.revisao), disciplina: c(N.disciplina) }; }),
vistas: z.length - H, pastas: Object.keys(I).length, referencias: F,
pranchas: A.length, folhas: J, sondagens: B.length, detalhes: K.length,
imagens: Object.keys(C).length, arquivos: Object.keys(D).length, megabytes: Math.round(E / 1048576 * 10) / 10 }
};
}
function h(w, x) {
var y = {}, z = 0, A = 0;
d(w && w.vistas).forEach(function (B) {
var C = (B && B.visibilidade) || {};
[C.isolados, C.ocultos, C.raioXAlvo].forEach(function (D) { d(D).forEach(function (E) { y[E] = 1; }); });
d(B && B.aparencias).forEach(function (D) { if (D && D.gid) y[D.gid] = 1; });
});
Object.keys(y).forEach(function (B) { z++; if (x(B)) A++; });
return { total: z, achados: A, fracao: z ? A / z : 1 };
}
function i(w, x, y) {
var z = {};
d(w).forEach(function (D) { var E = c(D && D[y]); if (E) z[E] = D; });
var A = 0, B = 0;
var C = d(x).map(function (D) {
var E = c(D && D[y]), F = E ? z[E] : null;
if (F) { A++; D.id = F.id; if (F.miniatura && !D.miniatura) D.miniatura = F.miniatura; if (F.comentarios && F.comentarios.length && !(D.comentarios && D.comentarios.length)) D.comentarios = F.comentarios; }
else B++;
return D;
});
return { registros: C, atualizados: A, criados: B };
}
function j(w) {
var x = c(w).replace(/^data:[^,]*,/, '');
if (typeof atob === 'function') {
var y = atob(x), z = new Uint8Array(y.length);
for (var A = 0; A < y.length; A++) z[A] = y.charCodeAt(A);
return z;
}
return typeof Buffer !== 'undefined' ? new Uint8Array(Buffer.from(x, 'base64')) : null;
}
function k(w) { return c(w).replace(/\s+/g, ' ').replace(/^ | $/g, '').toUpperCase(); }
function l(w) {
var x = [], y = {};
d(w && w.detalhes).forEach(function (z) {
var A = k(z && z.chave);
if (!A) return;
var B = z.prancha && z.prancha.pdf ? { pdf: c(z.prancha.pdf), pagina: Math.max(1, Math.floor(+z.prancha.pagina) || 1), rotulo: c(z.prancha.rotulo) } : null;
var C = { chave: A, carimbo: c(z.chave).trim(), titulo: c(z.titulo).trim() || c(z.chave).trim(), subtitulo: c(z.subtitulo),
grupo: c(z.grupo), vista: c(z.vista), desenho: c(z.desenho), rotuloDesenho: c(z.rotuloDesenho), prancha: B,
linhas: d(z.linhas).filter(function (D) { return Array.isArray(D) && D.length >= 2 && c(D[0]).trim(); })
.map(function (D) { return [c(D[0]), c(D[1])]; }),
avisos: d(z.avisos).map(c).filter(function (D) { return !!D.trim(); }) };
if (y[A] != null) x[y[A]] = C; else { y[A] = x.length; x.push(C); }
});
return x;
}
function m(w) { var x = {}; d(w).forEach(function (y) { if (y && y.chave) x[y.chave] = y; }); return x; }
function n(w, x) { var y = k(x); return y && w && w[y] ? w[y] : null; }
function o(w) {
var x = w instanceof Uint8Array ? w : new Uint8Array(w || []);
return x.length > 22 && x[0] === 0x50 && x[1] === 0x4b && x[2] === 3 && x[3] === 4;
}
function p(w) {
if (typeof TextDecoder !== 'undefined') return new TextDecoder('utf-8').decode(w);
if (typeof Buffer !== 'undefined') return Buffer.from(w).toString('utf8');
throw new Error('este navegador não decodifica texto (TextDecoder)');
}
function q(w) { var x = c(w), y = Math.max(x.lastIndexOf('/'), x.lastIndexOf('\\')); return y >= 0 ? x.slice(y + 1) : x; }
function r(w, x) {
x = x || {};
var y = x.zipLer || (a.BimBcf && a.BimBcf.zipLer);
if (typeof y !== 'function') return Promise.reject(new Error('o leitor de .zip não carregou nesta tela — recarregue o app'));
if (!o(w)) return Promise.reject(new Error('o arquivo não é um .zip'));
return y(w, { inflar: x.inflar })['catch'](function (z) {
var A = c(z && z.message).replace(/\.bcfzip/g, '.zip');
if (/índice|corrompid|não é um arquivo/.test(A)) throw new Error('o .zip está incompleto ou corrompido — o download terminou? (' + A + ')');
throw new Error('não consegui abrir o .zip: ' + A);
}).then(function (z) {
var A = Object.keys(z).filter(function (M) { return !/\/$/.test(M) && !/(^|\/)__MACOSX\//.test(M); });
var B = A.filter(function (M) { return /\.json$/i.test(M); });
var C = A.filter(function (M) { return /\.ifc$/i.test(M); });
if (!B.length) throw new Error('o .zip não traz o pacote da obra (.json)');
if (B.length > 1) throw new Error('o .zip traz ' + B.length + ' arquivos .json — o arquivo da obra leva um pacote só');
var D;
try { D = JSON.parse((x.decodificar || p)(z[B[0]])); } catch (M) { throw new Error('o pacote dentro do .zip não é um JSON válido (' + c(M && M.message) + ')'); }
var E = f(D).map(function (M) { return q(M.arquivo); }), F = E.map(function (M) { return M.toLowerCase(); });
if (C.length > 1 && E.length < 2) throw new Error('o .zip traz ' + C.length + ' modelos .ifc — o pacote é de um modelo só');
var G = C.map(function (M) { return { nome: q(M), bytes: z[M] }; });
if (E.length > 1) {
var H = G.filter(function (M) { return F.indexOf(M.nome.toLowerCase()) < 0; });
if (H.length) throw new Error('o .zip traz "' + H.map(function (M) { return M.nome; }).join('", "') + '", que o pacote não lista — gere o arquivo da obra de novo');
var I = G.map(function (M) { return M.nome.toLowerCase(); });
var J = E.filter(function (M) { return I.indexOf(M.toLowerCase()) < 0; });
if (G.length && J.length) throw new Error('o pacote lista "' + J.join('", "') + '" e o .zip não traz — gere o arquivo da obra de novo');
G.sort(function (M, N) { return F.indexOf(M.nome.toLowerCase()) - F.indexOf(N.nome.toLowerCase()); });
return { pacote: D, ifc: G[0] || null, ifcs: G };
}
var K = G[0] || null;
var L = E[0] || '';
if (K && L && L.toLowerCase() !== K.nome.toLowerCase())
throw new Error('o pacote é do modelo "' + L + '" e o .zip traz "' + K.nome + '" — gere o arquivo da obra de novo');
return { pacote: D, ifc: K, ifcs: K ? [K] : [] };
});
}
function s(w, x) {
var y = q(w).toLowerCase();
return !!y && d(x).some(function (z) { return q(z).toLowerCase() === y; });
}
function t(w) {
var x = /^(.*?)[_ -]R\d{1,3}(\.ifc)?$/i.exec(q(w));
return x ? x[1].toLowerCase() : "";
}
function u(w, x) {
var y = t(w), z = q(w).toLowerCase();
if (!y) return [];
return d(x).filter(function (A) { return t(A) === y && q(A).toLowerCase() !== z; });
}
var v = { TIPO: b, validar: g, modelosDe: f, conferirModelo: h, casar: i, base64ParaBytes: j,
chaveDetalhe: k, detalhes: l, mapaDetalhes: m, ficha: n,
ehZip: o, lerObraCompleta: r, modeloAberto: s, outraRevisao: u };
a.PacoteObra = v;
if (typeof module !== 'undefined' && module.exports) module.exports = v;
})(typeof window !== 'undefined' ? window : this);
