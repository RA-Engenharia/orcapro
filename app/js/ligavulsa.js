/*RA:f3032760b2a4cdb4eaa4cfb9e4e4e170:d31c8a54f23ebab9d57c3c5b2f8117a7*/
(function (a) {
"use strict";
function b(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(q, r) { if (q == null || q === "") return r; var s = Number(String(q).replace(",", ".")); return isFinite(s) ? s : r; }
function e(q, r) { if (q == null || !isFinite(q)) return "-"; r = r == null ? 2 : r; return (Math.round(q * Math.pow(10, r)) / Math.pow(10, r)).toFixed(r).replace(".", ","); }
var f = [["PerfisAco", "./perfisaco.js"], ["BimArq", "./bimarq.js"], ["BimEdit", "./bimedit.js"], ["BimPrecisao", "./bimprecisao.js"], ["BimMetalNorma", "./metalnorma.js"],
["BimMetal", "./metalpeca.js"], ["MetalCriar", "./metalcriar.js"], ["BimMetalLig", "./metalligacao.js"], ["AcoMateriais", "./acomateriais.js"], ["AcoSecao", "./acosecao.js"],
["AcoDim8800", "./acodim8800.js"], ["AcoLigCalc", "./acoligcalc.js"], ["AcoDimensionar", "./acodimensionar.js"], ["AcoLigTipos", "./acoligtipos.js"], ["AcoLigCalc2", "./acoligcalc2.js"], ["AcoLigSugere", "./acoligsugere.js"]];
function g() {
var q = {}, r = [];
f.forEach(function (s) { var t = b(s[0], s[1]); if (t && !a[s[0]] && typeof require === "function") a[s[0]] = t; if (!t) r.push(s[0]); q[s[0]] = t; });
q.falta = r; return q;
}
var h = [["vp-mesa", "Viga na mesa do pilar"], ["vp-alma", "Viga na alma do pilar"], ["vv", "Viga apoiada em viga"], ["emenda", "Emenda de viga"]];
var i = { "vp-mesa": "viga-mesa-pilar", "vp-alma": "viga-alma-pilar", "vv": "viga-viga", "emenda": "emenda-viga" };
function j() {
var q = b("AcoLigTipos", "./acoligtipos.js"), r = [], s = {};
if (!q) return r;
q.TIPOS.forEach(function (t) {
if (t.meio === "soldada" || s[t.id]) return;
if (!t.aplicacoes || !t.aplicacoes.some(function (u) { return /pilar|viga-viga|emenda-viga/.test(u); })) return;
s[t.id] = 1; r.push([t.id, t.nome]);
});
return r;
}
function k(q) {
return { sit: q.sit || "vp-mesa", viga: q.viga || "", apoio: q.apoio || "", aco: q.aco || "ASTM A572 Gr.50", rigido: q.rigido === "sim" || q.rigido === true,
V: Math.abs(d(q.V, 0)), M: Math.abs(d(q.M, 0)), N: d(q.N, 0), topo: q.topo === "termina" ? "termina" : "continua", topos: q.topos === "baixa" ? "baixa" : "alinhados",
desnivel: d(q.desnivel, 100), tipologia: q.tipologia || "auto", campo: q.campo !== "nao" };
}
function l(q, r, s) {
var t = q.MetalCriar, u = 4, v = 0, w = s || 0;
function x(B) { if (B && !B.erro) B.id = "lig" + (++v); return B; }
var y, z;
if (r.sit === "emenda") {
y = x(t.barra([0, u, 0], [1.2 - w, u, 0], { ferr: "viga", cat: r.viga }));
z = x(t.barra([1.2 + w, u, 0], [2.4, u, 0], { ferr: "viga", cat: r.viga }));
} else if (r.sit === "vv") {
z = x(t.barra([0, u, -0.8], [0, u, 0.8], { ferr: "viga", cat: r.apoio }));
var A = r.topos === "baixa" ? u - Math.max(0, r.desnivel) / 1000 : u;
y = x(t.barra([0, A, 0], [1.2, A, 0], { ferr: "viga", cat: r.viga }));
} else {
z = x(t.pilar([0, 0, 0], { base: u - 1.2, topo: r.topo === "termina" ? u : u + 0.8, cat: r.apoio, giro: r.sit === "vp-alma" ? 90 : 0 }));
y = x(t.barra([0, u, 0], [1.2, u, 0], { ferr: "viga", cat: r.viga }));
}
return { viga: y, apoio: z };
}
function m(q) {
var r = c(), s = k(q || {}), t = g();
if (t.falta.length) return r.invalido("lig-avulsa", "Faltam motores de ligação: " + t.falta.join(", ") + ".");
if (!h.some(function (K) { return K[0] === s.sit; })) return r.invalido("lig-avulsa", "Escolha a situação da ligação.");
if (!s.viga) return r.invalido("lig-avulsa", "Escolha o perfil da viga.");
if (s.sit !== "emenda" && !s.apoio) return r.invalido("lig-avulsa", "Escolha o perfil do apoio (pilar ou viga principal).");
if (!(s.V > 0 || s.M > 0 || Math.abs(s.N) > 0)) return r.invalido("lig-avulsa", "Informe os esforços de cálculo na ligação.");
if (!s.rigido && s.M > 0 && s.sit !== "emenda") return r.invalido("lig-avulsa", "Nó rotulado não passa momento: zere o momento ou marque a ligação como rígida.");
var u = t.AcoMateriais.aco(s.aco); if (!u) return r.invalido("lig-avulsa", "Escolha o aço.");
var v = l(t, s);
if (!v.viga || v.viga.erro || !v.apoio || v.apoio.erro) return r.invalido("lig-avulsa", (v.viga && v.viga.erro) || (v.apoio && v.apoio.erro) || "Perfil não encontrado no catálogo.");
var w = t.AcoLigSugere, x = w.analisar([v.viga, v.apoio], {});
if (!x.ok) return r.invalido("lig-avulsa", x.motivo || "Não entendi o encontro dessas peças.");
x.pecas.forEach(function (K) { K.aco = { id: u.id, fy: u.fy, fu: u.fu }; });
if (s.sit === "emenda") s.rigido = true;
x.entradaExtra = { comAxial: true };
if (s.sit === "vp-mesa" || s.sit === "vp-alma") x.entradaExtra.nVigasNo = 1;
x.no = { rigido: s.rigido, fonte: "informado", texto: s.rigido ? "nó rígido (informado)" : "nó rotulado (informado)" };
x.esforcos = [{ comb: "ELU", V: s.V, M: s.M, N: s.N }]; x.estimativa = false; x.origemEsforcos = "informados";
var y = w.sugerir(x, s.campo ? { execucao: "parafusada" } : {});
if (!y.ok || !y.opcoes.length) return r.invalido("lig-avulsa", y.motivo || "Nenhuma tipologia para este encontro.");
var z = y.todasOpcoes || y.opcoes;
var A = Math.max(1, 0.05 * s.V);
function B(K) { return !!(K.resultado && K.resultado.axialIgnorada > A); }
var C = s.tipologia === "auto" ? (z.filter(function (K) { return K.passa && !B(K) && !(K.avisos || []).some(function (L) { return /INCOER/.test(L); }); })[0] || z.filter(function (K) { return !B(K); })[0] || y.opcoes[0]) : z.filter(function (K) { return K.tipologia === s.tipologia; })[0];
if (!C) return r.invalido("lig-avulsa", "Essa tipologia não serve para este encontro. Escolha Automática ou uma destas: " + z.map(function (K) { return K.nome; }).join("; ") + ".");
var D = r.novo("lig-avulsa"), E = C.resultado || {};
(E.verificacoes || []).forEach(function (K) { D.ver(K.nome, K.solicitante, K.resistencia, K.unidade || "", { item: K.item || "" }); });
(E.naoVerificado || []).forEach(function (K) { if (B(C) && /^Força axial da viga/.test(K)) return;
var L = typeof K === "string" ? K : (K.tema || "") + " " + (K.motivo || "");
if (/^Momento resistente pelo método/.test(L) && E.dimensoes && E.dimensoes.enrijecedores) L += " Este valor é um limite inferior: não conta os enrijecedores do pilar, que as verificações acima contam.";
D.pendencia(L); });
if (B(C)) D.ver("Força axial na ligação", Math.abs(s.N), null, "kN", { sit: "falha", obs: "este tipo não tem conta com força axial" + (s.sit === "vv" ? ": leve a força axial por outro caminho (contraventamento, laje) ou use outra solução" : ": escolha Automática, chapa simples ou uma ligação de momento") });
[].concat(E.bloqueante || []).forEach(function (K) { D.ver("Item que bloqueia a ligação (não verificado)", null, null, "", { sit: "falha", obs: String(K) }); });
var F = null, G = C.aplicar, H = {};
H[v.viga.id] = v.viga; H[v.apoio.id] = v.apoio;
if (G && s.sit === "emenda" && G.macro === "chapaExtremidade") { v = l(t, s, (G.par && G.par.t) || 0); H = {}; H[v.viga.id] = v.viga; H[v.apoio.id] = v.apoio; }
if (G && t.BimMetalLig[G.macro]) {
F = t.BimMetalLig[G.macro].apply(t.BimMetalLig, G.ordem.map(function (K) { return H[K]; }).concat([G.par]));
if (!F.ok) { D.pendencia("Desenho: " + (F.motivo || F.erro || "a macro não montou as peças.")); F = null; }
} else D.pendencia("Esta tipologia não tem desenho automático: só o cálculo.");
if (F) n(t, v, G, F).forEach(function (K) { D.pendencia(K); });
if (E.dimensoes && E.dimensoes.diagonal) D.pendencia("Diagonal de reforço na alma do pilar: calculada, mas sem desenho.");
var I = [];
if (F) {
(F.conferencia || []).forEach(function (K) { (K.avisos || []).forEach(function (L) { var M = L && L.texto ? L.texto : String(L); I.push(K.peca + ": " + M); }); });
(F.avisos || []).forEach(function (K) { if (/mínimo|máximo|não cabe|menos que/.test(K) && I.indexOf(K) < 0) I.push(K); });
var J = []; I.forEach(function (K) { if (J.indexOf(K) < 0) J.push(K); }); I = J;
D.ver("Distâncias dos furos e encaixe (NBR 8800, 6.3.9 a 6.3.12)", null, null, "", I.length ? { sit: "atencao", obs: I.length + " aviso(s): " + I.slice(0, 3).join(" · ") + (I.length > 3 ? " · e mais " + (I.length - 3) : "") } : { sit: "ok", obs: "nenhum aviso" });
}
(C.avisos || []).forEach(function (K) { D.aviso(K); });
(E.notas || []).forEach(function (K) { D.aviso(K); });
if (!C.passa && !D.temFalha()) D.ver("A ligação não passa: " + (E.governante || "veja os reforços"), null, null, "", { sit: "falha" });
(C.reforcos || []).forEach(function (K) { D.aviso("Reforço: " + (typeof K === "string" ? K : (K.texto || K.nome || ""))); });
D.premissa("Encontro", h.filter(function (K) { return K[0] === s.sit; })[0][1] + " · " + s.viga + (s.sit === "emenda" ? "" : " em " + s.apoio), "informado");
D.premissa("Esforços de cálculo", "V = " + e(s.V, 1) + " kN · M = " + e(s.M, 1) + " kN·m · N = " + e(s.N, 1) + " kN", "informados (combinação última)");
D.premissa("Tipologia", C.nome + " — " + (C.justificativa || ""), C.regra ? "regra " + C.regra.id : "");
D.premissa("Aço das peças", u.id + " · chapas ASTM A36 (quando há chapa)", "informado");
if (Math.abs(s.N) > 0 && /^vp-/.test(s.sit) && /^chapa-(simples|dupla)/.test(C.tipologia) && !B(C)) D.pendencia("Força axial na " + (s.sit === "vp-alma" ? "alma" : "mesa") + " do pilar: a flexão local do pilar no ponto da chapa não foi verificada.");
if (x.entradaExtra.nVigasNo === 1 && s.rigido) D.premissa("Vigas no nó", "uma só, de um lado do pilar", "com outra viga do lado oposto, confira o painel da alma");
D.pendencia("Pilar, viga e solda de fábrica: conferir no projeto da estrutura (aqui só a ligação).");
D.norma("NBR 8800:2008");
return D.fechar({
assinatura: r.assinatura(q),
dados: { entrada: s, tipologia: C.tipologia, nome: C.nome, passa: C.passa && !B(C), razao: E.razao, governante: E.governante, resumoDesenho: F ? F.resumo : (E.resumo || ""), conferencia: I,
opcoes: z.map(function (K) { return { tipologia: K.tipologia, nome: K.nome, passa: K.passa && !B(K), semAxial: B(K), razao: K.resultado && K.resultado.razao, temDesenho: !!K.aplicar, escolhida: K === C }; }),
fora: (y.fora || []).map(function (K) { return { nome: K.nome || K.tipologia, motivo: K.motivo }; }),
membros: o(v, F), geo: F, aco: u.id }
});
}
function n(q, r, s, t) {
var u = q.BimMetal, v = u.membro(r.apoio), w = u.membro(r.viga), x = [];
if (!v || !w) return x;
var y = (w.Pref[1] - v.Pref[1]) * (v.X[1] < 0 ? -1 : 1) - v.xOff, z = w.s.alt / 2 - d(w.perfil.tf, 0.01) / 2;
(s.enrijecedores || []).forEach(function (A) {
var B = A.t || 0.0125;
[y + z, y - z].forEach(function (C) {
var D = q.BimMetalLig.enrijecedor(r.apoio, { x: Math.max(B / 2 + 0.002, Math.min(v.L - B / 2 - 0.002, C)), t: B, lig: t.lig, aco: A.aco || undefined });
if (D.ok) { t.pecas = t.pecas.concat(D.pecas); t.conferencia = (t.conferencia || []).concat(D.conferencia || []); } else x.push("Enrijecedor do pilar sem desenho: " + (D.motivo || ""));
});
});
(s.reforcos || []).forEach(function (A) {
var B = q.BimMetalLig.reforcoAlma(r.apoio, { x: y, t: A.t || 0.008, altura: w.s.alt + 0.2, lig: t.lig, aco: A.aco || undefined });
if (B.ok) t.pecas = t.pecas.concat(B.pecas); else x.push("Chapa de reforço da alma sem desenho: " + (B.motivo || ""));
});
return x;
}
function o(q, r) {
var s = {}; s[q.viga.id] = q.viga; s[q.apoio.id] = q.apoio;
if (r) (r.ajustes || []).forEach(function (t) { if (t && t._apos && s[t.id]) { s[t.id] = t._apos; s[t.id].id = t.id; } });
return [s[q.viga.id], s[q.apoio.id]];
}
var p = { calcular: m, tipologias: j, motores: g, SITUACOES: h, APLIC: i };
a.LigAvulsa = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
