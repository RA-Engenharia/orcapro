/*RA:b67aa54808ad5c758878fbf43ae6be64:5dec7773b67164cbf2b4f0f11a01466f*/
(function (a) {
"use strict";
function b(M, N) {
if (a[M]) return a[M];
if (typeof require === "function") { try { return require(N); } catch (O) { } }
return null;
}
function c() { return b("HidPropsDados", "./hidpropsdados.js"); }
function d() { return b("HidPecas", "./hidpecas.js"); }
function e() { return b("BimInst", "./biminst.js"); }
function f(M) { return Array.isArray(M) ? M : []; }
function g(M) { return M == null ? "" : String(M); }
function h(M) { var N = Number(M); return M !== null && M !== "" && M !== undefined && isFinite(N) ? N : null; }
function i(M) { return g(M).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(M, N) { var O = Number(M).toFixed(N).split("."); O[0] = O[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return O.join(","); }
var k = 9.80665, l = 1000, m = 0.5;
function n() { var M = b("HidHidraulica", "./hidhidraulica.js"); return M && M.agua ? M.agua(4).rho : l; }
function o(M) { return M * k / l; }
function p(M, N) { var O = c().fontes[M]; return O ? [O.doc, N ? (/^Tabela/.test(g(N)) ? N : "p. " + N) : "", O.url || ""] : ["", "", ""]; }
function q(M, N, O) { var P = c().peso.docs[M[2]]; return { g: M[0], refs: [[P[0], M[1] ? "p. " + M[1] : "", P[2] || ""]], obs: "código " + N + (O || P[3] ? ", " + (O || P[3]) : ""), cod: g(N) }; }
function r(M, N) { var O = c().peso.itens[g(M)], P = O && O[g(N)]; return P ? q(P, N) : null; }
function s(M, N, O, P) { var Q = c().peso.pecas[g(M)], R = Q && Q[[N, O, P && g(P) !== g(O) ? P : ""].join("|")]; return R ? q(R, R[3], R[4]) : null; }
function t(M, N) {
var O = {}, P = [], Q = [], R = []; g(N).split("/").forEach(function (T) { if (T && !O[T]) { O[T] = 1; P.push(T); } });
if (P.length < 2) { var S = r(M, N); return S ? { lista: [S] } : null; }
P.forEach(function (T) { var U = r(M, T); if (U) R.push(U); else Q.push(T); });
if (!R.length) return null;
if (Q.length) return { motivo: "o fabricante dá só o peso de parte do conjunto (" + R.map(function (T) { return T.cod + ": " + g(T.g / 1000).replace(".", ",") + " kg"; }).join("; ") + "); falta o código " + Q.join(", ") };
return { lista: [{ g: R.reduce(function (T, U) { return T + U.g; }, 0), refs: R[0].refs, obs: "soma dos códigos " + P.join(" e "), cod: g(N) }] };
}
function u(M) { return [[[g(M.Fabricante), g(M.Linha)].filter(Boolean).join(", "), M.Pagina_ficha ? "p. " + M.Pagina_ficha : "", g(M.Link_ficha)]]; }
function v(M) {
if (!c()) return { motivo: "os dados de peso não carregaram" };
var N = M.obj || {}, O = M.valores || {}, P, Q;
if (M.classe === "conexao" && (Q = s(N.material, N.tipo, N.dn, N.dn2) || (N.tipo === "reducao" && N.dn2 ? s(N.material, "bucha", N.dn, N.dn2) || s(N.material, "luva_reducao", N.dn, N.dn2) : null))) return { lista: [Q] };
if (M.classe === "peca" && (Q = s("peca", N.peca, N.dn, "") || s(N.material, N.peca, N.dn, ""))) return { lista: [Q] };
if (M.foto && (Q = r(M.foto.fabricante, M.foto.codigo))) return { lista: [Q] };
if (M.classe === "acessorio" && (P = c().produtos[g(N.acessorio) + "." + g(N.variante)]) && P.peso && P.peso.g[g(N.dn)] != null) return { lista: [{ g: P.peso.g[g(N.dn)], refs: [p(P.peso.f, P.peso.p)], obs: "" }] };
if (M.classe === "familia") {
if (h(O.Peso_kg) > 0) return { lista: [{ g: O.Peso_kg * l, refs: u(O), obs: "" }] };
if ((Q = t(O.Fabricante, O.Codigo))) return Q;
P = /\bpeso\s+(\d+(?:[.,]\d+)?)\s*kg\b/i.exec(g(O.Cotas_ficha)); if (P) return { lista: [{ g: Number(P[1].replace(",", ".")) * l, refs: u(O), obs: "" }] };
return { motivo: "a ficha do fabricante não traz o peso deste modelo" };
}
var R = [], S = {};
f(M.ficha && M.ficha.comercial && M.ficha.comercial.fabricante).forEach(function (T) { var U = r(T.fabricante, T.codigo); if (U && !S[U.g]) { S[U.g] = 1; R.push(U); } });
return R.length ? { lista: R } : { motivo: "o catálogo carregado não traz o peso deste código" };
}
function w(M, N) {
if (!c()) return { motivo: "os dados de peso não carregaram" };
var O = c().massaTubo, P = O[M.material] || O[g(M.material) + "." + (M.pn || "")], Q = P && P.kgm[g(M.dn)];
if (Q == null) return { motivo: "nem a norma nem o catálogo carregado traz a massa deste tubo" };
var R = { kgm: Q, aguaKgm: null, refs: [p(P.f, P.p || P.t)], obs: P.obs || "", di: null };
var S = N && N.hidraulica && N.hidraulica.diametroInterno ? h(N.hidraulica.diametroInterno.valor) : null, T = null;
if (S) { T = Math.PI * (S / 1000) * (S / 1000) / 4; R.di = S; }
else {
var U = c().linhas[M.material], V = U && c().materiais[U.material], W = (U && U.campos && U.campos.densidade) || (V && V.campos.densidade), X = h(M.diametro);
if (W && h(W.v) && X) T = Math.PI * X * X / 4 - Q / (W.v * 1000);
}
if (T > 0) R.aguaKgm = T * n();
return R;
}
function x(M) { var N = null; try { N = d().listaMaterial({}, [{ famId: M.famId, tipoId: M.tipoId }])[0]; } catch (O) { N = null; } return g(N && N.descricao) || g(M.famId); }
var y = { ventilacao: 1, gas: 1, frigorigeno: 1 };
function z(M) { var N = e().SISTEMAS[M], O = N && N.grupo; return !!N && O !== "eletrica" && O !== "bandeja" && O !== "ar"; }
function A(M) {
var N = [];
f(M).forEach(function (O) { var P = O ? h(O.elevacao) : null; if (P != null && !/funda|sondag|estaca|sapata/i.test(g(O.nome)) && !N.some(function (Q) { return Math.abs(Q.cota - P) < 0.01; })) N.push({ id: g(O.id), nome: g(O.nome) || "Nível", cota: P }); });
N.sort(function (O, P) { return O.cota - P.cota; });
return N.map(function (O) { return { id: O.id, nome: O.nome, cota: O.cota, metros: 0, vazio: 0, agua: 0, n: 0, semPeso: 0 }; });
}
function B(M, N) { var O, P = M[0]; for (O = 0; O < M.length; O++) if (M[O].cota <= N + m) P = M[O]; return P; }
function C(M) {
M = M || {}; if (!c() || !e() || !d()) return null;
var N = M.estado || {}, O = M.rede || e().rede(N, M.avaliarFam), P = d(), Q = A(M.niveis); if (!Q.length) Q = [{ id: "", nome: "Modelo", cota: -Infinity, metros: 0, vazio: 0, agua: 0, n: 0, semPeso: 0 }];
var R = b("HidFotos", "./hidfotos.js"), S = e().trechosSemTubo ? e().trechosSemTubo(O) : {}, T = {}, U = {}, V = {}, W = [], X = {}, Y = [], Z = [];
var _ = { n: 0, comPeso: 0, metros: 0, vazio: 0, agua: 0 };
function $(da) { if (!V[da]) { V[da] = { id: da, nome: da === "aparelhos" ? "Aparelhos, caixas e equipamentos" : e().SISTEMAS[da].nome, n: 0, comPeso: 0, metros: 0, vazio: 0, agua: 0 }; W.push(da); } return V[da]; }
function aa(da, ea, fa, ga, ha, ia, ja, ka, la, ma, na) {
var oa = $(ea), pa = ga != null; _.n++; oa.n++;
if (pa) { _.comPeso++; oa.comPeso++; } else { var qa = fa + "|" + la; if (!X[qa]) { X[qa] = { nome: fa, motivo: la, n: 0 }; Y.push(qa); } X[qa].n++; }
[_, oa].forEach(function (sa) { sa.vazio += ga || 0; sa.agua += ha || 0; sa.metros += ia || 0; });
ja.forEach(function (sa) { var ta = sa[0], ua = sa[1]; ta.vazio += (ga || 0) * ua; ta.agua += (ha || 0) * ua; ta.metros += (ia || 0) * ua; ta.n += ua; if (!pa) ta.semPeso++; });
var ra = U[da]; if (ra && ma) { if (pa && ra.kg != null) ra.kg += ga; else { ra.kg = null; ra.motivo = ra.motivo || la; } return; }
U[da] = { kg: pa ? ga : null, agua: ha || 0, refs: ka || [], motivo: pa ? "" : la, nome: fa, porMetro: !!na };
}
function ba(da) { var ea = b("FamiliaFicha", "./familiaficha.js"), fa = null, ga = "ficha|" + da.famId; if (!ea) return null; if (!(ga in T)) T[ga] = ea.achar(da.famId); try { fa = ea.massa(T[ga], da.tipoId, da.inst); } catch (ha) { fa = null; } return fa && fa.kg ? { g: fa.kg * l, refs: [["ficha da família", fa.ref]] } : null; }
function ca(da) { return f(da.lista).reduce(function (ea, fa) { return !ea || fa.g > ea.g ? fa : ea; }, null); }
f(O.trechos).forEach(function (da) {
if (!z(da.sistema)) return;
var ea = [da.material, da.dn, da.pn || ""].join("|"), fa = T[ea] || (T[ea] = w(da, P.tubo(da.material, da.dn))), ga = S[g(da.id)] ? 0 : h(da.comprimento) || 0, ha;
var ia = Math.min(da.p1.y, da.p2.y), ja = Math.max(da.p1.y, da.p2.y);
if (ja - ia < 1e-6) ha = [[B(Q, ia), 1]];
else { ha = []; Q.forEach(function (ka, la) { var ma = la ? ka.cota - m : -Infinity, na = la + 1 < Q.length ? Q[la + 1].cota - m : Infinity, oa = Math.min(ja, na) - Math.max(ia, ma); if (oa > 1e-9) ha.push([ka, oa / (ja - ia)]); }); }
if (!ga) { U[da.id] = { kg: 0, agua: 0, refs: [], motivo: "", nome: "junta direta, sem tubo" }; return; }
aa(da.id, da.sistema, "Tubo DN " + da.dn + " " + ((e().MATERIAIS[da.material] || {}).nome || da.material), fa.motivo ? null : fa.kgm * ga, fa.motivo || y[da.sistema] || !fa.aguaKgm ? 0 : fa.aguaKgm * ga, ga, ha, fa.refs, fa.motivo, false, true);
});
f(O.conexoes).forEach(function (da) {
if (!z(da.sistema)) return;
var ea = e().partesConexao ? e().partesConexao(da) : [da];
ea.forEach(function (fa, ga) {
var ha = ["cx", fa.material, fa.tipo, fa.dn, fa.dn2 || "", fa.chave || ""].join("|"), ia = T[ha];
if (!ia) {
var ja = fa.dn2 && g(fa.dn2) !== g(fa.dn) ? fa.dn2 : null, ka = R && R.daPeca ? R.daPeca({ material: fa.material, tipo: fa.tipo, dn: fa.dn, dn2: ja }) : null;
var la = (fa.chave && P.conexao(fa.tipo, fa.material, fa.chave)) || (ja ? P.conexao(fa.tipo, fa.material, fa.dn + "x" + ja) || (/^(reducao|bucha_longa|luva_reducao)$/.test(fa.tipo) ? P.conexao("bucha", fa.material, fa.dn + "x" + ja) : null) : P.conexao(fa.tipo, fa.material, fa.dn));
ia = T[ha] = v({ classe: "conexao", obj: fa, ficha: la, foto: ka && ka.codigo ? ka : null });
}
var ma = ca(ia);
aa(da.id, fa.sistema || da.sistema, (fa.nome || fa.tipo) + " DN " + fa.dn + (fa.dn2 && g(fa.dn2) !== g(fa.dn) ? " x " + fa.dn2 : ""), ma ? ma.g / l : null, 0, 0, [[B(Q, da.y), 1]], ma && ma.refs, ia.motivo, ga > 0);
});
});
f(O.acessorios).forEach(function (da) {
if (!z(da.sistema)) return;
var ea = v({ classe: "acessorio", obj: da, ficha: P.acessorio(da.acessorio, da.variante, da.dn) }), fa = ca(ea);
aa(da.id, da.sistema, da.nome + " DN " + da.dn, fa ? fa.g / l : null, 0, 0, [[B(Q, da.centro.y), 1]], fa && fa.refs, ea.motivo);
});
f(O.pecas).forEach(function (da) {
if (!z(da.sistema)) return;
var ea = v({ classe: "peca", obj: da, ficha: P.peca(da.peca, da.dn) }), fa = ca(ea);
aa(da.id, da.sistema, ((e().PECAS || {})[da.peca] || {}).nome || da.peca, fa ? fa.g / l : null, 0, 0, [[B(Q, h(da.y) || 0), 1]], fa && fa.refs, ea.motivo);
});
f(N.familias).forEach(function (da) {
if (!da || !/^hid-/.test(g(da.famId)) || !P.familia(da.famId)) return;
var ea = null; try { ea = M.avaliarFam(da.famId, da.tipoId, da.inst || {}); } catch (pa) { ea = null; }
var fa = (ea && ea.valores) || {}, ga = v({ classe: "familia", obj: da, famId: da.famId, tipoId: da.tipoId, valores: fa }), ha = ca(ga) || ba(da), ia = h(fa.Volume_L) || h(fa.Volume_boiler_L) || 0;
var ja = "nome|" + da.famId + "|" + da.tipoId, ka = (T[ja] || (T[ja] = x(da))) + (ia ? ", " + j(ia, 0) + " L" : ""), la = B(Q, h(da.y) || 0), ma = ia ? ia / l * n() : 0;
aa(da.id, "aparelhos", ka, ha ? ha.g / l : null, ma, 0, [[la, 1]], ha && ha.refs, ga.motivo);
if (ma) {
var na = h(fa.Diametro_base) || h(fa.Diametro), oa = na ? Math.PI * na * na / 4 : null;
Z.push({ id: da.id, nome: ka, fabricante: g(fa.Fabricante), litros: ia, nivel: la.nome, x: h(da.x), y: h(da.y), z: h(da.z), agua: ma, vazio: ha ? ha.g / l : null, base_m2: oa, kNm2: oa ? o(ma + (ha ? ha.g / l : 0)) / oa : null });
}
});
return { porId: U, sistemas: W.map(function (da) { return V[da]; }), niveis: Q.filter(function (da) { return da.n > 0; }), reservatorios: Z, total: _,
faltam: Y.map(function (da) { return X[da]; }).sort(function (da, ea) { return ea.n - da.n; }) };
}
var D = ["Cheio = peça mais a água. Esgoto e pluvial entram com a seção plena; a água dentro das conexões e dos sifões não está somada.",
"Peso próprio das instalações: não substitui a sobrecarga de uso nem o peso do enchimento, do shaft e das abraçadeiras."];
function E(M) {
var N = [];
M.sistemas.forEach(function (O) { N.push(["Sistema", O.nome, O.metros, O.vazio, O.vazio + O.agua, O.comPeso + " de " + O.n]); });
M.niveis.forEach(function (O) { N.push(["Pavimento", O.nome, O.metros, O.vazio, O.vazio + O.agua, ""]); });
N.push(["Total", "Instalações do projeto", M.total.metros, M.total.vazio, M.total.vazio + M.total.agua, M.total.comPeso + " de " + M.total.n]);
return N;
}
var F = ".hpe-rol{overflow-x:auto;margin-bottom:8px} .hpe-t{width:100%;border-collapse:collapse;font-size:12px} .hpe-t th,.hpe-t td{padding:4px 6px;text-align:right;vertical-align:top;border:0;border-bottom:1px solid var(--linha,#ddd);font-variant-numeric:tabular-nums}" +
" .hpe-t th{font-weight:600;background:none;white-space:nowrap} .hpe-t td{white-space:nowrap} .hpe-t .hpe-e{text-align:left;min-width:90px;white-space:normal} .hpe-tot{margin:8px 0;font-size:13px} .hpe-nota{margin:4px 0 0;font-size:11.5px;opacity:.8} .hpe-falta{margin:6px 0} .hpe-falta summary{cursor:pointer;font-size:12px}";
function G(M, N) {
var O = M.map(function (Q, R) { var S = N.map(function (T) { return g(Array.isArray(T[R]) ? T[R][0] : T[R]); }).filter(Boolean); return !S.length || !/^[\d.,]+( de \d+| k[gN](\/m²)?| m)?$/.test(S[0]); });
function P(Q, R) { return "<tr>" + Q.map(function (S, T) { return "<" + R + (O[T] ? ' class="hpe-e"' : "") + ">" + (Array.isArray(S) ? S.map(i).join("<br>") : i(S)) + "</" + R + ">"; }).join("") + "</tr>"; }
return '<div class="hpe-rol"><table class="hpe-t"><thead>' + P(M, "th") + "</thead><tbody>" + N.map(function (Q) { return P(Q, "td"); }).join("") + "</tbody></table></div>";
}
function H(M) { var N = o(M); return j(N, N >= 10 ? 1 : N >= 0.1 || N === 0 ? 2 : N >= 0.01 ? 3 : N >= 0.001 ? 4 : 5) + " kN"; }
function I(M) { return j(M, M >= 100 ? 1 : M >= 1 || M === 0 ? 2 : 3) + " kg (" + H(M) + ")"; }
function J(M) {
if (!M || !M.total.n) return "";
function N(S) { return [j(S, 1) + " kg", H(S)]; }
function O(S) { return E(M).filter(function (T) { return T[0] === S; }).map(function (T) { return [T[1], T[2] ? j(T[2], 1) + " m" : "", N(T[3]), N(T[4])].concat(S === "Pavimento" ? [] : [T[5]]); }); }
var P = ["Tubo", "Vazio", "Cheio de água"], Q = M.total;
var R = '<p class="hpe-tot"><b>' + I(Q.vazio + Q.agua) + "</b> com água · " + I(Q.vazio) + " sem água · " + Q.comPeso + " de " + Q.n + " peças com peso</p>";
R += "<h4>Por pavimento que segura</h4>" + G(["Pavimento"].concat(P), O("Pavimento"));
R += "<h4>Por sistema</h4>" + G(["Sistema"].concat(P, ["Com peso"]), O("Sistema").concat(O("Total")));
if (M.reservatorios.length) R += "<h4>Reservatórios cheios (carga concentrada)</h4>" + G(["Reservatório", "Vazio", "Cheio de água", "Na base"], M.reservatorios.map(function (S) {
var T = S.agua + (S.vazio || 0); return [[S.nome, S.nivel], S.vazio == null ? "sem dado" : N(S.vazio), N(T), S.base_m2 ? [j(T / S.base_m2, 0) + " kg/m²", j(S.kNm2, 2) + " kN/m²", "em " + j(S.base_m2, 2) + " m²"] : "sem dado"]; }));
if (M.faltam.length) R += '<details class="hpe-falta"><summary>' + M.faltam.length + " tipo(s) de peça sem peso no catálogo, fora desta soma</summary>" + G(["Peça", "Qtd.", "Por quê"], M.faltam.map(function (S) { return [S.nome, S.n, S.motivo]; })) + "</details>";
return R + D.map(function (S) { return '<p class="hpe-nota">' + i(S) + "</p>"; }).join("");
}
function K(M) {
function N(P) { P = g(P); return /[;"\n\r]/.test(P) ? '"' + P.replace(/"/g, '""') + '"' : P; }
var O = [["Grupo", "Item", "Tubo (m)", "Vazio (kg)", "Vazio (kN)", "Cheio (kg)", "Cheio (kN)", "Peças com peso"]];
E(M).forEach(function (P) { O.push([P[0], P[1], j(P[2], 2), j(P[3], 2), j(o(P[3]), 3), j(P[4], 2), j(o(P[4]), 3), P[5]]); });
M.reservatorios.forEach(function (P) { var Q = P.agua + (P.vazio || 0), R = P.vazio == null; O.push(["Reservatório", P.nome + " (" + P.nivel + ")", "", R ? "sem dado" : j(P.vazio, 2), R ? "sem dado" : j(o(P.vazio), 3), j(Q, 2), j(o(Q), 3), P.kNm2 ? j(Q / P.base_m2, 0) + " kg/m² (" + j(P.kNm2, 2) + " kN/m²) na base" : ""]); });
M.faltam.forEach(function (P) { O.push(["Sem peso", P.nome, "", "", "", "", "", P.n + " peça(s): " + P.motivo]); });
return O.map(function (P) { return P.map(N).join(";"); }).join("\r\n");
}
var L = { VERSAO: 1, daPeca: v, doTubo: w, modelo: C, linhas: E, AVISOS: D, html: J, csv: K, kN: o, kNTxt: H, peso: I, CSS: F };
a.HidPeso = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
