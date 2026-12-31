/*RA:b7bb6aa2e8a6529a0e53abd767ee196f:3e9fb5743c9596f80a3aeb664ba81dd7*/
(function (a) {
"use strict";
function b(C, D) {
if (a[C]) return a[C];
if (typeof require === "function") { try { return require(D); } catch (E) { } }
return null;
}
function c() { return b("BimCad", "./bimcad.js"); }
function d() { return b("ArqCad", "./arqcad.js"); }
function e() { return b("ArqPranchasUI", "./arqpranchasui.js"); }
function f(C) { return Array.isArray(C) ? C : []; }
function g(C) { return C == null ? "" : String(C); }
var h = "DWG só no app instalado; o DXF abre no AutoCAD (Salvar como → DWG).";
var i = "Instalar as penas no AutoCAD só funciona no app instalado; copie o .ctb do ZIP para a pasta Plot Styles (comando STYLESMANAGER no AutoCAD).";
function j() { return typeof a.fetch === "function" ? a.fetch.bind(a) : null; }
function k(C, D, E, F) {
return new Promise(function (G, H) {
var I = setTimeout(function () { H(new Error("prazo")); }, F);
C(D, E).then(function (J) { clearTimeout(I); G(J); }, function (J) { clearTimeout(I); H(J); });
});
}
function l(C, D) { try { if (a.UI && a.UI.toast) a.UI.toast(C, D || "info"); } catch (E) { } }
function m(C, D, E) {
var F = a.document; if (!F) return false;
if (a.TesteModulo && a.TesteModulo.marcarArquivo) { var G = a.TesteModulo.marcarArquivo(C, D, E, ""); if (!G) return false; C = G.nome; D = G.dados; }
try { var H = URL.createObjectURL(new Blob([D], { type: E })), I = F.createElement("a"); I.href = H; I.download = C; F.body.appendChild(I); I.click(); I.remove(); setTimeout(function () { URL.revokeObjectURL(H); }, 5000); return true; } catch (J) { return false; }
}
function n(C) {
C = C || "bcad";
return '<label style="display:block"><input type="checkbox" data-' + C + '-out="cad"> Arquivo CAD único (ZIP: DXF com um layout por folha + CTB das penas)</label>' +
'<label style="display:block"><input type="checkbox" data-' + C + '-out="dwg" disabled> <span data-' + C + '="dwg-rotulo">DWG (ZIP: DWG R2000 com um layout por folha + CTB + LEIA-ME)</span></label>' +
'<div class="muted" data-' + C + '="dwg-aviso" style="font-size:12px;margin:0 0 4px 22px">Verificando se este computador gera DWG…</div>' +
'<div style="margin:2px 0 6px 0"><button type="button" class="btn ghost" data-' + C + '="instalar-ctb">Instalar penas RA no AutoCAD</button> <span class="muted" data-' + C + '="ctb-msg" style="font-size:12px">O AutoCAD só acha o .ctb na pasta Plot Styles dele (sem isso: "RA_Hidrossanitario.ctb (missing)"). Instala todos os CTB RA.</span></div>';
}
function o() { var C = e(); return C && C.sondarDwg ? C.sondarDwg() : Promise.resolve({ disponivel: false, motivo: h }); }
function p(C, D) {
D = D || "bcad";
if (!C || !C.querySelector) return Promise.resolve(null);
var E = C.querySelector('[data-' + D + '-out="dwg"]'), F = C.querySelector('[data-' + D + '="dwg-aviso"]'), G = C.querySelector('[data-' + D + '="instalar-ctb"]'), H = C.querySelector('[data-' + D + '="ctb-msg"]');
if (G && !G.onclick) G.onclick = function () { G.disabled = true; w().then(function (I) { G.disabled = false; if (H) H.textContent = I.mensagem; l(I.mensagem, I.ok ? "ok" : "aviso"); }); };
return o().then(function (I) {
if (E) { E.disabled = !I.disponivel; E.checked = false; }
if (F) F.textContent = I.disponivel && I.preparar ? "Na primeira vez o OrcaPRO baixa o conversor DWG (~12 MB, uma só vez) e depois gera. Sem internet, use o DXF." : I.disponivel ? "Gera o DWG neste computador (" + I.conversor + "). Leva alguns segundos." : (I.motivo || h);
return I;
});
}
function q(C, D) { return g(D) || String(C.dxfNome || "CAD").replace(/\.dxf$/i, ""); }
function r(C, D) {
D = D || {}; var E = c(); var F = C ? E.zip(C) : null;
if (!F) { l("O arquivo CAD não montou.", "erro"); return null; }
var G = q(C, D.base) + "-CAD.zip";
if (m(G, F, "application/zip")) l("Arquivo CAD único: " + G + " (" + C.resumo.layouts.length + " layout(s) + " + C.ctbNome + ")" + (C.avisos.length ? " · " + C.avisos.length + " aviso(s)" : ""), C.avisos.length ? "aviso" : "ok");
return { nome: G, zip: F };
}
function s(C, D) {
D = D || {};
if (!C || !C.dxf) return Promise.resolve({ ok: false, erro: "Sem pranchas geradas para converter em DWG." });
if (!C.dwgNome) return Promise.resolve({ ok: false, erro: "O arquivo CAD foi montado sem o nome do DWG (dwgNome)." });
var E = D.postar || function (F) {
var G = j(); if (!G) return Promise.resolve({ ok: false, erro: h });
var H = e(), I = H && H.prepararDwg ? H.prepararDwg({ buscar: G }) : Promise.resolve({ ok: true });
return I.then(function (J) {
if (!J.ok) return J;
var K = Math.min(740000, Math.round(260000 + 95000 * Math.max(0, String(F).length / 1048576 - 2)));
return k(G, "/__dwg/gerar", { method: "POST", headers: { "Content-Type": "application/dxf" }, body: F }, K).then(function (L) {
if (!L.ok) return L.json().then(function (M) { return { ok: false, erro: (M && M.erro) || ("o conversor respondeu " + L.status) }; }, function () { return { ok: false, erro: h }; });
return L.arrayBuffer().then(function (M) { return { ok: true, bytes: new Uint8Array(M), avisos: parseInt(L.headers.get("X-Avisos"), 10) || 0 }; });
}, function () { return { ok: false, erro: h }; });
});
};
return E(C.dxfDwg || C.dxf).then(function (F) {
if (!F || !F.ok || !F.bytes) return { ok: false, erro: (F && F.erro) || "O conversor não devolveu o DWG." };
var G = F.bytes;
if (G.length < 256 || String.fromCharCode(G[0], G[1], G[2], G[3], G[4], G[5]) !== "AC1015") return { ok: false, erro: "O conversor devolveu um arquivo que não é DWG." };
var H = c().zipDwg(C, G);
return H ? { ok: true, zip: H, nome: q(C, D.base) + "-DWG.zip", avisos: F.avisos || 0, dwg: G } : { ok: false, erro: "O ZIP do DWG não montou." };
}, function (F) { return { ok: false, erro: "Falha ao converter em DWG: " + (F && F.message ? F.message : F) }; });
}
var t = 4 * 1048576;
function u(C, D) {
var E = C.resumo.layouts.length, F = q(C, D.base), G = {}, H = [], I = 0, J = null, K = 0;
var L = b("BimBcf", "./bimbcf.js");
function M(N, O, P) {
if (J) return Promise.resolve();
P = P || D.partes(N, O, F + "-tmp");
if (!P) { J = "Não montei as folhas " + (N + 1) + " a " + O + " do arquivo CAD."; return Promise.resolve(); }
if (P.dxfDwg.length > t && O - N > 1) { var Q = (N + O) >> 1; return M(N, Q).then(function () { return M(Q, O); }); }
var R = ++K, S = F + "-parte" + R; P.dwgNome = S + ".dwg";
return s(P, { postar: D.postar, base: S }).then(function (T) {
if (!T.ok) { J = "Folhas " + (N + 1) + " a " + O + " (" + S + "): " + T.erro; return; }
G[S + ".dwg"] = T.dwg; I += T.avisos || 0;
H.push({ arq: S + ".dwg", folhas: P.resumo.layouts.map(function (U) { return U.nome; }) });
});
}
return M(0, E, C).then(function () {
if (J) return { ok: false, erro: J };
if (!L || !L.zipEscrever) return { ok: false, erro: "O ZIP do DWG não montou." };
var N = d(), O = {}; Object.keys(C).forEach(function (P) { O[P] = C[P]; });
O.dwgNome = H.map(function (P) { return P.arq; }).join(", ");
G[C.ctbNome] = C.ctb;
G["LEIA-ME.txt"] = N.leiame(O) + "\r\nCONJUNTO GRANDE: o DWG saiu em " + H.length + " partes, porque o conversor leva muito tempo num arquivo só:\r\n" +
H.map(function (P) { return "  " + P.arq + " = folhas " + P.folhas.join(", "); }).join("\r\n") + "\r\nO arquivo CAD unico (DXF) traz todas as folhas juntas.\r\n";
return { ok: true, zip: L.zipEscrever(G), nome: F + "-DWG.zip", avisos: I, partes: H.length, infos: H };
});
}
function v(C, D) {
D = D || {};
var E = (D.partes && C && C.dxfDwg && C.dxfDwg.length > t && C.resumo && C.resumo.layouts.length > 1) ? u(C, D) : s(C, D);
return E.then(function (F) {
if (F.ok && m(F.nome, F.zip, "application/zip")) l("DWG gerado: " + F.nome + (F.partes ? " (em " + F.partes + " partes: conjunto grande)" : "") + (F.avisos ? " · " + F.avisos + " aviso(s) do conversor" : ""), F.avisos ? "aviso" : "ok");
else l("DWG não saiu: " + (F.erro || "falha ao baixar") + (/DWG só no app/.test(F.erro || "") ? "" : " O DXF continua disponível e abre no AutoCAD."), "aviso");
return F;
});
}
function w(C) {
C = C || {}; var D = c(); if (!D) return Promise.resolve({ ok: false, mensagem: "js/bimcad.js não carregou." });
var E = D.ctbs().concat(f(C.extras));
var F = C.postar || function (J, K) {
var L = j(); if (!L) return Promise.resolve({ ok: false, status: 0, json: null });
return k(L, "/__dwg/instalar-ctb", { method: "POST", headers: { "Content-Type": "application/octet-stream", "X-Ctb-Nome": encodeURIComponent(K) }, body: J }, 20000)
.then(function (M) { return M.json().then(function (N) { return { ok: M.ok, status: M.status, json: N }; }, function () { return { ok: false, status: M.status, json: null }; }); }, function () { return { ok: false, status: 0, json: null }; });
};
var G = { novo: "instalado", igual: "já estava", atualizado: "atualizado (o seu estava diferente: ficou cópia .bak)", erro: "falhou" }, H = [], I = null;
return E.reduce(function (J, K) {
return J.then(function () {
if (I) return null;
return F(K.bytes, K.nome).then(function (L) {
var M = L && L.json;
if (!M) { I = i; return null; }
if (!M.ok) { I = String(M.erro || i); return null; }
H.push(K.nome + ": " + f(M.instalados).map(function (N) { return N.versao + " — " + (G[N.acao] || N.acao); }).join("; "));
return null;
});
});
}, Promise.resolve()).then(function () {
if (I) return { ok: false, mensagem: I, instalados: H };
return { ok: true, instalados: H, mensagem: "Penas RA instaladas — " + H.join(" | ") + ". Feche e abra o DWG de novo." };
});
}
function x(C, D) {
var E = c(); if (!E || !C || !C.ok) return null;
return E.paraCad(C, { disciplina: "hidrossanitario", dxfNome: D + ".dxf", dwgNome: D + ".dwg" });
}
function y(C) {
return function (D, E, F) { return c().paraCad({ ok: true, folhas: C.folhas.slice(D, E) }, { disciplina: "hidrossanitario", dxfNome: F + ".dxf", dwgNome: F + ".dwg" }); };
}
function z(C) {
var D = C.querySelector('[data-bcad-out="cad"]'), E = C.querySelector('[data-bcad-out="dwg"]');
return { cad: !!(D && D.checked), dwg: !!(E && E.checked && !E.disabled) };
}
function A(C, D, E, F) {
F = F || {};
if (!C || (!C.cad && !C.dwg)) return false;
var G = E && E.ultimo ? E.ultimo().r : null;
if (!G || G === D || !G.ok) { (F.aviso || function (J) { l(J, "aviso"); })("O CAD não saiu: a geração das pranchas não foi concluída (o arquivo anterior não é reaproveitado)."); return false; }
var H = (G.prefixo || "HID") + "-" + (G.revisao || "R00") + " projeto hidrossanitario", I = x(G, H);
if (!I) return false;
if (C.cad) (F.cad || r)(I, { base: H });
if (C.dwg) (F.dwg || v)(I, { base: H, partes: y(G) });
return true;
}
var B = { opcoesHtml: n, ligar: p, baixarCad: r, gerarDwg: s, gerarDwgPartes: u, partesHidro: y, DXF_MAX_DWG: t, baixarDwg: v, instalarCtbs: w, lerQ: z, aposGerarHidro: A, cadDoHidro: x, DWG_SO_NO_APP: h, CTB_SO_NO_APP: i };
a.BimCadUI = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
