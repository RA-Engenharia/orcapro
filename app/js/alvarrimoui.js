/*RA:bafa31027e4b18382d5c991c77c23f30:dc910ee7a7943399c7fc88371204e889*/
(function (a) {
"use strict";
function b(A) { return String(A == null ? "" : A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(A) { return Array.isArray(A) ? A : []; }
function d(A, B) { return Number(A).toFixed(B == null ? 2 : B).replace(".", ","); }
function e(A) { return Math.round(A * 1000) / 1000; }
function f(A) { var B = String(A == null ? "" : A).trim().replace(/\s/g, ""); if (!B) return null; if (B.indexOf(",") >= 0) B = B.replace(/\./g, "").replace(",", "."); var C = Number(B); return isFinite(C) ? C : NaN; }
function g(A, B, C) { try { if (a.UI && UI.toast) UI.toast(A, B || "info", C); } catch (D) {} }
function h() { var A = a.BIM, B = A && A.editarEstado ? A.editarEstado() : null; return B ? B.estado : { caixas: [] }; }
function i() { return a.AlvEstruturalUI; }
var j = { H: [2, 0.4, 6, "Altura da parede (m)"], terra: [null, 0, 6, "Altura de terra (m)"], comprimento: [5, 0.8, 200, "Comprimento do muro (m)"], L: [3, 0.8, 12, "Distância entre contrafortes (m)"], q: [5, 0, 100, "Sobrecarga no terreno (kPa)"], na: [null, 0, 6, "Água no solo, acima da base (m)"], N: [0, 0, 1000, "Carga que chega por cima (kN/m)"],
A: [3, 0.6, 12, "Comprimento por dentro (m)"], B: [2, 0.6, 12, "Largura por dentro (m)"], agua: [null, 0.1, 6, "Altura da água (m)"], gama: [18, 10, 24, "Peso do solo (kN/m³)"], gsat: [20, 10, 25, "Peso saturado (kN/m³)"], phi: [null, 10, 45, "Ângulo de atrito (graus)"], sigAdm: [null, 20, 1000, "Tensão admissível da base (kPa)"], phiBase: [null, 10, 45, "Atrito do solo da base (graus)"],
fck: [25, 20, 50, "fck da base (MPa)"], cob: [4, 2.5, 7, "Cobrimento da base (cm)"], fsTomb: [2, 1.2, 4, "Segurança ao tombamento"], fsDesliz: [1.5, 1.2, 4, "Segurança ao deslizamento"], bp: [null, 0, 6, "Base para fora (m)"], bt: [null, 0, 10, "Base sob a terra (m)"], hb: [null, 0.15, 1.5, "Altura da base (m)"] };
var k = { uso: ["arrimo", "reservatorio"], topo: ["livre", "travado"], lados: ["livres", "presos"], forma: ["t", "dentro", "fora"], material: ["concreto", "ceramico"], solo: ["nome", "spt", "valor"], t: ["", "0.14", "0.19"], lado: ["1", "-1"] };
function l(A) {
var B = {}, C = [], D; A = A || {}; for (D in k) B[D] = k[D].indexOf(String(A[D])) >= 0 ? String(A[D]) : k[D][0]; ["soloTipo", "soloEstado", "baseTipo", "baseEstado", "furo", "fbk"].forEach(function (G) { B[G] = A[G] || ""; });
for (D in j) { var E = A[D] === undefined ? j[D][0] : (typeof A[D] === "number" ? A[D] : f(A[D])); if (E == null) { B[D] = j[D][0]; continue; } if (!isFinite(E) || E < j[D][1] || E > j[D][2]) { C.push(j[D][3] + ": use de " + String(j[D][1]).replace(".", ",") + " a " + String(j[D][2]).replace(".", ",") + "."); B[D] = j[D][0]; } else B[D] = E; }
var F = e(Math.ceil(B.H / 0.2 - 1e-6) * 0.2); B.Hpedida = B.H; B.H = F; return { v: B, erros: C };
}
function m() { var A = []; try { c(a.Gestao && Gestao._sdRegs ? Gestao._sdRegs() : []).forEach(function (B) { c(B.furos).forEach(function (C) { A.push({ id: B.id + "|" + C.id, nome: (B.nome || "Sondagem") + ", " + (C.nome || C.id), furo: C }); }); }); } catch (B) {} return A; }
function n(A, B) {
var C = a.SolosProntos, D = a.AlvArrimo, E = l(A), F = E.v, G = F.uso === "reservatorio", H = [], I = "", J = "", K, L, M, N, O, P, Q; if (!D || !C) return { ok: false, erros: ["O cálculo não carregou. Recarregue a página."], avisos: [], v: F };
function R(X, Y) { return { ok: false, falta: true, erros: c(X), avisos: c(Y), v: F }; } if (E.erros.length) return { ok: false, erros: E.erros, avisos: [], v: F };
if (F.H > F.Hpedida + 0.005) H.push("A altura foi para " + d(F.H) + " m, que dá " + Math.round(F.H / 0.2) + " fiadas inteiras.");
K = { uso: F.uso, H: F.H, material: F.material, q: F.q, fck: F.fck, cob: F.cob, fsTomb: F.fsTomb, fsDesliz: F.fsDesliz, forma: F.forma, base: { bp: F.bp, bt: F.bt, h: F.hb } }; if (F.t) K.t = Number(F.t); if (f(F.fbk) > 0) K.fbk = f(F.fbk);
if (G) { K.A = F.A; K.B = F.B; K.agua = F.agua == null ? e(F.H - 0.2) : F.agua; K.terra = F.terra || 0; K.base = { bp: F.bp, h: F.hb }; }
else { K.terra = F.terra == null ? F.H : F.terra; if (K.terra > F.H) return R(["A terra não pode passar do topo da parede (" + d(F.H) + " m)."]); K.topo = F.topo; K.lados = F.lados; K.comprimento = F.comprimento; K.L = F.lados === "presos" ? F.L : null; K.N = F.N; }
K.na = K.terra > 0 ? F.na : null;
if (F.solo === "valor") {
if (!(F.sigAdm > 0)) return R(["Informe a tensão admissível do solo da base."]); if (K.terra > 0 && !(F.phi > 0)) return R(["Informe o ângulo de atrito do solo atrás da parede."]);
K.solo = { nome: "Solo informado", gama: F.gama, gsat: F.gsat, phi: F.phi }; K.sigAdm = F.sigAdm; K.phiBase = F.phiBase; I = J = "valores informados pelo projetista"; O = D.calcular(K);
} else if (F.solo === "spt") {
P = c(B).filter(function (X) { return X.id === F.furo; })[0] || c(B)[0]; if (!P) return R(["Esta obra não tem sondagem. Importe a sondagem em Terreno ou escolha o solo pelo nome."]);
if (K.terra > 0) { L = C.perfil(P.furo, K.terra); if (!L.ok) return R([L.motivo]); K.camadas = L.camadas; H = H.concat(L.avisos); I = "sondagem, " + P.nome; if (K.na == null && L.na != null) { K.na = L.na; H.push("Nível d'água da sondagem: " + d(L.na) + " m acima da base. Informe 0 se o dreno baixar a água."); } }
var S = G ? Math.min(F.A, F.B) + 0.5 : 0.6 * F.H + 0.5, T; for (N = 0; N < 6; N++) {
T = e((K.terra || 0) + (O && O.base && O.base.g ? O.base.g.h : 0.25)); L = C.doSPT(P.furo, T, S); if (!L.ok) return R([L.motivo], L.avisos); if (!(L.sigAdm > 0)) return R(["Na cota " + d(T) + " m o solo da sondagem não aceita base rasa sem ensaio. Aprofunde, troque o solo ou informe a tensão de um ensaio."], L.avisos);
K.sigAdm = L.sigAdm; M = c(P.furo.camadas).filter(function (X) { return T >= X.de - 1e-6 && T < X.ate + 1e-6; })[0]; M = M && C.empuxo(M.tipo, L.N); K.phiBase = M && M.ok ? M.phi : 20; O = D.calcular(K); if (G || !O.base || !O.base.est || Math.abs(O.base.est.B - S) < 0.051) break; S = Math.max(S, O.base.est.B);
}
H = H.concat(c(L.avisos)); J = "sondagem, " + P.nome + ", apoio a " + d(T) + " m, N " + d(L.N, 0);
} else {
if (K.terra > 0) { if (!F.soloTipo || !F.soloEstado) return R(["Escolha o solo atrás da parede e o estado dele."]); L = C.empuxoPorNome(F.soloTipo, F.soloEstado); if (!L.ok) return R([L.motivo]); K.solo = { nome: L.nome + ", " + L.estado, gama: L.gama, gsat: L.gsat, phi: L.phi }; H = H.concat(L.avisos); I = "pelo nome, " + L.nome.toLowerCase() + " " + L.estado; }
var U = F.baseTipo || F.soloTipo, V = F.baseTipo ? F.baseEstado : F.soloEstado; if (!U || !V) return R(["Escolha o solo embaixo da base e o estado dele."]); M = C.porNome(U, V); if (!M.ok) return R([M.motivo]); if (!(M.sigAdm > 0)) return R([M.nome + " " + M.estado + " não aceita base rasa sem ensaio. Escolha o solo embaixo da base, ou digite a tensão de um ensaio."], M.avisos);
K.sigAdm = M.sigAdm; Q = C.empuxoPorNome(U, V); K.phiBase = Q.ok ? Q.phi : 20; J = "pelo nome, " + M.nome.toLowerCase() + " " + M.estado; H = H.concat(c(M.avisos)); O = D.calcular(K);
}
if (O.falta) return R(O.erros, H); var W = {}; H = H.concat(c(O.avisos)).filter(function (X) { if (W[X]) return false; W[X] = 1; return true; });
return { ok: O.ok, R: O, erros: c(O.erros), avisos: H, origemSolo: I, origemBase: J, v: F };
}
function o(A, B) {
var C = a.AlvArrimoDes, D = a.AlvTipos, E = a.BimArq, F = a.BimEdit, G = A && A.e, H = [], I = B.id, J = Number(B.y0) || 0, K, L = Math.cos(B.ang || 0), M = Math.sin(B.ang || 0), N = null, O;
if (!C || !C.pronto(A) || !A.ok) return { ok: false, motivo: "Só dá para desenhar o que passa no cálculo.", ops: [] }; K = A.base.g;
O = G.material === "ceramico" ? (G.t < 0.16 ? "alv-cer_est_14-crua" : null) : (G.t < 0.16 ? "alv-bloco_concreto_est_14-crua" : "alv-bloco_concreto_est_19-crua"); if (!O) return { ok: false, motivo: "Não há parede de bloco cerâmico estrutural de 19 cm no catálogo. Use bloco de concreto.", ops: [] };
function P(ia, ja) { return { x: e(B.x + ia * L - ja * M), z: e(B.z + ia * M + ja * L) }; }
var Q = { paredes: [], base: null }, R = [], S = "", T = null;
function U(ia, ja, ka) { var la = { p0: [ia.x, ia.z], p1: [ja.x, ja.z] }, ma; for (ma in ka) la[ma] = ka[ma]; return la; }
function V(ia, ja, ka, la) { var ma = D && D.tipo(O), na; N = N || (ma && ma.ok !== false && E ? E.tipoParede(ma) : null); na = F.parede(ja, ka, G.t, G.H, J); H.push({ op: "criar", id: I + ia, caixa: na }); if (N) H.push({ op: "ajustar", id: I + ia, campos: { tipoParede: N } }); la.esp = G.t; Q.paredes.push(U(ja, ka, la)); R.push({ id: I + ia, el: na }); }
function W(ia) { var ja = { op: "fundacao", id: I + "b", x: null, z: null, x1: null, z1: null, giro: null, contorno: null, largura: null, comprimento: null, altura: K.h, lastro: 0.05, fck: Number(G.fck) || 25, nivelId: null, base: e(J), deslocTopo: 0, taxaAco: Math.round(A.quant.acoBase / A.quant.concreto * 10) / 10 }, ka; for (ka in ia) ja[ka] = ia[ka]; H.push(ja); T = ja; }
if (G.tanque) {
var X = G.A + G.t, Y = G.B + G.t, Z = [P(0, 0), P(X, 0), P(X, Y), P(0, Y)], _ = K.aba + G.t / 2, $ = P(X / 2, Y / 2); [0, 1, 2, 3].forEach(function (ia) {
var ja = Z[(ia + 1) % 4], ka = ja.x - Z[ia].x, la = ja.z - Z[ia].z, ma = -la * ((Z[ia].x + ja.x) / 2 - $.x) + ka * ((Z[ia].z + ja.z) / 2 - $.z) > 0 ? 1 : -1;
V("p" + (ia + 1), Z[ia], ja, { k: A.paredes.length > 1 && ia % 2 ? 1 : 0, fora: ma, ini: G.t / 2, canto: ia % 2 === 1 }); });
W({ tipoFundacao: "radier", contorno: [P(-_, -_), P(X + _, -_), P(X + _, Y + _), P(-_, Y + _)] });
Q.base = { tipo: "radier", centro: [$.x, $.z], u: [L, M] };
} else {
var aa = B.parede ? B.comp : (Number(G.comprimento) || 5), ba = B.lado === -1 ? -1 : 1, ca = ba * (K.bt - K.bp) / 2; if (!B.parede) V("p1", P(0, 0), P(aa, 0), { fora: ba }); var da = P(0, ca), ea = P(aa, ca); W({ tipoFundacao: "corrida", x: da.x, z: da.z, x1: ea.x, z1: ea.z, largura: A.base.est.B });
Q.base = { tipo: "corrida", p0: [da.x, da.z], p1: [ea.x, ea.z], fora: ba };
if (B.parede) {
var fa = B.peca; if (fa && Math.abs(Number(fa.altura) - G.H) > 0.05) S = "A parede selecionada tem " + d(Number(fa.altura)) + " m e o cálculo é para " + d(G.H) + " m"; else if (fa && B.vaos > 0) S = "A parede selecionada tem porta ou janela, e o cálculo é de parede cheia";
if (fa && !S) { Q.paredes.push(U(P(0, 0), P(aa, 0), { esp: Number(fa.espessura) || G.t, fora: ba })); R.push({ id: B.parede, el: fa }); }
}
}
var ga = p(A, Q, R, T), ha = ga.ops;
if (S && B.peca && B.peca.armadura && a.BimArmadura) ha.push(a.BimArmadura.op(B.parede, null));
return { ok: true, ops: H.concat(ha), novas: H.filter(function (ia) { return ia.op !== "ajustar"; }).length, armadas: ga.n, semArmadura: S ? S + ": ela ficou sem a armadura desenhada." : "", paredes: H.filter(function (ia) { return ia.op === "criar"; }).map(function (ia) { return ia.id; }), base: I + "b" };
}
function p(A, B, C, D) {
var E = a.BimArmadura, F = a.AlvArrimoDes, G = { ops: [], n: 0 }; if (!E || !F || !F.armadura) return G;
var H = F.armadura(A, B), I = {}, J; for (J in D) I[J] = D[J]; I.tipo = "fundacao";
function K(L, M, N) { if (!M) return; var O = E.op(L, M, E.medidas(N)); if (E.validaOp(O) === true) { G.ops.push(O); G.n++; } }
C.forEach(function (L, M) { K(L.id, H.paredes[M], L.el); });
K(D.id, H.base, I);
return G;
}
var q = ".arr-u{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}.arr-u button{font:inherit;font-weight:600;color:inherit;background:none;border:1px solid var(--borda,#ccd);border-radius:8px;padding:9px 8px;cursor:pointer;display:flex;gap:8px;align-items:center;justify-content:center;text-align:left}.arr-u svg{width:34px;height:34px;flex:none}.arr-u button:hover{border-color:currentColor}.arr-u button[aria-checked=true]{box-shadow:inset 0 0 0 2px #1463C7;border-color:#1463C7}.arr-u button:focus-visible{outline:2px solid #1463C7;outline-offset:2px}.arr-d{background:#fff;border:1px solid var(--borda,#ccd);border-radius:8px;padding:6px;margin:0 0 8px}.arr-d svg{display:block;max-width:760px;margin:0 auto}.arr-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px}.alvest details{margin:0 0 10px}.alvest details summary{cursor:pointer;font-weight:600;padding:4px 2px}";
var r = { arrimo: '<svg viewBox="0 0 34 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M15 7h17v20H15z" fill="#dcc7a2" stroke="none"/><path d="M10 4h5v23h-5z" fill="#9db7dd"/><path d="M10 12h5M10 19h5"/><path d="M5 27h25v4H5z" fill="#9aa3af"/><path d="M27 13h-8m3-3l-3 3 3 3M27 21h-8m3-3l-3 3 3 3"/></svg>', reservatorio: '<svg viewBox="0 0 34 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 10h20v17H7z" fill="#8fc3ea" stroke="none"/><path d="M3 4h4v23H3zM27 4h4v23h-4z" fill="#9db7dd"/><path d="M2 27h30v4H2z" fill="#9aa3af"/><path d="M15 18H9m3-3l-3 3 3 3M19 18h6m-3-3l3 3-3 3"/></svg>' };
var s = {
NUM: j, campos: l, resolver: n, ops: o, _f: null, _x: null, _aba: "corte", _par: 0, _caso: 0,
registrar: function (A) { var B = this; A["alv-arrimo"] = function () { B.abrir(); return true; }; },
_chave: function () { var A = a.Gestao; return "raerp:alvarrimo:" + ((A && A._bimSel) || "avulso"); },
_carregar: function () { try { var A = JSON.parse(a.localStorage.getItem(this._chave()) || "null"); return A && typeof A === "object" ? A : {}; } catch (B) { return {}; } },
_gravar: function () { try { a.localStorage.setItem(this._chave(), JSON.stringify(this._f)); } catch (A) {} },
_sel: function () { var A = a.BIM, B; try { B = c(A && A.selecao ? A.selecao().uids : []); } catch (D) { B = []; } var C = {}; B.forEach(function (D) { C[String(D)] = 1; }); return c(h().caixas).filter(function (D) { return D && D.tipo === "parede" && !D.arco && C["edit:" + D.id]; }); },
abrir: function () {
if (!a.UI || !a.AlvArrimo || !a.AlvArrimoDes) { g("O cálculo da contenção não carregou. Recarregue a página.", "erro"); return false; }
var A = i(), B = this, C = document.querySelector('.modal-bg-min [data-arr="raiz"]'), D = a.JanelasFlut; if (A && A.css) A.css(); if (!document.getElementById("alvarr-css")) { var E = document.createElement("style"); E.id = "alvarr-css"; E.textContent = q; document.head.appendChild(E); }
if (C && D && D.restaurar) { UI.fecharModal(); if (D.restaurar(C.closest(".modal-bg-min"))) { this.calcular(); return true; } }
this._f = this._carregar(); this._par = this._caso = 0;
UI.modal("Contenção e reservatório em bloco estrutural", '<div class="alvest" data-arr="raiz" data-modal-largo="1"><div data-arr="form"></div><div data-arr="res"></div></div>', [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
var F = document.querySelector('[data-arr="raiz"]'); if (!F) return false;
F.addEventListener("click", function (G) { var H = G.target && G.target.closest ? G.target.closest("[data-arr-ac]") : null; if (H && !H.disabled) B.acao(H.getAttribute("data-arr-ac")); });
F.addEventListener("change", function (G) { var H = G.target && G.target.getAttribute && G.target.getAttribute("data-arr-c"); if (H) { B._f[H] = G.target.value; if (H === "soloTipo") B._f.soloEstado = ""; if (H === "baseTipo") B._f.baseEstado = ""; B._gravar(); if (G.target.tagName === "SELECT") { B.form(); var I = document.querySelector('[data-arr-c="' + H + '"]'); if (I) I.focus({ preventScroll: true }); } B.calcular(); return; } H = G.target && G.target.getAttribute && G.target.getAttribute("data-arr-v"); if (H) { B["_" + H] = Number(G.target.value) || 0; B.resultado(); } });
this.form(); this.calcular(); return true;
},
form: function () {
var A = document.querySelector('[data-arr="form"]'), B = this._f, C = l(B).v, D = a.SolosProntos, E = C.uso === "reservatorio", F = m(), G, H = A && A.querySelector("details"), I = H ? H.open : false; if (!A) return;
function J(M, N, O) { return '<label class="cp"><span>' + b(O || j[M][3]) + '</span><input class="inp" inputmode="decimal" data-arr-c="' + M + '" value="' + b(B[M] != null ? String(B[M]).replace(".", ",") : (j[M][0] == null ? "" : String(j[M][0]).replace(".", ","))) + '" placeholder="' + b(N || "") + '"></label>'; }
function K(M, N, O, P) { return '<label class="cp' + (P ? " lg" : "") + '"><span>' + b(N) + '</span><select class="inp" data-arr-c="' + M + '">' + O.map(function (Q) { return '<option value="' + b(Q[0]) + '"' + (String(Q[0]) === String(C[M]) ? " selected" : "") + ">" + b(Q[1]) + "</option>"; }).join("") + "</select></label>"; }
function L(M, N, O) { return K(M + "Tipo", N, [["", O]].concat(D.tipos().map(function (P) { return [P.id, P.nome]; })), true) + (C[M + "Tipo"] ? K(M + "Estado", "Estado", [["", "Escolha"]].concat(D.estados(C[M + "Tipo"]).map(function (P) { return [P.id, P.nome]; })), true) : ""); }
G = '<div class="arr-u" role="radiogroup" aria-label="O que calcular">' + [["arrimo", "Parede que segura terra"], ["reservatorio", "Reservatório de água"]].map(function (M) { return '<button type="button" role="radio" aria-checked="' + (C.uso === M[0]) + '" data-arr-ac="uso:' + M[0] + '">' + r[M[0]] + "<span>" + b(M[1]) + "</span></button>"; }).join("") + "</div>";
G += "<fieldset><legend>Medidas</legend>" + (E ? J("A") + J("B") + J("H") + J("agua", d(C.H - 0.2)) + J("terra", "sem terra", "Terra por fora (m)") : J("H") + J("terra", "até o topo") + J("comprimento") + K("topo", "Em cima", [["livre", "Livre"], ["travado", "Laje segura o topo"]]) + K("lados", "Nos lados", [["livres", "Livres"], ["presos", "Contrafortes ou paredes"]]) + (C.lados === "presos" ? J("L") : "") + J("N")) + (!E || C.terra > 0 ? J("q") + J("na", C.solo === "spt" ? "o da sondagem" : "sem água") : "") + "</fieldset>";
G += "<fieldset><legend>Solo</legend>" + K("solo", "De onde vem o solo", [["nome", "Escolher pelo nome"], ["spt", "Usar a sondagem (SPT)"], ["valor", "Digitar os valores"]], true);
if (C.solo === "nome") G += (!E || C.terra > 0 ? L("solo", E ? "Solo do lado de fora" : "Solo atrás da parede", "Escolha") + L("base", "Solo embaixo da base", "O mesmo") : L("base", "Solo embaixo da base", "Escolha"));
else if (C.solo === "spt") G += F.length ? K("furo", "Furo", F.map(function (M) { return [M.id, M.nome]; }), true) + '<p class="muted" style="margin:2px 0">A boca do furo vale como o topo da terra atrás da parede.</p>' : '<p class="muted" style="margin:2px 0">Esta obra não tem sondagem. Importe em Terreno, Sondagem.</p>';
else G += (!E || C.terra > 0 ? J("gama") + J("gsat") + J("phi") : "") + J("sigAdm") + (E ? "" : J("phiBase", "o mesmo")); G += "</fieldset>";
G += "<details" + (I ? " open" : "") + "><summary>Bloco, base e segurança</summary><fieldset>" + K("material", "Bloco", [["concreto", "Concreto"], ["ceramico", "Cerâmico"]]) + K("t", "Largura do bloco", [["", "O programa escolhe"], ["0.14", "14 cm"], ["0.19", "19 cm"]]) + K("fbk", "fbk do bloco (MPa)", [["", "O programa escolhe"]].concat(a.AlvEstrutural ? AlvEstrutural.classes(C.material).filter(function (M) { return M.fbk >= (C.material === "ceramico" ? 4 : 8) && M.fbk <= 24; }).map(function (M) { return [String(M.fbk), d(M.fbk, 0)]; }) : [])) +
(E ? J("bp", "0,10", "Aba da laje além da parede (m)") : K("forma", "Forma da base", [["t", "Para os dois lados"], ["dentro", "Só debaixo da terra"], ["fora", "Só para fora"]]) + J("bp", "o programa escolhe") + J("bt", "o programa escolhe")) + J("hb", "o programa escolhe") + J("fck") + J("cob") + (E ? "" : J("fsTomb") + J("fsDesliz")) + "</fieldset></details>";
A.innerHTML = G;
},
calcular: function () { var A; try { A = n(this._f, m()); } catch (B) { A = { ok: false, erros: ["O cálculo parou: " + (B && B.message) + "."], avisos: [] }; } this._x = A; this.resultado(); return A; },
resultado: function () {
var A = document.querySelector('[data-arr="res"]'), B = this._x, C = a.AlvArrimoDes, D = this, E = B && B.R, F, G = E && E.base, H; if (!A || !B) return; H = C.pronto(E) ? "" : " disabled";
F = '<div class="st' + (B.ok ? "" : B.falta ? " av" : " ruim") + '" data-arr="situacao">' + (B.ok ? "<b>" + b(w(E)) + "</b>" : "<b>" + (B.falta ? "Falta um dado" : E ? "Não passa" : "Corrigir antes de calcular") + '</b><ul data-arr="erros">' + B.erros.map(function (M) { return "<li>" + b(M) + "</li>"; }).join("") + "</ul>") + "</div>";
if (!E || H) { A.innerHTML = F + z(B); return; }
var I = E.e.tanque ? [] : this._sel(); if (I.length !== 1) I = [];
F += '<div class="rs"><button type="button" class="btn sm primary" data-arr-ac="memorial">Memorial de cálculo</button><button type="button" class="btn sm primary" data-arr-ac="prancha">Prancha</button><button type="button" class="btn sm" data-arr-ac="dxf">Prancha em DXF</button><button type="button" class="btn sm" data-arr-ac="desenhar"' + (B.ok ? "" : " disabled") + ">" + (I.length ? "Desenhar a base na parede selecionada" : "Desenhar no projeto") + "</button>" + (I.length ? u(I[0], this._f.lado) : "") + "</div>";
var J = [{ id: "corte", nome: "Corte" }, { id: "elev", nome: E.e.tanque ? "Planta e paredes" : "Elevação" }].concat(C.modos(E), [{ id: "num", nome: "Números" }]), K = J.some(function (M) { return M.id === D._aba; }) ? this._aba : "corte"; if (this._par >= E.paredes.length) this._par = 0; if (this._caso >= E.paredes[0].casos.length) this._caso = 0;
F += '<div class="mp-abas" role="tablist">' + J.map(function (M) { return '<button type="button" role="tab" data-arr-ac="aba:' + M.id + '" aria-selected="' + (M.id === K) + '">' + b(M.nome) + "</button>"; }).join("") + '</div><div role="tabpanel" data-arr="painel">';
if (K === "corte") F += '<div class="arr-d">' + C.corte(E, { w: 760, h: 470 }) + "</div>" + x(E);
else if (K === "elev") F += '<div class="arr-2">' + (E.e.tanque ? '<div class="arr-d">' + C.planta(E, { w: 520, h: 360 }) + "</div>" : "") + E.paredes.map(function (M, N) { return '<div class="arr-d">' + C.elevacao(E, N, { w: 520, h: 380 }) + "</div>"; }).join("") + '<div class="arr-d">' + C.detalhe(E, { w: 520, h: 380 }) + "</div></div>" + x(E);
else if (K === "num") F += y(E);
else { var L = C.mapa(E, { modo: K, parede: this._par, caso: this._caso, w: 760, h: 420 }); F += '<div class="mp-t"><b>' + b(L.titulo) + '</b><span class="mp-ss">' + (E.paredes.length > 1 ? v("par", "Paredes", E.paredes.map(function (M) { return M.nome; }), this._par) : "") + (E.paredes[0].casos.length > 1 ? v("caso", "Situação", E.paredes[0].casos.map(function (M) { return M.nome; }), this._caso) : "") + '</span></div><div class="arr-d">' + L.svg + '</div><p class="muted">Maior valor: ' + d(L.max, L.casas) + " " + b(L.un) + (K === "Mv" ? ". É ele que pede o ferro em pé." : K === "Mh" ? ". É ele que pede o ferro deitado." : K === "w" ? ", com a parede já fissurada." : ".") + "</p>"; }
A.innerHTML = F + "</div>" + z(B);
},
acao: function (A) {
var B = String(A).split(":"), C = this._x, D = i(), E = a.AlvArrimoDes, F, G, H, I;
if (B[0] === "uso") { this._f.uso = B[1]; this._gravar(); this._par = this._caso = 0; this.form(); this.calcular(); var J = document.querySelector('[data-arr-ac="' + A + '"]'); if (J) J.focus({ preventScroll: true }); return; }
if (B[0] === "aba") { this._aba = B[1]; this.resultado(); return; }
if (!C || !E.pronto(C.R)) { g("Complete os dados primeiro.", "aviso"); return; } if (A === "desenhar") return this.desenhar();
if (a.LicencaFuncao && LicencaFuncao.guarda && !LicencaFuncao.guarda("estrutura", A === "memorial" ? "gerar o memorial" : A === "dxf" ? "exportar a prancha em DXF" : "gerar a prancha")) return;
F = D.empresaApp(); G = D.obraApp(); var K = G.clienteNome || G.cliente || "", L = C.R.uso === "reservatorio" ? "reservatorio-bloco-estrutural" : "contencao-bloco-estrutural";
if (A === "memorial") { I = a.AlvArrimoMem.gerar(C.R, { obra: { nome: G.nome || "", local: G.endereco || G.local || "", proprietario: K }, responsavel: { nome: F.d.responsavel || "", registro: F.d.crea || "", titulo: F.d.titulo || "" }, origemSolo: C.origemSolo, origemBase: C.origemBase, avisos: C.avisos.filter(function (P) { return C.R.avisos.indexOf(P) < 0; }), fonteSolo: C.v.solo === "valor" ? "" : a.SolosProntos.FONTE_EMPUXO }); if (!I.ok) { g(I.motivo, "erro"); return; } D._abrir(I.html, "memorial-" + L); return; }
H = { obra: G.nome || "", local: G.endereco || G.local || "", contratante: K, proprietario: K, empresa: F.d && F.d.nome ? F.d : "", logo: F.logo || null, responsavel: F.d.responsavel || "", registro: F.d.crea || "", tituloProfissional: F.d.titulo || "" }; I = E.prancha(C.R, H); if (!I.ok) { g("A prancha não saiu: " + (I.avisos[0] || "sem folhas") + ".", "erro", 9000); return; }
if (A === "prancha") { D._abrir(a.AlvCaderno.html(I.folhas, C.R.uso === "reservatorio" ? "Reservatório em bloco estrutural" : "Contenção em bloco estrutural"), "prancha-" + L); return; }
var M = a.PranchasDxf, N = a.BimBcf, O = M && N && N.zipEscrever ? M.arquivos(I) : null; if (!O || !O.nomes.length) { g("O DXF não saiu: " + ((O && O.avisos[0]) || "o gerador não carregou") + ".", "erro", 9000); return; } if (D._baixar("prancha-" + L + "-dxf.zip", N.zipEscrever(O.arquivos), "application/zip")) g("Prancha em DXF, num arquivo .zip.", "ok", 7000);
},
lugar: function (A) {
var B = A.e, C = h(), D = B.tanque ? [] : this._sel(), E, F = { id: "alvar-" + Date.now().toString(36) + "-", ang: 0 };
if (D.length > 1) return { ok: false, motivo: "Selecione uma parede só." }; if (D.length) {
E = D[0]; if (Math.abs(Number(E.espessura) - B.t) > 0.015) return { ok: false, motivo: "A parede selecionada tem " + d(E.espessura * 100, 0) + " cm e o cálculo é para bloco de " + d(B.t * 100, 0) + " cm. Troque o tipo da parede, ou solte a seleção para o programa criar uma nova." }; if (Number(E.altura) > B.H + 0.05) return { ok: false, motivo: "A parede selecionada tem " + d(E.altura) + " m de altura e o cálculo é para " + d(B.H) + " m. Corrija a altura e calcule de novo." };
var G = Number(E.rotY) || 0, H = Number(E.comprimento), I = Math.cos(G), J = -Math.sin(G); F.peca = E; F.vaos = t(C, E.id); F.parede = E.id; F.id = "alvar-" + E.id + "-"; F.comp = H; F.ang = Math.atan2(J, I); F.x = E.cx - I * H / 2; F.z = E.cz - J * H / 2; F.y0 = Number(E.cy) - Number(E.altura) / 2; return { ok: true, ctx: F };
}
var K = -1e9, L = 1e9, M = 1e9; c(C.caixas).forEach(function (N) { if (!N || N.tipo !== "parede") return; var O = Number(N.rotY) || 0, P = Math.abs(Math.cos(O)) * N.comprimento / 2 + 0.2, Q = Math.abs(Math.sin(O)) * N.comprimento / 2 + 0.2; K = Math.max(K, N.cx + P); L = Math.min(L, N.cz - Q); M = Math.min(M, N.cy - N.altura / 2); }); if (K < -1e8) { K = -3; L = 0; M = 0; }
F.x = e(K + 3); F.z = e(L); F.y0 = e(M); return { ok: true, ctx: F, novo: true };
},
desenhar: function () {
var A = this._x, B = a.BIM, C = A && A.R, D, E, F = this; if (!C || !A.ok || !B || !B.editarLote) { g("Só dá para desenhar o que passa no cálculo.", "aviso"); return false; } D = this.lugar(C); if (!D.ok) { g(D.motivo, "aviso", 9000); return false; }
function G(H) {
D.ctx.lado = H; E = o(C, D.ctx); if (!E.ok) { g(E.motivo, "aviso", 8000); return false; }
if (!B.editarLote({ op: "lote", id: D.ctx.id + "l" + Date.now().toString(36), origem: "alvarrimo", pedido: C.uso === "reservatorio" ? "Reservatório em bloco estrutural" : "Contenção em bloco estrutural", ops: E.ops })) { g("O editor não aceitou o desenho.", "erro"); return false; }
var I = i(), J = E.paredes.length ? E.paredes : [D.ctx.parede]; if (I && I.verPecas && document.querySelector('[data-arr="raiz"]')) { F._minimizar(); try { if (a.Gestao && Gestao._bimVxAtivar) Gestao._bimVxAtivar("3d"); } catch (K) {} setTimeout(function () { try { B.selecionar(J.map(function (K) { return "edit:" + K; }), "trocar"); B.enquadrarUids(J.map(function (K) { return "edit:" + K; })); } catch (K) {} }, 250); }
g((D.novo ? "Desenhado ao lado do projeto: arraste para o lugar, com a base junto." : "Base desenhada embaixo da parede.") + (E.armadas ? " A armadura do cálculo vai junto: veja no 3D, comando Armadura." : "") + " Ctrl+Z desfaz.", "ok", 9000); if (E.semArmadura) g(E.semArmadura, "aviso", 12000); return true;
}
return G(Number(l(this._f).v.lado));
},
_minimizar: function () { var A = document.querySelector('#modal-bg [data-arr="raiz"]'), B = A && A.closest("#modal-bg"), C = B && B.querySelector('[data-jn-acao="minimizar"]'); if (C) C.click(); return !!C; }
};
function t(A, B) { var C = a.BIM, D = a.BimEdit; try { if (!D || !D.vaosDasParedes || !C || !C.familiaAvaliar) return 0; var E = D.vaosDasParedes(A, function (F, G, H) { return C.familiaAvaliar(F, G, H); })[B]; return c(E && E.aceitos).length; } catch (F) { return 0; } }
function u(A, B) { var C = Number(A.rotY) || 0, D = Math.sin(C), E = Math.cos(C), F = Math.abs(D) > Math.abs(E), G = F ? (D > 0 ? "à direita" : "à esquerda") : (E > 0 ? "embaixo" : "em cima"), H = F ? (D > 0 ? "à esquerda" : "à direita") : (E > 0 ? "em cima" : "embaixo"); return '<label class="mp-s"><span>Terra, vista na planta</span><select class="inp" data-arr-c="lado"><option value="1"' + (String(B) !== "-1" ? " selected" : "") + ">" + G + '</option><option value="-1"' + (String(B) === "-1" ? " selected" : "") + ">" + H + "</option></select></label>"; }
function v(A, B, C, D) { return '<label class="mp-s"><span>' + B + '</span><select class="inp" data-arr-v="' + A + '">' + C.map(function (E, F) { return '<option value="' + F + '"' + (F === D ? " selected" : "") + ">" + b(E) + "</option>"; }).join("") + "</select></label>"; }
function w(A) { var B = A.e, C = A.base, D = A.paredes[0]; return "Passa: bloco de " + d(B.t * 100, 0) + " cm, fbk " + d(A.classe.fbk, 0) + " MPa, " + (B.tanque ? "laje de fundo de " + d(C.g.h * 100, 0) + " cm e " + d(B.A * B.B * B.agua, 1) + " m³ de água." : "base de " + d(C.est.B) + " m por " + d(C.g.h * 100, 0) + " cm, ferro em pé " + D.v[D.face].texto + "."); }
function x(A) { return '<div class="rol"><table class="tbl" data-arr="ferros"><thead><tr><th>Posição</th><th>Ferro CA-50</th></tr></thead><tbody>' + a.AlvArrimoDes.ferros(A).map(function (B) { return "<tr><td>" + B.n + "</td><td>" + b(B.texto) + "</td></tr>"; }).join("") + "</tbody></table></div>"; }
function y(A) {
var B = A.quant, C = A.e; return '<div class="rol"><table class="tbl" data-arr="conf"><thead><tr><th>Verificação</th><th class="n">Calculado</th><th class="n">Limite</th><th>Resultado</th></tr></thead><tbody>' + a.AlvArrimoDes.conferencia(A).map(function (D) { return "<tr" + (D[3] ? "" : ' class="x"') + "><td>" + b(D[0]) + '</td><td class="n">' + b(D[1]) + '</td><td class="n">' + b(D[2]) + "</td><td>" + (D[2] === "-" ? "-" : D[3] ? "passa" : "não passa") + "</td></tr>"; }).join("") + "</tbody></table></div>" +
'<h4>Materiais</h4><p data-arr="quant">Para ' + d(B.comprimento) + " m de parede: " + B.blocos + " blocos, graute " + d(B.graute) + " m³, concreto " + d(B.concreto) + " m³, lastro " + d(B.lastro) + " m³, fôrma " + d(B.forma, 1) + " m², aço " + d(B.aco, 0) + " kg.</p>" + (C.terra > 0 ? "<h4>Empuxo</h4><p>" + (A.repouso ? "Em repouso" : "Ativo") + ", coeficiente " + d(A.K) + ". Resultante de " + d(A.empuxo.E, 1) + " kN em cada metro de parede.</p>" : "");
}
function z(A) { var B = c(A.R ? A.R.fonte : []); return (c(A.avisos).length ? '<h4>Conferir</h4><div class="st av"><ul data-arr="avisos">' + A.avisos.map(function (C) { return "<li>" + b(C) + "</li>"; }).join("") + "</ul></div>" : "") + (A.origemBase ? '<p class="muted" data-arr="origem">' + (A.origemSolo ? "Solo atrás da parede: " + b(A.origemSolo) + ". " : "") + "Base: " + d(A.R.e.sigAdm, 0) + " kPa, " + b(A.origemBase) + ".</p>" : "") + '<p class="muted">Não faz: ruptura geral do talude, recalque, sismo' + (A.R && A.R.e.lados === "presos" && !A.R.e.tanque ? ", cálculo dos contrafortes" : "") + (A.R && A.R.e.tanque ? ", laje de tampa" : "") + ". Os critérios da NBR 16868-1 vêm de material de ensino: o responsável técnico confere na norma antes de assinar.</p>"; }
a.AlvArrimoUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
