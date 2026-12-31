/*RA:4b22ba7f14537c6847068b2b1f3cd81b:cc20e0ddc216b97141355c56006225a0*/
(function (a) {
"use strict";
var b = "bim_cenas";
var c = 1;
var d = 400 * 1024;
var e = 60 * 1024;
var f = "Última cena";
var g = 6 * 1024 * 1024;
var h = 1500, i = 20000;
function j() { return a.Store || null; }
function k() { try { return (a.Auth && a.Auth.empresaId) ? a.Auth.empresaId() : ""; } catch (R) { return ""; } }
function l() {
try { var R = (a.Auth && a.Auth.usuario && a.Auth.usuario()) || {}; return String(R.nome || R.email || ""); } catch (S) { return ""; }
}
function m(R) { return R == null ? "" : String(R); }
function n(R) { try { if (a.console && a.console.info) a.console.info("[cena] " + R); } catch (S) { } }
function o(R) { try { if (a.console && a.console.warn) a.console.warn("[cena] " + R); } catch (S) { } }
function p(R) { return JSON.parse(JSON.stringify(R)); }
function q(R) { return function (S) { return S && m(S.obraId) === m(R); }; }
function r() {
var R = j(); if (!R) return [];
try { return R.listar(k(), b) || []; } catch (S) { return []; }
}
function s(R) {
var S = {}; Object.keys(R).forEach(function (T) { if (T !== "json") S[T] = R[T]; });
S.bytes = m(R.json).length;
return S;
}
function t(R, S) { return m(S.atualizadoEm).localeCompare(m(R.atualizadoEm)); }
function u(R) {
if (!R || typeof R !== "object" || Array.isArray(R)) return null;
var S = +R.v;
if (!isFinite(S) || S < 1) S = 1;
if (S > c) return null;
var T = p(R);
T.v = c;
return T;
}
function v(R) {
var S = 0;
(R.cameras || []).forEach(function (T) { if (T && T.miniatura) { delete T.miniatura; S++; } });
return S;
}
function w(R, S) {
var T = !!(S && S.padrao);
return r().filter(q(R)).filter(function (U) { return T || !U.padrao; })
.sort(t).map(s);
}
function x(R) {
var S = j();
var T = null;
try { T = S ? S.obter(k(), b, R) : null; } catch (U) { T = null; }
if (!T) return { registro: null, estado: null, erro: "Cena não encontrada (foi excluída em outro aparelho?)." };
return y(T);
}
function y(R) {
var S;
try { S = JSON.parse(m(R.json)); }
catch (V) {
o("cena " + R.id + ": json ilegível (" + (V && V.message) + ")");
return { registro: R, estado: null, erro: "A cena \"" + m(R.nome) + "\" está corrompida e não pôde ser aberta. Ela continua guardada; as outras cenas não foram afetadas." };
}
var T = u(S);
if (!T) {
var U = S && +S.v > c;
o("cena " + R.id + ": " + (U ? "versão " + S.v + " > " + c : "formato desconhecido"));
return { registro: R, estado: null, erro: U
? "A cena \"" + m(R.nome) + "\" foi salva por uma versão mais nova do OrçaPRO. Atualize o OrçaPRO para abri-la — ela não foi alterada."
: "A cena \"" + m(R.nome) + "\" não tem o formato esperado e não pôde ser aberta." };
}
return { registro: R, estado: T };
}
function z(R) {
var S;
try { S = p(R); } catch (V) { return { erro: "A cena tem dados que não podem ser guardados (" + (V && V.message) + ")." }; }
if (!S || typeof S !== "object" || Array.isArray(S)) return { erro: "Cena vazia: nada para salvar." };
S.v = c;
var T = JSON.stringify(S), U = false;
if (T.length > d) {
if (v(S)) { U = true; T = JSON.stringify(S); }
}
if (T.length > d) {
return { erro: "A cena ficou grande demais para guardar no projeto (" + Math.round(T.length / 1024) + " KB; o limite é " + Math.round(d / 1024) + " KB). Remova objetos ou câmeras e salve de novo." };
}
return { json: T, semMiniaturas: U };
}
function A(R) {
var S = j();
if (!S) return null;
try { return S.salvar(k(), b, R); } catch (T) { return null; }
}
var B = "Não consegui guardar a cena: o armazenamento deste computador está cheio. Libere espaço (apague cenas antigas ou fotos) e tente de novo — a cena na tela continua aberta.";
function C(R) {
var S = {}; r().filter(q(R)).forEach(function (U) { S[m(U.nome)] = 1; });
var T = r().filter(q(R)).filter(function (U) { return !U.padrao; }).length + 1;
while (S["Cena " + T]) T++;
return "Cena " + T;
}
function D(R) { try { return JSON.stringify(R).length; } catch (S) { return 0; } }
function E(R) { return r().reduce(function (S, T) { return S + (T && T.id === R ? 0 : D(T)); }, 0); }
function F(R) { return !y(R).erro; }
function G(R, S) {
var T = +R || 0, U = +S || 0;
return Math.max(h, U ? U + i - T : 0);
}
function H(R) { R = m(R); return R && R.length <= e && /^data:image\//.test(R) ? R : ""; }
function I(R, S) {
S = S || {};
if (!m(R)) return { ok: false, motivo: "Abra uma obra antes de salvar a cena: ela fica guardada no projeto da obra." };
if (!j()) return { ok: false, motivo: "O armazenamento do OrçaPRO não está disponível." };
var T = z(S.estado);
if (T.erro) return { ok: false, motivo: T.erro };
var U = null;
if (S.id) {
U = r().filter(function (ba) { return ba.id === S.id && q(R)(ba); })[0] || null;
}
var V = m(S.nome).trim() || (U ? m(U.nome) : "") || C(R);
var W = S.miniatura === undefined && U ? m(U.miniatura) : H(S.miniatura);
if (U && U.json === T.json && m(U.nome) === V && m(U.miniatura) === W && (S.padrao != null ? !!S.padrao : !!U.padrao) === !!U.padrao) {
return { ok: true, id: U.id, registro: s(U), igual: true, semMiniaturas: T.semMiniaturas };
}
var X = S.id && !r().some(function (ba) { return ba.id === S.id; });
var Y = U ? p(U) : { id: X ? S.id : undefined, obraId: m(R), criadoEm: "", autor: l(), padrao: false };
if (!Y.id) delete Y.id;
Y.nome = V; Y.v = c; Y.json = T.json; Y.miniatura = W;
if (S.padrao != null) Y.padrao = !!S.padrao;
Y.obraId = m(R);
var Z = D(Y) + 64, _ = U ? D(U) : 0;
if (Z > _) {
var $ = E(U && U.id) + Z;
if ($ > g) {
o("lista bim_cenas: " + Math.round($ / 1024) + " KB > teto " + Math.round(g / 1024) + " KB — recusado");
return { ok: false, cheio: true, motivo: "As cenas salvas no projeto já ocupam " + String(Math.round($ / 104857.6) / 10).replace(".", ",") + " MB (o limite é " + Math.round(g / 1048576) + " MB, para todas as cenas da empresa continuarem sincronizando entre os computadores). Exclua cenas antigas (aba Cena, Cenas salvas) e salve de novo — a cena na tela continua aberta." };
}
}
var aa = A(Y);
if (!aa) return { ok: false, motivo: B };
n((U ? "atualizada" : "criada") + ": " + aa.id + " (" + V + ", " + Math.round(T.json.length / 1024) + " KB)");
return { ok: true, id: aa.id, registro: s(aa), semMiniaturas: T.semMiniaturas, criada: !U };
}
function J(R) { return r().filter(q(R)).filter(function (S) { return S.padrao; }).sort(t); }
function K(R) { return J(R).filter(F); }
function L(R, S) {
var T = K(R), U = j();
var V = I(R, { id: T[0] && T[0].id, nome: f, estado: S, padrao: true });
if (V.ok && U) T.forEach(function (W) { if (W.id !== V.id) { try { U.excluir(k(), b, W.id); } catch (X) { } } });
return V;
}
function M(R, S) {
var T = K(R);
if (!T.length) return { ok: true, nada: true };
var U = y(T[0]);
if (!U.estado) return { ok: true, nada: true };
if (S) U.estado.vista = S;
return I(R, { id: T[0].id, nome: m(T[0].nome) || f, estado: U.estado, padrao: true });
}
function N(R) {
var S = J(R);
if (!S.length) return null;
var T = S.filter(F);
if (!T.length) return y(S[0]);
var U = y(T[0]);
if (T[0] !== S[0]) U.aviso = y(S[0]).erro;
return U;
}
function O(R) {
var S = j(); if (!S) return false;
var T = r().some(function (V) { return V.id === R; });
if (!T) return false;
var U = false;
try { U = S.excluir(k(), b, R) !== false; } catch (V) { U = false; }
if (U) n("excluída: " + R);
return U;
}
function P(R) {
var S = x(R);
if (!S.registro) return { ok: false, motivo: S.erro };
if (!S.estado) return { ok: false, motivo: S.erro };
var T = {}; r().filter(q(S.registro.obraId)).forEach(function (X) { T[m(X.nome)] = 1; });
var U = m(S.registro.nome).replace(/ \(cópia( \d+)?\)$/, ""), V = U + " (cópia)", W = 2;
while (T[V]) V = U + " (cópia " + (W++) + ")";
return I(S.registro.obraId, { nome: V, estado: S.estado, miniatura: S.registro.miniatura || "" });
}
var Q = {
ENT: b, VERSAO: c, TETO_JSON: d, TETO_MINIATURA: e, NOME_PADRAO: f,
TETO_TOTAL: g, DEBOUNCE_AUTO: h, INTERVALO_AUTO: i,
listar: w, ler: x, salvar: I, salvarPadrao: L, lerPadrao: N,
salvarVistaPadrao: M, esperaAutosalvar: G,
excluir: O, duplicar: P, migrar: u
};
a.BimCenaArm = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
