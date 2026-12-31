/*RA:ff1672213cbac2c80a836cb16b2059a7:5f770a7edeed6613faa22bdd12944bb0*/
(function (a) {
"use strict";
var b = {};
var c = 86400000;
b.ESPERA_MS = 280;
function d(G) {
return String(G == null ? "" : G).replace(/&/g, "&amp;").replace(/</g, "&lt;")
.replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function e(G) {
if (a.Util && a.Util.num) return a.Util.num(G);
var H = Number(G); return isFinite(H) ? H : 0;
}
function f(G) {
if (a.Util && a.Util.fmtMoeda) return a.Util.fmtMoeda(G);
return "R$ " + e(G).toFixed(2).replace(".", ",");
}
function g(G) {
if (a.Util && a.Util.fmtPct) return a.Util.fmtPct(G, 1);
return e(G).toFixed(1).replace(".", ",") + "%";
}
function h(G) {
var H = String(G || "").slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
return H ? H[3] + "/" + H[2] + "/" + H[1] : "";
}
function i(G) { var H = new Date(G.getTime()); H.setHours(0, 0, 0, 0); return H; }
function j(G) {
var H = String(G || "").slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(H)) return null;
var I = new Date(H + "T00:00:00");
return isNaN(I.getTime()) ? null : I;
}
b.prazo = function (G, H, I, J) {
if (I === "concluida") return { tipo: "concluida", dias: null, pct: null, texto: "obra concluída" };
var K = j(H);
if (!K) return { tipo: "sem", dias: null, pct: null, texto: "sem previsão de término" };
var L = i(J || new Date());
var M = j(G);
var N = M ? (K - M) / c : 0;
var O = N > 0 ? Math.max(0, Math.round(((L - M) / c) / N * 100)) : null;
var P = Math.ceil((K - L) / c);
var Q = P > 1 ? "faltam " + P + " dias"
: P === 1 ? "falta 1 dia"
: P === 0 ? "termina hoje"
: "vencido há " + (-P) + (P === -1 ? " dia" : " dias");
return { tipo: P < 0 ? "vencido" : "restam", dias: P, pct: O, texto: Q };
};
b.avanco = function (G, H, I) {
var J = e(I);
var K = J === 1 ? "em 1 medição aprovada" : "em " + J + " medições aprovadas";
if (G === null || G === undefined) {
return { tipo: "valor", pct: null, texto: f(H), nota: "medido em valor, sem percentual" };
}
var L = e(G);
if (!J) return { tipo: "nada", pct: 0, texto: "0%", nota: "nenhuma medição aprovada" };
return { tipo: "pct", pct: L, texto: L + "%", nota: K };
};
function k(G) {
if (!G) return null;
if (typeof G === "string") return /^data:image\//.test(G) ? { d: G } : null;
return (G.id || G.remoto || G.d) ? G : null;
}
b.indiceDiarios = function (G) {
var H = {};
(G || []).forEach(function (I) {
if (!I || !I.obraId) return;
if (I.status === "rascunho") return;
var J = String(I.data || "").slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(J)) return;
var K = H[I.obraId] || (H[I.obraId] = { ultimo: "", fotoRef: null, fotoData: "" });
if (J > K.ultimo) K.ultimo = J;
var L = I.fotos || [], M = null;
for (var N = 0; N < L.length && !M; N++) M = k(L[N]);
if (M && J > K.fotoData) { K.fotoRef = M; K.fotoData = J; }
});
return H;
};
b.diario = function (G, H) {
if (!G || !G.ultimo) return { data: "", dias: null, texto: "Nenhum diário finalizado nesta obra" };
var I = Math.round((i(H || new Date()) - j(G.ultimo)) / c);
var J = I === 0 ? "hoje" : I === 1 ? "ontem" : I > 1 ? "há " + I + " dias" : "";
return { data: G.ultimo, dias: I, texto: "Último diário em " + h(G.ultimo) + (J ? ", " + J : "") };
};
b.foto = function (G, H) {
var I = G ? k(G.foto) : null;
if (I) return { ref: I, origem: "capa", data: "" };
if (H && H.fotoRef) return { ref: H.fotoRef, origem: "diario", data: H.fotoData };
return null;
};
b.chaveFoto = function (G) {
if (!G || !G.ref) return "";
var H = G.ref;
return String(H.id || H.remoto || (H.d ? "d:" + H.d.length + ":" + H.d.slice(-32) : ""));
};
b.credito = function (G) {
return (G && G.foto && G.foto.origem === "diario") ? "Foto do diário de " + h(G.foto.data) : "";
};
b.destaque = function (G, H) {
G = G || [];
var I;
if (H) for (I = 0; I < G.length; I++) if (G[I] && G[I].id === H) return H;
for (I = 0; I < G.length; I++) if (G[I] && G[I].status === "andamento") return G[I].id;
return G.length && G[0] ? G[0].id : "";
};
b.montar = function (G, H) {
H = H || {};
var I = H.diario || null;
return {
id: G.id,
nome: G.nome || "Obra sem nome",
status: G.status || "",
statusRot: H.statusRot || "",
faseRot: H.faseRot || "",
tipoRot: H.tipoRot || "",
cliente: H.clienteNome || "",
local: G.local || "",
valor: e(G.valor),
avanco: b.avanco(H.avancoPct, H.medidoValor, H.aprovadas),
prazo: b.prazo(G.inicio, H.fim, G.status, H.hoje),
diario: b.diario(I, H.hoje),
foto: b.foto(G, I),
portal: !!G.portalUser
};
};
function l(G, H, I, J) {
return "<div><dt>" + G + "</dt>" +
"<dd" + (J ? ' class="' + J + '"' : "") + ">" + d(H) + "</dd>" +
(I ? '<dd class="ov-nota">' + d(I) + "</dd>" : "") + "</div>";
}
function m(G) {
var H = G.tipo === "vencido" ? "ov-alerta" : "";
if (G.pct !== null) return l('<i class="ov-sw ov-sw-hoje"></i>Calendário', G.pct + "%", G.texto, H);
if (G.tipo === "concluida") return l("Calendário", "Concluída", "", "");
if (G.tipo === "sem") return l("Calendário", "—", "sem previsão de término", "");
return l("Calendário", G.texto, "sem data de início", H);
}
function n(G) {
return (G.avanco.pct !== null && G.avanco.pct > 0) || G.prazo.pct !== null;
}
function o(G) {
if (!n(G)) return "";
var H = G.avanco.pct !== null ? Math.max(0, Math.min(100, G.avanco.pct)) : null;
var I = G.prazo.pct !== null ? Math.max(0, Math.min(100, G.prazo.pct)) : null;
var J = [];
if (H !== null) J.push("medido " + G.avanco.pct + "%");
if (I !== null) J.push(G.prazo.pct + "% do prazo decorrido");
return '<div class="ov-trena" role="img" aria-label="' + d(J.join(", ")) + '">' +
(H !== null ? '<span class="ov-trena-med" style="width:' + H + '%"></span>' : "") +
(I !== null ? '<span class="ov-trena-hoje" style="left:' + I + '%"></span>' : "") +
"</div>";
}
function p(G, H) {
var I = [];
if (G.statusRot) I.push('<span class="ov-st" data-st="' + d(G.status) + '">' + d(G.statusRot) + "</span>");
if (G.faseRot) I.push("<span>Fase: " + d(G.faseRot) + "</span>");
if (G.tipoRot) I.push("<span>" + d(G.tipoRot) + "</span>");
var J = [];
if (G.cliente) J.push("<span>" + d(G.cliente) + "</span>");
if (G.local) J.push("<span>" + d(G.local) + "</span>");
return (I.length ? '<p class="ov-linha1">' + I.join("") + "</p>" : "") +
'<h2 class="ov-nome"' + (H ? ' id="' + H + '"' : "") + ">" + d(G.nome) + "</h2>" +
(J.length ? '<p class="ov-onde">' + J.join("") + "</p>" : "");
}
b.numerosHtml = function (G) {
return '<dl class="ov-numeros">' +
l("Contrato", G.valor > 0 ? f(G.valor) : "—", G.valor > 0 ? "" : "valor do contrato não cadastrado", "") +
l((n(G) && G.avanco.pct !== null ? '<i class="ov-sw ov-sw-med"></i>' : "") + "Medido", G.avanco.texto, G.avanco.nota, "") +
m(G.prazo) +
"</dl>" +
o(G) +
'<p class="ov-diario">' + d(G.diario.texto) + "</p>";
};
b.ABAS = [
{ id: "resumo", rot: "Resumo" },
{ id: "mapa", rot: "Mapa", dica: "O mapa é do Google: abrir esta aba envia o endereço da obra ao Google Maps (Política de Privacidade, item 4.11)" },
{ id: "diario", rot: "Diário" },
{ id: "medicoes", rot: "Medições" },
{ id: "cronograma", rot: "Cronograma" },
{ id: "fotos", rot: "Fotos" },
{ id: "documentos", rot: "Documentos" }
];
function q(G) {
if (!G) return b.ABAS.slice();
return b.ABAS.filter(function (H) { return G.indexOf(H.id) >= 0; });
}
b.texto = function (G, H) {
var I = q(H && H.abas).filter(function (J) {
return J.id === "mapa" || J.id === "diario" || J.id === "medicoes" || J.id === "cronograma" || J.id === "fotos";
});
return p(G) +
b.numerosHtml(G) +
'<div class="ov-acoes">' +
'<button type="button" class="btn primary" data-gacao="ov-ficha" data-id="' + d(G.id) + '" data-aba="resumo">Abrir obra</button>' +
'<button type="button" class="btn ov-sec" data-gacao="portal-obra" data-id="' + d(G.id) + '">Portal do cliente' + (G.portal ? " ✓" : "") + "</button>" +
"</div>" +
(I.length ? '<div class="ov-atalhos" role="group" aria-label="Ver na ficha da obra">' +
I.map(function (J) {
return '<button type="button" class="ov-chip" data-gacao="ov-ficha" data-id="' + d(G.id) + '" data-aba="' + J.id + '"' + (J.dica ? ' title="' + d(J.dica) + '"' : "") + ">" + d(J.rot) + "</button>";
}).join("") + "</div>" : "");
};
b.urlMapa = function (G, H) {
var I = String(G == null ? "" : G).trim();
if (!I) return "";
return "https://maps.google.com/maps?q=" + encodeURIComponent(I) + "&z=16&t=" + (H ? "k" : "m") + "&output=embed";
};
b.linkMapa = function (G) {
var H = String(G == null ? "" : G).trim();
return H ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(H) : "";
};
function r(G, H) { return G.data < H.data ? 1 : G.data > H.data ? -1 : 0; }
b.diariosDaObra = function (G, H, I) {
var J = [];
(G || []).forEach(function (K) {
if (!K || K.obraId !== H) return;
var L = 0;
if (typeof K.efetivo === "number") L = K.efetivo;
else (K.efetivo || []).forEach(function (M) { L += e(M && M.qtd); });
J.push({
id: K.id, data: String(K.data || "").slice(0, 10), status: K.status || "",
rascunho: K.status === "rascunho",
atividades: String(K.atividades || "").replace(/\s+/g, " ").trim(),
efetivo: L, fotos: (K.fotos || []).length
});
});
J.sort(r);
return J.slice(0, I || 8);
};
b.medicoesDaObra = function (G, H, I) {
var J = [];
(G || []).forEach(function (K) {
if (!K || K.obraId !== H) return;
J.push({
id: K.id, numero: K.numero == null ? "" : String(K.numero), data: String(K.data || "").slice(0, 10),
status: K.status || "", percentual: (K.percentual == null || K.percentual === "") ? null : e(K.percentual),
valor: e(K.valor)
});
});
J.sort(r);
return J.slice(0, I || 10);
};
b.FONTE_RESGATE = "RA Gestão de Obras";
b.fotosDaObra = function (G, H, I) {
var J = [], K = {};
function L(N, O, P, Q) {
if (!N) return;
var R = { ref: N, data: O || "", origem: P };
if (Q) R.fonte = Q;
var S = b.chaveFoto(R);
if (!S || K[S]) return;
K[S] = 1; J.push(R);
}
L(G ? k(G.foto) : null, "", "capa");
var M = (H || []).filter(function (N) { return N && G && N.obraId === G.id && N.status !== "rascunho"; })
.map(function (N) { return { data: String(N.data || "").slice(0, 10), fotos: N.fotos || [], origem: "diario" }; });
((G && G.album) || []).forEach(function (N) {
if (N) M.push({ data: String(N.data || "").slice(0, 10), fotos: [N], origem: "album", fonte: N.fonte || "" });
});
M.sort(r);
M.forEach(function (N) { N.fotos.forEach(function (O) { L(k(O), N.data, N.origem, N.fonte); }); });
return J.slice(0, I || 24);
};
b.lerManifesto = function (G) {
var H = G;
if (typeof H === "string") { try { H = JSON.parse(H); } catch (J) { return null; } }
if (!H || typeof H !== "object") return null;
var I = Array.isArray(H) ? H : H.fotos;
if (!Array.isArray(I)) return null;
return {
origem: String(H.origem || ""),
fotos: I.filter(Boolean).map(function (J) {
return { arquivo: String(J.arquivo || ""), data: String(J.dataRegistro || "").slice(0, 10), leg: String(J.legenda || ""),
sha: String(J.sha256 || "").toLowerCase(), bytes: e(J.bytes), idErp: String(J.idRegistroProducaoErp || "") };
})
};
};
b.planoResgate = function (G, H, I) {
var J = { entram: [], repetidas: [], jaNoAlbum: [], semArquivo: [], divergentes: [], semData: [] };
if (!G || !G.fotos) return J;
var K = {}, L = {}, M = {};
(H || []).forEach(function (N) { if (N && N.nome) K[String(N.nome).toLowerCase()] = N; });
(I || []).forEach(function (N) { if (N && N.sha) L[String(N.sha).toLowerCase()] = 1; });
G.fotos.forEach(function (N) {
var O = K[String(N.arquivo).toLowerCase()];
if (!O) { J.semArquivo.push(N); return; }
if (!N.sha || String(O.sha || "").toLowerCase() !== N.sha) { J.divergentes.push(N); return; }
if (!/^\d{4}-\d{2}-\d{2}$/.test(N.data)) { J.semData.push(N); return; }
if (L[N.sha]) { J.jaNoAlbum.push(N); return; }
if (M[N.sha]) { J.repetidas.push(N); return; }
M[N.sha] = 1; J.entram.push(N);
});
return J;
};
b.resumoResgate = function (G) {
function H(M) { return M.slice(0, 4).map(function (N) { return N.arquivo; }).join(", ") + (M.length > 4 ? "…" : ""); }
var I = G.entram.length, J = [];
if (I) {
var K = {}, L = [];
G.entram.forEach(function (M) { if (!K[M.data]) { K[M.data] = 0; L.push(M.data); } K[M.data]++; });
L.sort();
J.push(I + (I === 1 ? " foto entra" : " fotos entram") + " no álbum da obra, cada uma com a data original: " +
L.map(function (M) { return h(M) + " (" + K[M] + ")"; }).join(", ") + ".");
} else J.push("Nenhuma foto nova para trazer.");
if (G.jaNoAlbum.length) J.push(G.jaNoAlbum.length + (G.jaNoAlbum.length === 1 ? " já está no álbum e fica como está." : " já estão no álbum e ficam como estão."));
if (G.repetidas.length) J.push(G.repetidas.length + " é a mesma imagem de outra da lista (estava em dois registros) e entra uma vez só: " + H(G.repetidas) + ".");
if (G.divergentes.length) J.push("⚠ " + G.divergentes.length + " não conferem com o manifesto (o arquivo não é o que foi copiado) e ficam de fora: " + H(G.divergentes) + ".");
if (G.semArquivo.length) J.push("⚠ " + G.semArquivo.length + " estão no manifesto mas não foram escolhidas: " + H(G.semArquivo) + ".");
if (G.semData.length) J.push("⚠ " + G.semData.length + " sem data no manifesto ficam de fora: " + H(G.semData) + ".");
return J;
};
function s(G, H) {
return '<div class="ov-vazio"><p>' + d(G) + "</p>" + (H || "") + "</div>";
}
function t(G, H) {
return H ? "<div><dt>" + d(G) + "</dt><dd>" + d(H) + "</dd></div>" : "";
}
function u(G) {
var H = e(G);
return H > 0 ? (a.Util && a.Util.fmtNum ? a.Util.fmtNum(H, 2) : String(H)) + " m²" : "";
}
var v = { valor: 1, vp: 1, va: 1, VP: 1, VA: 1, emValor: 1, valorForaDaBase: 1, valorBase: 1,
ont: 1, vpr: 1, ontCusto: 1, vpCusto: 1, vaCusto: 1, cr: 1, crApropriado: 1, crNaoApropriado: 1, crCaixa: 1,
comprometido: 1, exposicao: 1, vc: 1, ent: 1, vnt: 1, ept: 1, valorVendaSemCusto: 1 };
function w(G) { return String(G).replace(/R\$\s?-?\d[\d.]*(?:,\d+)?/g, "R$ —"); }
b.cronoSemDinheiro = function (G) {
function H(J, K) {
if (typeof J === "string") return w(J);
if (J === null || typeof J !== "object") return J;
if (Object.prototype.toString.call(J) === "[object Array]") return J.map(function (N) { return H(N, K); });
var L = {}, M;
for (M in J) {
if (!Object.prototype.hasOwnProperty.call(J, M)) continue;
L[M] = (v[M] === 1 && !(M === "valor" && K === "idp")) ? null : H(J[M], M);
}
return L;
}
var I = H(G, "");
if (I && typeof I === "object") I.semDinheiro = true;
return I;
};
function x(G) { return ("0" + G).slice(-2); }
function y(G) {
if (!G) return "";
var H = new Date(G);
return isNaN(H.getTime()) ? "" : x(H.getDate()) + "/" + x(H.getMonth() + 1) + "/" + H.getFullYear();
}
function z(G) {
if (G == null || !isFinite(Number(G))) return "—";
if (a.Util && a.Util.fmtPct) return a.Util.fmtPct(Number(G), 1);
return (Math.round(Number(G) * 10) / 10).toFixed(1).replace(".", ",") + "%";
}
function A(G) { G = String(G == null ? "" : G); return G.charAt(0).toUpperCase() + G.slice(1); }
b.cronoReservaHtml = function (G, H) {
var I = (G && G.kpis) || {}, J = [];
function K(L, M) { if (L) J.push("<div><dt>" + d(L) + "</dt><dd>" + d(M) + "</dd></div>"); }
[I.executadoOrcamento, I.portal, I.medido, I.previstoNaData].forEach(function (L) { if (L) K(L.rotulo, z(L.pct)); });
if (I.idp && I.idp.valor != null && isFinite(Number(I.idp.valor))) {
K("IDP" + (I.idp.rotulo ? " (" + I.idp.rotulo + ")" : ""), a.Util && a.Util.fmtNum ? a.Util.fmtNum(Number(I.idp.valor), 2) : String(I.idp.valor));
}
return '<p class="ov-crono-aviso">' + d(H
? "O desenho do painel falhou (" + H + ") — os números abaixo são os do painel, sem a curva e sem a tabela. Atualize o app; se continuar, avise o suporte."
: "O desenho do painel (js/cronoexecui.js) não carregou — atualize o app. Os números abaixo são os do painel, sem a curva e sem a tabela.") + "</p>" +
'<dl class="ov-crono-kpis">' + J.join("") + "</dl>";
};
b.CSS_CRONO =
".ov-crono-cab{display:flex;flex-wrap:wrap;gap:4px 22px;margin:0 0 14px}" +
".ov-crono-cab p{margin:0;font-size:var(--t-peq,13px);color:var(--ov-fraco,#b9c9d9)}" +
".ov-crono-cab b{color:var(--ov-texto,#fff);font-weight:var(--p-medio,500)}" +
".ov-ficha .ov-papel{background:#fff;color:#0a1d39;border-radius:var(--raio-lg,14px);padding:16px 18px;color-scheme:light;overflow-x:auto;" +
"--navy:#0a1d39;--navy-2:#142d52;--aco:#1463c6;--aco-claro:#3a88ff;--verde:#00753a;--verde-claro:#009c46;--vermelho:#b3261e;--amarelo:#7d5b00;" +
"--bg:#f5f8fb;--surface:#fff;--surface-2:#f1f5f9;--surface-3:#e6edf5;--linha:#d4dfea;--linha-forte:#7889a3;--texto:#0a1d39;--texto-fraco:#44546a;" +
"--faixa-sub:#f6f9fc;--tot-fundo:#0a1d39}" +
".ov-ficha .ov-papel h1,.ov-ficha .ov-papel h2,.ov-ficha .ov-papel h3,.ov-ficha .ov-papel h4{color:#0a1d39}" +
".ov-ficha .ov-papel .muted,.ov-ficha .ov-papel small{color:#44546a}" +
".ov-crono-kpis{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px 22px;margin:10px 0 0}" +
".ov-crono-kpis dt{font-size:12px;color:var(--texto-fraco,#44546a)}" +
".ov-crono-kpis dd{margin:2px 0 0;font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}" +
".ov-crono-aviso{margin:0;font-size:12.5px;color:#6b4200;background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.4);border-radius:8px;padding:6px 10px}" +
".ov-vinc{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:4px}" +
".ov-vinc label{flex-basis:100%;font-size:var(--t-peq,13px);color:var(--ov-fraco,#b9c9d9)}" +
".ov-vinc select{min-width:min(100%,340px);max-width:100%;min-height:40px}";
var B = { modulos: 1, "sem-obra": 1, "sem-orcamento": 1, "sem-etapas": 1, "sem-valores": 1,
"plano-invalido": 1, "corte-invalido": 1, "sem-realizado": 1, falha: 1 };
function C(G, H, I, J, K) {
return '<button type="button" class="btn ' + (J ? "primary" : "ov-sec") + '" data-gacao="' + G + '" data-id="' + d(H) + '"' +
(K ? ' title="' + d(K) + '"' : "") + ">" + d(I) + "</button>";
}
function D(G, H) {
if (!G.podeVincular) return '<p class="ov-nota">' + d("Quem pode editar o cadastro desta obra vincula o orçamento a ela.") + "</p>";
var I = G.opcoes || [];
if (!I.length) {
return '<p class="ov-nota">' + d("Nenhum orçamento cadastrado ainda — crie o orçamento desta obra e volte aqui para vinculá-lo.") + "</p>" +
(G.podeOrcamentos ? '<div class="ov-mais"><button type="button" class="ov-chip" data-gacao="ov-ir" data-mod="orcamentos" data-id="' + d(H) + '">Ir para Orçamentos</button></div>' : "");
}
return '<div class="ov-vinc"><label for="ov-vinc-orc">Orçamento desta obra (nome · número · estado)</label>' +
'<select id="ov-vinc-orc"><option value="">— escolha o orçamento —</option>' + I.map(function (J) {
return '<option value="' + d(J.id) + '">' + d(J.rot + (J.obra ? " — já ligado a: " + J.obra : "")) + "</option>";
}).join("") + "</select>" +
'<button type="button" class="btn primary" data-gacao="cronobra-vincular" data-id="' + d(H) + '" data-sel="ov-vinc-orc">Vincular orçamento</button></div>';
}
function E(G) {
var H = G.crono || {}, I = H.obraId || (G.m && G.m.id) || "";
var J = "<style>" + b.CSS_CRONO + "</style>";
if (H.estado === "sem-orcamento") {
return J + '<div class="ov-vazio"><p>' + d("Esta obra não tem orçamento vinculado — o cronograma da obra mede o avanço (previsto × realizado) contra o orçamento dela.") + "</p>" + D(H, I) + "</div>";
}
if (H.estado === "orcamento-sumiu") {
if (H.bloqueioVinculo) return J + '<div class="ov-vazio"><p>' + d("O orçamento ligado a esta obra não foi encontrado neste aparelho — pode ter sido excluído, ou ainda não chegou pela sincronização.") + '</p><p class="ov-crono-aviso">' + d(H.bloqueioVinculo) + "</p></div>";
return J + '<div class="ov-vazio"><p>' + d("O orçamento ligado a esta obra não foi encontrado neste aparelho — pode ter sido excluído, ou ainda não chegou pela sincronização. Se foi excluído, vincule o orçamento certo:") + "</p>" + D(H, I) + "</div>";
}
if (H.estado === "sem-motor") return s("O planejamento da obra não carregou neste aparelho (js/cronoplan.js) — atualize o app. Nada foi calculado.");
if (H.estado !== "painel") return s("Não consegui montar o cronograma desta obra agora — feche a ficha e abra de novo; se continuar, avise o suporte.");
var K = H.dados || {};
var L = H.podeOrcamentos ? '<div class="ov-mais">' + C("cronobra-orc", I, "Abrir cronograma no orçamento", false, "Abre o orçamento da obra na aba Cronograma") + "</div>" : "";
var M = G.CronoExecUI || a.CronoExecUI || null, N = null, O = "";
if (H.pr && M && typeof M.painelPR === "function") {
try { N = M.painelPR(H.pr, { compacto: true, semNomeObra: true }); } catch (Q) { N = null; O = String((Q && Q.message) || Q); }
if (N) return J + '<div class="ov-papel">' + N + "</div>" + L;
}
var P = '<div class="ov-crono-cab">' + (H.orcRot ? "<p>Orçamento: <b>" + d(H.orcRot) + "</b></p>" : "") + "<p>" +
(H.base
? "Linha de base <b>v" + d(H.base.versao) + "</b>" + (y(H.base.criadaEm) ? ", congelada em " + d(y(H.base.criadaEm)) : "")
: d("Sem linha de base: o previsto é o do plano atual e muda a cada edição — o IDP só aparece depois de congelar.")) + "</p></div>";
if (K.erro && B[K.estado]) return J + P + '<div class="ov-vazio"><p>' + d(A(K.erro)) + "</p></div>" + L;
return J + P + '<div class="ov-papel">' + b.cronoReservaHtml(K, O) + "</div>" + L;
}
b.corpoAba = function (G) {
var H = G.m, I = G.obra || {}, J = d(H.id), K = G.aba || "resumo";
if (K === "cronograma") return E(G);
var L = '<button type="button" class="btn ov-sec" data-gopen="obras:' + J + '">Editar cadastro</button>';
if (K === "mapa") {
var M = b.urlMapa(I.local, G.mapa === "satelite");
if (!M) return s("Cadastre o endereço da obra para ver onde ela fica no mapa.", L);
if (G.online === false) return s("Sem internet agora — o mapa aparece quando a conexão voltar.");
return '<div class="ov-mapa">' +
'<div class="ov-mapa-barra"><div class="ov-seg" role="group" aria-label="Tipo de mapa">' +
'<button type="button" class="ov-chip' + (G.mapa === "satelite" ? "" : " on") + '" data-gacao="ov-mapa-tipo" data-tipo="mapa" aria-pressed="' + (G.mapa === "satelite" ? "false" : "true") + '">Mapa</button>' +
'<button type="button" class="ov-chip' + (G.mapa === "satelite" ? " on" : "") + '" data-gacao="ov-mapa-tipo" data-tipo="satelite" aria-pressed="' + (G.mapa === "satelite" ? "true" : "false") + '">Satélite</button>' +
"</div>" +
'<a class="ov-link" href="' + d(b.linkMapa(I.local)) + '" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a></div>' +
'<p class="ov-nota ov-aviso-mapa">O mapa é do Google: ao abrir esta aba, o endereço cadastrado — ' + d(I.local) +
" — vai ao Google Maps (Política de Privacidade, item 4.11).</p>" +
'<iframe class="ov-mapa-frame' + (G.mapa === "satelite" ? " satelite" : "") + '" src="' + d(M) + '" title="Mapa da obra: ' + d(I.local) + '" loading="lazy" referrerpolicy="no-referrer"></iframe></div>';
}
if (K === "diario") {
var N = G.diarios || [];
if (!N.length) return s("Nenhum diário nesta obra ainda.");
return '<div class="ov-lista">' + N.map(function (U) {
return '<button type="button" class="ov-linha" data-gopen="rdo:' + d(U.id) + '">' +
'<span class="ov-linha-data">' + d(h(U.data) || "sem data") + "</span>" +
'<span class="ov-linha-corpo"><b>' + d(U.atividades || "Sem atividades descritas") + "</b>" +
"<small>" + (U.rascunho ? '<i class="ov-marca">Rascunho — esperando conferência</i>' : "Finalizado") +
(U.efetivo ? " · " + U.efetivo + (U.efetivo === 1 ? " pessoa" : " pessoas") : "") +
(U.fotos ? " · " + U.fotos + (U.fotos === 1 ? " foto" : " fotos") : "") + "</small></span></button>";
}).join("") + "</div>" +
'<div class="ov-mais"><button type="button" class="ov-chip" data-gacao="ov-ir" data-mod="rdo" data-id="' + J + '">Ver todos no Diário</button></div>';
}
if (K === "medicoes") {
var O = G.medicoes || [];
if (!O.length) return s("Nenhuma medição nesta obra ainda.");
return '<div class="ov-lista">' + O.map(function (U) {
var V = U.percentual !== null
? "<b>" + d(g(U.percentual)) + "</b>" + (U.valor > 0 ? "<small>" + d(f(U.valor)) + "</small>" : "")
: "<b>" + d(f(U.valor)) + "</b>";
return '<button type="button" class="ov-linha" data-gopen="medicoes:' + d(U.id) + '">' +
'<span class="ov-linha-data">' + d(h(U.data) || "sem data") + "</span>" +
'<span class="ov-linha-corpo"><b>Medição ' + d(U.numero || "") + "</b>" +
'<small><span class="ov-st" data-st="' + d(U.status) + '">' + d(U.statusRot || U.status || "") + "</span></small></span>" +
'<span class="ov-linha-num">' + V + "</span></button>";
}).join("") + "</div>" +
'<div class="ov-mais"><button type="button" class="ov-chip" data-gacao="ov-ir" data-mod="medicoes" data-id="' + J + '">Ver todas em Medições</button></div>';
}
if (K === "fotos") {
var P = G.fotos || [];
var Q = /^erp-/.test(String(H.id)) ? '<button type="button" class="ov-chip" data-gacao="ov-resgate" data-id="' + J + '" title="Escolha as fotos resgatadas do sistema antigo e o manifesto.json da mesma pasta">Trazer fotos do RA Gestão de Obras</button>' : "";
if (!P.length) return s("Nenhuma foto nesta obra ainda — elas chegam pela capa da obra e pelos diários.", Q);
return '<div class="ov-galeria">' + P.map(function (U, V) {
var W = U.origem === "capa" ? "Capa da obra" : U.origem === "album" ? (U.fonte || "Álbum da obra") + " · " + h(U.data) : "Diário de " + h(U.data);
return '<button type="button" class="ov-thumb" data-gacao="ov-foto-cena" data-i="' + V + '" title="Pôr esta foto no fundo">' +
'<img data-ov-thumb="' + V + '" alt="' + d(W) + '"><span>' + d(W) + "</span></button>";
}).join("") + "</div>" +
'<div class="ov-mais">' + Q + '<button type="button" class="ov-chip" data-gacao="ov-ir" data-mod="galeria" data-id="' + J + '">Ver na Galeria</button></div>';
}
if (K === "documentos") {
var R = G.documentos || [];
var S = '<button type="button" class="btn ov-sec" data-gacao="docs-obra" data-id="' + J + '">Gerenciar documentos</button>' +
' <button type="button" class="ov-chip" data-gacao="ov-ir" data-mod="documentos" data-id="' + J + '">Arquivo da obra (PDF e assinaturas)</button>';
if (!R.length) return s("Nenhum documento cadastrado — ART/RRT, alvará, apólice e o que o cliente vê no Portal.", S);
return '<div class="ov-lista">' + R.map(function (U) {
return '<div class="ov-linha ov-linha-fixa"><span class="ov-linha-corpo"><b>' + d(U.nome || "Documento") + "</b>" +
"<small>" + d([U.tipo, U.numero ? "nº " + U.numero : "", U.emissao ? "emitido em " + h(U.emissao) : ""].filter(Boolean).join(" · ")) + "</small></span></div>";
}).join("") + "</div>" + '<div class="ov-mais">' + S + "</div>";
}
var T = t("Endereço", I.local) +
t("Início", I.inicio ? h(I.inicio) : "") +
t("Previsão de término", I.termino ? h(I.termino) : "") +
t("Área construída", u(I.areaConstruida)) +
t("Área do terreno", u(I.areaTerreno)) +
t("Entrega de materiais", I.enderecoEntrega && I.enderecoEntrega !== I.local ? I.enderecoEntrega : "") +
t("Observações", I.obs);
return '<div class="ov-resumo">' + b.numerosHtml(H) + "</div>" +
(T ? '<dl class="ov-dados">' + T + "</dl>" : "");
};
b.fichaHtml = function (G) {
var H = G.m, I = d(H.id), J = q(G.abas), K = G.aba || "resumo";
if (!J.some(function (L) { return L.id === K; })) K = "resumo";
G.aba = K;
return '<section class="ov-ficha" style="display:none" data-ov-ficha data-ov-id="' + I + '" role="dialog" aria-labelledby="ov-ficha-tit">' +
'<header class="ov-ficha-cab"><div class="ov-ficha-tit">' + p(H, "ov-ficha-tit") + "</div>" +
'<button type="button" class="ov-ficha-fechar" data-gacao="ov-ficha-fechar" title="Voltar para as obras (Esc)">Voltar às obras</button></header>' +
'<nav class="ov-abas" role="tablist" aria-label="Dados da obra">' + J.map(function (L) {
var M = L.id === K;
return '<button type="button" role="tab" class="ov-aba' + (M ? " on" : "") + '" aria-selected="' + (M ? "true" : "false") + '" data-gacao="ov-aba" data-aba="' + L.id + '"' + (L.dica ? ' title="' + d(L.dica) + '"' : "") + ">" + d(L.rot) + "</button>";
}).join("") + "</nav>" +
'<div class="ov-ficha-corpo" role="tabpanel" data-ov-corpo>' + b.corpoAba(G) + "</div>" +
'<footer class="ov-ficha-rodape">' +
(G.podeExcluir ? '<button type="button" class="btn ov-sec ov-perigo" data-gacao="excluir-obra" data-id="' + I + '" title="Excluir esta obra (pede confirmação)">Excluir obra</button>' : "") +
'<span class="ov-rodape-vao"></span>' +
(H.portal ? '<button type="button" class="btn ov-sec" data-gacao="aviso-semanal" data-id="' + I + '" title="Gera o resumo da semana pronto para mandar ao cliente">Aviso semanal</button>' : "") +
(G.ativos ? '<button type="button" class="btn ov-sec" data-gacao="atv-abrir" data-id="' + I + '" title="O que foi instalado, de quem veio e até quando tem garantia">Equipamentos e garantias</button>' : "") +
'<button type="button" class="btn ov-sec" data-gopen="obras:' + I + '">Editar cadastro</button>' +
'<button type="button" class="btn primary" data-gacao="portal-obra" data-id="' + I + '">Portal do cliente' + (H.portal ? " ✓" : "") + "</button>" +
"</footer></section>";
};
var F = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
'<rect class="ov-marca-fundo" x="4" y="4" width="92" height="92" rx="22"/>' +
'<g transform="translate(50 50) scale(.142) translate(-256 -256)">' +
'<path class="ov-b1" d="M188.2 327.8 110.8 366.5V491L188.2 452.3Z"/>' +
'<path class="ov-b2" d="M294.7 177.1 217.3 215.8V437.7L294.7 399Z"/>' +
'<path class="ov-b3" d="M401.2 345.8V21L323.8 59.7V384.5Z"/></g></svg>';
b.MARCA = F;
b.card = function (G, H) {
var I = d(G.id), J = d(G.nome || "Obra sem nome");
return '<div class="card orc-card ov-card' + (G.foto ? " com-foto" : "") + (H ? " em-cena" : "") + '"' +
' data-gacao="ov-ficha" data-id="' + I + '" data-aba="resumo" data-ov="' + I + '" tabindex="0" aria-label="' + J + ': abrir a obra">' +
(G.foto ? '<div class="obra-capa"><img data-obrafoto="' + I + '" alt=""></div>'
: '<div class="obra-capa sem-foto">' + F + "</div>") +
"<h3>" + J + "</h3></div>";
};
b.fila = function (G) {
function H(I, J, K) {
return '<button type="button" class="ov-seta ' + I + '" style="display:none" data-gacao="ov-rolar" data-dir="' + J + '" aria-label="' + K + '" title="' + K + '">' + F + "</button>";
}
return '<div class="ov-fila" data-ov-fila>' + H("esq", "-1", "Obras anteriores") +
'<div class="grid-cards ov-grade" aria-label="Obras">' + (G || "") + "</div>" +
H("dir", "1", "Próximas obras") + "</div>";
};
b.setas = function (G, H, I) {
var J = e(G), K = e(H), L = e(I);
return { esq: J > 4, dir: J + L < K - 4 };
};
b.passo = function (G, H, I) {
var J = e(H) + e(I);
if (J <= 0) return 0;
return Math.max(1, Math.floor((e(G) + e(I)) / J) - 1) * J;
};
b.MOVIMENTOS = ["aproxima", "direita", "sobe", "afasta", "diagonal"];
b.TROCA_MS = 1000;
b.movimentoLigado = function (G, H) {
return H === "sempre" || !G;
};
b.movimento = function (G) {
var H = String(G == null ? "" : G), I = 0;
for (var J = 0; J < H.length; J++) I = (I * 31 + H.charCodeAt(J)) % 2147483647;
return b.MOVIMENTOS[I % b.MOVIMENTOS.length];
};
b.direcao = function (G, H, I) {
G = G || [];
var J = G.indexOf(H), K = G.indexOf(I);
if (J < 0 || K < 0 || J === K) return "";
return K > J ? "direita" : "esquerda";
};
b.cenario = function (G) {
return '<div class="ov-cenario' + (G.foto ? "" : " sem-foto") + '" style="display:none" data-ov-cenario aria-hidden="true">' +
'<div class="ov-camada"><img class="ov-img" alt=""></div>' +
'<div class="ov-camada"><img class="ov-img" alt=""></div>' +
'<div class="ov-veu"></div>' +
"</div>" +
'<div class="ov-aura" style="display:none" aria-hidden="true"><img alt=""></div>';
};
b.palco = function (G, H) {
return '<section class="ov-palco" style="display:none" data-ov-palco data-ov-id="' + d(G.id) + '" aria-label="Obra em destaque">' +
'<div class="ov-texto" data-ov-texto>' + b.texto(G, H) + "</div>" +
'<p class="ov-credito" data-ov-credito></p>' +
"</section>";
};
a.ObraVitrine = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
