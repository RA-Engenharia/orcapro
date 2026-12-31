/*RA:61ed5080ca1ad64fb2d7cfc09ba938da:b83f23ad6f4e293f0029cd4d6dec61b0*/
(function (a) {
"use strict";
var b = "app.certamepro.com.br";
var c = "https://" + b;
var d = "/api/integracao/orcapro";
var e = 3;
var f = 60;
var g = 30;
var h = 1800;
var i = 2 * 60 * 60 * 1000;
var j = "orcapro:fila-certamepro:";
function k(X) { return X === null || X === undefined ? "" : String(X); }
function l(X) { var Y = Number(X); return isFinite(Y) ? Y : 0; }
function m(X) { return Array.isArray(X) ? X : []; }
function n(X, Y) { var Z = k(X); return Y ? Z.split(Y).join("***") : Z; }
function o(X, Y) { var Z = k(X).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); return Z.length > Y ? Z.slice(0, Y) : Z; }
function p(X) {
var Y = k(X).replace(/\/+$/, "");
var Z = "A fila do CertamePRO só conversa com " + c + " (https).";
if (!Y) return { ok: false, erro: Z };
var _ = null;
if (typeof URL === "function") { try { _ = new URL(Y); } catch ($) { return { ok: false, erro: Z }; } }
if (_) {
if (_.protocol !== "https:" || _.username || _.password || _.port || String(_.hostname).toLowerCase() !== b || (_.pathname && _.pathname !== "/") || _.search || _.hash) return { ok: false, erro: Z };
return { ok: true, url: c, host: b };
}
if (Y.toLowerCase() === c) return { ok: true, url: c, host: b };
return { ok: false, erro: Z };
}
var q = /(^|[#&])parear_certamepro=([^&]*)/;
function r(X) {
var Y = q.exec(k(X));
if (!Y) return "";
var Z = /^([A-Za-z0-9]{5})-?([A-Za-z0-9]{5})$/.exec(s(Y[2]));
return Z ? (Z[1] + "-" + Z[2]).toUpperCase() : "";
}
function s(X) { try { return decodeURIComponent(X); } catch (Y) { return ""; } }
function t(X) {
var Y = k(X).replace(/^#/, "");
var Z = Y.split("&").filter(function (_) { return _ && _.indexOf("parear_certamepro=") !== 0; });
return Z.length ? "#" + Z.join("&") : "";
}
function u(X, Y) {
var Z = X && X.hash ? k(X.hash) : "";
if (!q.test(Z)) return { presente: false, codigo: "" };
var _ = r(Z);
try { if (Y && Y.replaceState) Y.replaceState(null, "", k(X.pathname) + k(X.search) + t(Z)); } catch ($) {}
return { presente: true, codigo: _ };
}
function v(X, Y) {
var Z = k(X);
if (/^\d+$/.test(Z)) { var _ = parseInt(Z, 10); return Math.max(1, Math.min(3600, _)); }
return Y;
}
function w(X, Y, Z, _) {
X = l(X);
_ = k(_);
var $ = _ === "reservar" || _ === "pacote" || _ === "devolver" || _ === "nao-orcei";
var aa = _ === "previa" || _ === "parear";
if (X >= 200 && X < 300) return { acao: "ok" };
if (X === 0) return { acao: "rede", semContar: true, aviso: "Sem conexão com o CertamePRO." };
if (X === 401 && !aa) return { acao: "reparear", limparToken: true, aviso: "A conexão com o CertamePRO foi revogada ou venceu. Gere um novo código no CertamePRO (Meu perfil > Conectar o OrçaPRO) para voltar a receber a fila." };
if (X === 403) return { acao: "senha", semContar: true, aviso: "O CertamePRO pede a troca de senha antes de liberar a fila. Entre nele e troque a senha." };
if (X === 404) {
if (aa) return { acao: "indisponivel", aviso: "A fila do OrçaPRO não está ligada neste servidor do CertamePRO ou o código não existe." };
if ($) return { acao: "pular", quieto: true };
return { acao: "quieto", quieto: true };
}
if (X === 409) return { acao: _ === "devolver" ? "recusado" : "pular" };
if (X === 429) return { acao: "espera", semContar: true, espera_s: v(Z, f) };
if (X === 503) return { acao: "depois", semContar: true };
return { acao: "erro", aviso: "O CertamePRO respondeu com erro " + X + "." };
}
function x(X) {
X = X || {};
var Y = Math.max(g, Math.min(h, l(X.base_s) || f));
var Z = X.decisao || {}, _ = Math.max(0, Math.min(6, l(X.falhasSeguidas)));
var $;
if (Z.acao === "espera") $ = Math.max(Y, l(Z.espera_s));
else if (Z.acao === "quieto" || Z.acao === "rede" || Z.acao === "erro") $ = Y * Math.pow(2, _ + 1);
else if (Z.acao === "senha" || Z.acao === "reparear") $ = h;
else $ = Y;
return Math.max(g, Math.min(h, Math.round($)));
}
function y(X) { return j + "par:" + k(X || "default"); }
function z(X) { return j + "cfg:" + k(X || "default"); }
function A(X) { return j + "tent:" + k(X || "default"); }
var B = j + "aparelho";
function C(X, Y) { try { var Z = JSON.parse(X.getItem(Y) || "null"); return Z && typeof Z === "object" ? Z : null; } catch (_) { return null; } }
function D(X, Y, Z) { try { X.setItem(Y, JSON.stringify(Z)); return true; } catch (_) { return false; } }
function E(X, Y) {
var Z = X ? C(X, y(Y)) : null;
if (!Z || typeof Z.token !== "string" || Z.token.length < 16) return null;
return Z;
}
function F(X, Y, Z) { return X ? D(X, y(Y), Z) : false; }
function G(X, Y) { try { if (X) X.removeItem(y(Y)); return true; } catch (Z) { return false; } }
function H(X, Y) {
var Z = E(X, Y);
if (!Z) return { pareado: false };
return { pareado: true, conta: k(Z.conta), papel: k(Z.papel), empresas: m(Z.empresas), nome: k(Z.nome), pareadoEm: k(Z.pareadoEm), consultarACadaS: l(Z.consultar_a_cada_s) || f };
}
function I(X, Y) {
var Z = X ? C(X, z(Y)) : null;
return { ligado: !!(Z && Z.ligado === true) };
}
function J(X, Y, Z) { return X ? D(X, z(Y), { ligado: !!(Z && Z.ligado === true) }) : false; }
function K(X) {
var Y = "";
try { Y = X ? k(X.getItem(B)) : ""; } catch (aa) { Y = ""; }
if (/^[0-9a-f]{12}$/.test(Y)) return Y;
var Z = "";
try {
if (a.crypto && a.crypto.getRandomValues) {
var _ = new Uint8Array(6); a.crypto.getRandomValues(_);
for (var $ = 0; $ < _.length; $++) Z += ("0" + _[$].toString(16)).slice(-2);
}
} catch (aa) { Z = ""; }
while (Z.length < 12) Z += Math.floor(Math.random() * 16).toString(16);
Z = Z.slice(0, 12);
try { if (X) X.setItem(B, Z); } catch (aa) {}
return Z;
}
function L(X) { return "OrçaPRO - " + K(X); }
function M(X, Y) { return (X && C(X, A(Y))) || {}; }
function N(X, Y, Z) { return l(M(X, Y)[k(Z)]) | 0; }
function O(X, Y, Z) {
var _ = M(X, Y), $ = k(Z);
_[$] = (l(_[$]) | 0) + 1;
var aa = Object.keys(_);
if (aa.length > 100) aa.slice(0, aa.length - 100).forEach(function (ba) { delete _[ba]; });
if (X) D(X, A(Y), _);
return _[$];
}
function P(X, Y, Z) {
var _ = M(X, Y), $ = k(Z);
if (l(_[$]) > 0) { _[$] = (_[$] | 0) - 1; if (_[$] <= 0) delete _[$]; if (X) D(X, A(Y), _); }
}
function Q(X, Y, Z) {
var _ = M(X, Y), $ = k(Z);
if ($ in _) { delete _[$]; if (X) D(X, A(Y), _); }
}
function R(X, Y) {
Y = Y || {};
if (!X || !X.pareado) return { confirmar: true, perguntarTroca: false };
var Z = function ($) { return m($).map(function (aa) { return k(aa && aa.id); }).sort().join(","); };
var _ = k(X.conta) === k(Y.conta) && k(X.papel) === k(Y.papel) && Z(X.empresas) === Z(Y.empresas);
return { confirmar: true, perguntarTroca: !_, contaAtual: k(X.conta) };
}
function S(X, Y) {
if (!X || typeof X !== "object") return { ok: false, erro: "pacote vazio" };
if (!X.certamepro || typeof X.certamepro !== "object" || Array.isArray(X.certamepro)) return { ok: false, erro: "o pacote da fila não traz o bloco certamepro" };
var Z = m(X.orcamentos);
if (Z.length !== 1 || !Z[0] || !k(Z[0].id)) return { ok: false, erro: "o pacote da fila deve trazer um orçamento só, com id" };
var _ = k(X.certamepro.certame);
if (!_) return { ok: false, erro: "o pacote não trouxe o certame" };
if (Y) {
var $ = Y.config && Y.config.licitacao;
if (!$ || $.certamepro !== true || k($.certame) !== _) return { ok: false, erro: "já existe um orçamento com este id que não é a licitação deste certame; não foi sobrescrito" };
}
var aa = {}; Object.keys(X).forEach(function (ba) { if (ba !== "gestao") aa[ba] = X[ba]; });
return { ok: true, pacote: aa };
}
function T(X, Y) { return { assinatura: k(X), certame: k(Y) }; }
function U(X) {
X = X || {};
var Y = p(X.servico || c);
if (!Y.ok) throw new Error(Y.erro);
var Z = X.storage || null, _ = X.emp;
var $ = Y.url + d;
function aa() { var ia = E(Z, _); return ia ? ia.token : ""; }
function ba(ia) { return n(ia, aa()); }
function ca(ia) {
if (typeof X.log !== "function") return;
var ja = {}; Object.keys(ia).forEach(function (ka) { ja[ka] = typeof ia[ka] === "string" ? ba(ia[ka]) : ia[ka]; });
try { X.log(ja); } catch (ka) {}
}
function da(ia) {
return ia.text().then(function (ja) { try { return JSON.parse(ja); } catch (ka) { return null; } }, function () { return null; });
}
function ea(ia, ja, ka, la, ma) {
var na = { Accept: "application/json" }, oa = "";
if (la) {
oa = aa();
if (!oa) return Promise.resolve({ ok: false, status: 0, corpo: null, decisao: { acao: "reparear", limparToken: false, aviso: "Este OrçaPRO não está conectado ao CertamePRO." } });
na.Authorization = "Bearer " + oa;
}
var pa = { method: ia, headers: na };
if (ia === "POST") { na["Content-Type"] = "application/json"; na["X-Licitacoes"] = "1"; pa.body = JSON.stringify(ka || {}); }
return Promise.resolve().then(function () { return X.fetch($ + ja, pa); }).then(function (qa) {
return da(qa).then(function (ra) {
var sa = qa.headers && qa.headers.get ? qa.headers.get("Retry-After") : null;
var ta = w(qa.status, ra, sa, ma);
ca({ metodo: ia, rota: ja, status: qa.status, acao: ta.acao });
return { ok: qa.status >= 200 && qa.status < 300, status: qa.status, corpo: ra, decisao: ta };
});
}, function (qa) {
var ra = w(0, null, null, ma);
ca({ metodo: ia, rota: ja, status: 0, acao: ra.acao, erro: ba(o(qa && qa.message, 120)) });
return { ok: false, status: 0, corpo: null, decisao: ra };
});
}
function fa(ia) { return /^[A-Za-z0-9_-]{1,64}$/.test(k(ia)) ? encodeURIComponent(k(ia)) : ""; }
function ga() { return Promise.resolve({ ok: false, status: 0, corpo: null, decisao: { acao: "erro", aviso: "Identificador de certame inválido." } }); }
function ha(ia) { return k(ia).replace(/\s/g, "").toUpperCase(); }
return {
base: $,
previa: function (ia) {
var ja = ha(ia);
if (!/^[A-Z0-9]{5}-?[A-Z0-9]{5}$/.test(ja)) return Promise.resolve({ ok: false, status: 0, decisao: { acao: "erro", aviso: "Código de pareamento inválido." } });
return ea("POST", "/parear/previa", { codigo: ja }, false, "previa").then(function (ka) {
if (!ka.ok) return ka;
var la = ka.corpo || {};
ka.previa = { conta: o(la.conta, 120), papel: o(la.papel, 40), todasAsDoUsuario: la.todas_as_do_usuario === true,
empresas: m(la.empresas).map(function (ma) { return { id: ma && ma.id, nome: o(ma && ma.nome, 160) }; }) };
return ka;
});
},
parear: function (ia, ja) {
var ka = ha(ia);
return ea("POST", "/parear", { codigo: ka, aparelho: L(Z) }, false, "parear").then(function (la) {
if (!la.ok) return la;
var ma = la.corpo || {};
if (typeof ma.token !== "string" || ma.token.length < 16) {
la.ok = false; la.decisao = { acao: "erro", aviso: "O CertamePRO devolveu uma conexão sem token. Nada foi guardado." }; return la;
}
var na = ja || {};
var oa = F(Z, _, {
token: ma.token, aparelhoId: ma.aparelho_id, nome: o(ma.nome, 80), usuario: o(ma.usuario, 120),
conta: o(na.conta, 120), papel: o(na.papel, 40), empresas: m(na.empresas),
consultar_a_cada_s: l(ma.consultar_a_cada_s) || f, pareadoEm: new Date().toISOString()
});
la.corpo = null;
if (!oa) { la.ok = false; la.decisao = { acao: "erro", aviso: "Não consegui guardar a conexão neste computador (armazenamento cheio ou bloqueado)." }; }
return la;
});
},
fila: function () {
return ea("GET", "/fila", null, true, "fila").then(function (ia) {
if (!ia.ok) return ia;
var ja = ia.corpo || {};
if (ja.ligado === false) { ia.ok = false; ia.decisao = { acao: "quieto", quieto: true }; return ia; }
ia.itens = m(ja.fila);
ia.consultarACadaS = l(ja.consultar_a_cada_s) || 0;
return ia;
});
},
reservar: function (ia, ja) {
var ka = fa(ia); if (!ka) return ga();
var la = {}; if (k(ja)) la.assinatura = k(ja);
return ea("POST", "/certames/" + ka + "/reservar", la, true, "reservar").then(function (ma) {
if (!ma.ok) return ma;
var na = ma.corpo || {};
ma.reserva = { assinatura: k(na.assinatura), assinaturaAtual: k(na.assinatura_atual), expiraTs: l(na.expira_ts), retomada: na.retomada === true, desatualizada: na.desatualizada === true };
return ma;
});
},
pacote: function (ia) {
var ja = fa(ia); if (!ja) return ga();
return ea("GET", "/certames/" + ja + "/pacote?duas_versoes=1", null, true, "pacote") .then(function (ka) { if (ka.ok) ka.pacote = ka.corpo; return ka; });
},
naoOrcei: function (ia, ja) {
var ka = fa(ia); if (!ka) return ga();
return ea("POST", "/certames/" + ka + "/nao-orcei", { motivo: o(ja, 300) || "nao_orcei" }, true, "nao-orcei");
},
destinoDevolver: function (ia) {
var ja = fa(ia), ka = aa();
if (!ja || !ka) return null;
return { ok: true, url: $ + "/certames/" + ja + "/devolver", host: b, local: false, confiavel: true,
cabecalhos: { Authorization: "Bearer " + ka, "X-Licitacoes": "1" } };
}
};
}
function V(X) {
var Y = X.storage, Z = X.emp, _ = X.cliente, $ = X.pulados || {};
var aa = X.agora || function () { return Date.now(); };
var ba = E(Y, Z);
var ca = ba ? (l(ba.consultar_a_cada_s) || f) : f;
var da = ba ? ba.token : "";
var ea = function (ia) { return n(ia, da); };
var fa = function (ia) {
if (typeof X.log !== "function") return;
var ja = {}; Object.keys(ia).forEach(function (ka) { ja[ka] = typeof ia[ka] === "string" ? ea(ia[ka]) : ia[ka]; });
try { X.log(ja); } catch (ka) {}
};
var ga = function (ia, ja) {
var ka = ja || {}; ka.acao = ia;
return ka;
};
var ha = function (ia, ja) {
var ka = ia.decisao || {};
if (ka.acao === "reparear") { if (ka.limparToken !== false) G(Y, Z); return ga("reparear", { aviso: ka.aviso }); }
return ga(ka.acao, { aviso: ka.aviso, espera_s: ka.espera_s, semContar: ka.semContar === true, quieto: ka.quieto === true });
};
if (!I(Y, Z).ligado) return Promise.resolve(ga("desligado"));
if (!ba) return Promise.resolve(ga("sem-pareamento"));
if (typeof X.pronto === "function" && !X.pronto()) return Promise.resolve(ga("ocupado"));
return _.fila().then(function (ia) {
if (!ia.ok) return ha(ia);
var ja = ia.consultarACadaS || ca;
var ka = ia.itens.filter(function (na) {
if (!na || na.certame_id == null) return false;
var oa = k(na.certame_id) + "|" + k(na.assinatura);
if ($[oa]) return false;
if (N(Y, Z, na.assinatura) >= e) return false;
return true;
});
if (!ka.length) return ga("vazia", { base_s: ja });
var la = function (na, oa) {
if (na >= ka.length || oa >= 4) return Promise.resolve(ga("vazia", { base_s: ja }));
var pa = ka[na], qa = k(pa.certame_id) + "|" + k(pa.assinatura);
var ra = (pa.reservado_por_mim === true || /^pncp:/i.test(k(pa.assinatura))) ? "" : k(pa.assinatura);
return _.reservar(pa.certame_id, ra).then(function (sa) {
if (!sa.ok) {
if (sa.decisao.acao === "pular") { $[qa] = true; return la(na + 1, oa + 1); }
return ha(sa);
}
return ma(pa, qa, sa.reserva);
});
};
var ma = function (na, oa, pa) {
var qa = na.certame_id;
var ra = pa.assinatura || k(na.assinatura);
if (N(Y, Z, ra) >= e) {
$[oa] = true;
return _.naoOrcei(qa, "falhou_" + e + "_vezes").then(function () { return ga("desistiu", { certame_id: qa, assinatura: ra, base_s: ja }); });
}
O(Y, Z, ra);
var sa = function () { P(Y, Z, ra); };
return _.pacote(qa).then(function (ta) {
if (!ta.ok) {
sa();
if (ta.decisao.acao === "pular") { $[oa] = true; return ga("vazia", { base_s: ja }); }
return ha(ta);
}
var ua = { certame_id: qa, codigo: k(na.codigo), assinatura: ra, assinaturaReserva: pa.assinatura,
marca: null, destinoDevolver: _.destinoDevolver(qa) };
var va = ta.pacote && ta.pacote.certamepro ? ta.pacote.certamepro : {};
ua.marca = T(k(va.assinatura) || pa.assinatura || k(na.assinatura), k(va.certame));
return Promise.resolve().then(function () { return X.orcar(ta.pacote, ua); }).then(function (wa) { return wa || { ok: false, erro: "sem resultado" }; }, function (wa) {
return { ok: false, erro: ea(o(wa && wa.message ? wa.message : wa, 200)) };
}).then(function (wa) {
wa.erro = ea(wa.erro);
if (wa.ok) { Q(Y, Z, ra); return ga("devolvido", { certame_id: qa, assinatura: ra, base_s: ja }); }
if (wa.recusar) {
sa(); $[oa] = true;
return _.naoOrcei(qa, wa.recusar).then(function () { return ga("recusado", { certame_id: qa, motivo: k(wa.recusar), base_s: ja }); });
}
var xa = l(wa.status);
if (xa === 409) {
sa(); $[oa] = true;
return ga("nao-aplicado", { certame_id: qa, assinatura: ra, motivo: o(wa.erro, 200), base_s: ja });
}
if (xa === 401) { sa(); G(Y, Z); return ga("reparear", { aviso: w(401, null, null, "devolver").aviso }); }
if (xa === 429 || xa === 503) { sa(); return ga(xa === 429 ? "espera" : "depois", { semContar: true, espera_s: xa === 429 ? w(429, null, wa.retryAfter, "devolver").espera_s : undefined }); }
var ya = N(Y, Z, ra);
fa({ evento: "falha", certame_id: qa, tentativa: ya, erro: o(wa.erro, 160) });
if (ya >= e) {
$[oa] = true;
return _.naoOrcei(qa, "falhou_" + e + "_vezes: " + ea(o(wa.erro, 150))).then(function () { return ga("desistiu", { certame_id: qa, assinatura: ra, base_s: ja }); });
}
return ga("falhou", { certame_id: qa, tentativa: ya, erro: o(wa.erro, 200), base_s: ja });
});
});
};
return la(0, 0);
});
}
var W = {
HOST_OFICIAL: b, BASE_OFICIAL: c, MAX_TENTATIVAS: e, TETO_RESERVA_MS: i,
INTERVALO_PADRAO_S: f, INTERVALO_MIN_S: g, INTERVALO_MAX_S: h,
destinoBase: p, lerFragmento: r, consumirFragmento: u,
decidir: w, proximaEspera: x,
lerPareamento: E, estadoPublico: H, desligar: G,
lerConfig: I, gravarConfig: J,
aparelhoId: K, nomeAparelho: L,
tentativas: N, contarTentativa: O, limparTentativas: Q,
decidirPareamento: R, marca: T, prepararPacote: S, mascarar: n,
criar: U, executarCiclo: V
};
a.LicitacaoFila = W;
if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
