/*RA:8c416ca93c77c93482001f16b7efb907:1f4412bcc683c6670208867be1f41964*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function c() { return b("EsqRegras", "./esqregras.js"); }
function d() { return b("EsqAuto", "./esqauto.js"); }
function e() { return b("EsqCodigo", "./esqcodigo.js"); }
function f(m) { return Array.isArray(m) ? m : []; }
function g(m) { return (Math.round(m * 100) / 100).toFixed(2).replace(".", ","); }
function h(m) { return Math.round(m * 10000) / 10000; }
function i(m, n) {
var o = {}; Object.keys(m || {}).forEach(function (p) { o[p] = m[p]; });
o.familias = f(m && m.familias).filter(function (p) { return p && String(p.id) !== String(n); });
return o;
}
function j(m, n, o) {
var p = m.eixoU(n.rotY), q = m.eixoN(n.rotY), r = o.maoDireita ? 1 : -1, s = o.abreFora ? 1 : -1;
var t = m.ptParede(n, o.t + r * o.folha / 2, s * n.espessura / 2), u = [-r * p[0], -r * p[1]], v = [s * q[0], s * q[1]], w = [];
for (var x = 1; x <= 6; x++) for (var y = 0; y <= 12; y++) { var z = o.folha * 0.98 * x / 6, A = Math.PI / 180 * (3 + 87 * y / 12); w.push([t[0] + z * (Math.cos(A) * u[0] + Math.sin(A) * v[0]), t[1] + z * (Math.cos(A) * u[1] + Math.sin(A) * v[1])]); }
function B(C) { var D = [C[0] - t[0], C[1] - t[1]], E = D[0] * u[0] + D[1] * u[1], F = D[0] * v[0] + D[1] * v[1]; return E >= -1e-3 && F >= 0.01 && E * E + F * F <= o.folha * o.folha; }
return { pts: w, tem: B, lado: s };
}
function k(m) {
m = m || {};
var n = c(), o = d(), p = e(), q = p.resolver(m.municipio), r = p.usoValido(m.uso), s = n.criterios(m.criterios, q), t = m.estado, u = m.avaliarFam;
var v = o.leitura(t, u), w = [], x = null;
function y(O, P, Q, R, S, T, U) {
w.push({ tipo: O, codigo: O, gravidade: P, nivel: Q, nivelRotulo: n.rotuloNivel(Q), titulo: R, texto: S, pecas: f(T).map(String), solucoes: f(U) });
}
function z(O, P) {
var Q = o.gerar({ estado: P || t, avaliarFam: u, ambientes: [O], criterios: m.criterios, acessivel: m.acessivel, municipio: m.municipio, uso: m.uso, loteId: "corr-" + O });
return Q.ok ? Q.ops : [];
}
function A(O, P) { return O.parede === P.paredeId && O.t >= P.t0 - 0.02 && O.t <= P.t1 + 0.02; }
var B = {}; v.ambientes.forEach(function (O) { B[O.id] = O; });
var C = v.ambientes.filter(function (O) { return O.tipo.id === "banheiro"; }).length;
var D = v.ambientes.filter(function (O) { return O.tipo.id === "dormitorio" || O.tipo.id === "suite"; }).map(function (O) { return { id: O.id, area: O.area }; });
var E = false;
var F = {}; f(t && t.ambientes).forEach(function (O) { if (O && O.calc) F[String(O.id)] = O.calc; });
function G(O) { var P = F[String(O)], Q = P ? Number(P.alturaVolume) : NaN; return isFinite(Q) && Q > 0 && P.forrosVolume && P.forrosVolume.length ? Q : null; }
if (q.aviso) y("ESQ_MUNICIPIO", "aviso", "C", "Código de obras: padrão nacional conservador", q.aviso + " " + q.conferir, [],
[{ id: "nota-mun", texto: "Escolha o município em Critérios das esquadrias. Sem regra cadastrada vale o padrão nacional conservador." }]);
v.ambientes.forEach(function (O) {
var P = O.tipo.def, Q = n.fracaoIluminacao(P, s), R = p.classeEfetiva(q, O.tipo.id, P.classe);
if (!O.tipo.casou) y("ESQ_NOME", "aviso", "C", "\"" + O.nome + "\": nome sem tipo conhecido", "Sem tipo, vale a regra mais restritiva (permanência prolongada). Renomeie (Sala, Quarto, Cozinha, Banheiro…) para a regra certa.", [O.id],
[{ id: "nota-nome", texto: "Renomeie o ambiente em Propriedades › Nome." }]);
if (R.pendente) y("ESQ_CLASSE_PENDENTE", "aviso", "X", "\"" + O.nome + "\": classificação pendente no código de obras", R.texto, [O.id],
[{ id: "nota-classe", texto: "Confirme a classificação com a Prefeitura; até lá vale a regra mais exigente (já aplicada)." }]);
p.conferirAmbiente(q, { id: O.id, nome: O.nome, tipoId: O.tipo.id, classe: R.classe, area: O.area, pe: O.pe, peMedio: G(O.id), pts: O.pts }, { uso: r, nBanheiros: C, dormitorios: D }).forEach(function (oa) {
y(oa.codigo, oa.gravidade, oa.nivel, oa.titulo, oa.texto, [O.id], [{ id: "nota-" + oa.codigo, texto: oa.solucao }]);
});
if (P.descoberto) {
var S = []; v.ambientes.forEach(function (oa) { if (oa.trechos.some(function (pa) { return pa.vizinho === O.id; })) S.push({ classe: p.classeEfetiva(q, oa.tipo.id, oa.tipo.def.classe).classe }); });
var T = {}; O.trechos.forEach(function (oa) { T[oa.paredeId] = 1; });
p.conferirPoco(q, { id: O.id, nome: O.nome, area: O.area, pts: O.pts, faces: Object.keys(T).length || null }, S).forEach(function (oa) {
y(oa.codigo, oa.gravidade, oa.nivel, oa.titulo, oa.texto, [O.id], [{ id: "nota-" + oa.codigo, texto: oa.solucao }]);
});
}
if (!Q || !P.janela || !P.janela.famId) return;
var U = 0, V = 0, W = [], X = O.trechos.filter(o.externo), Y = [], Z = [];
if (X.length) E = true;
X.forEach(function (oa) { v.vaos.forEach(function (pa) { if (A(pa, oa) && (pa.tipo === "janela" || pa.correr)) { var qa = pa.largura * pa.altura; U += qa * n.fatorIluminacao(pa.famId, s); V += pa.abre; W.push(pa.id); if (pa.abreIncerto) Z.push(pa.id); Y.push(pa.id + (pa.abreIncerto ? " (abertura não declarada pela família)" : " abre " + g(pa.abre) + " m² de " + g(qa) + " m²")); } }); });
var _ = Q.valor * O.area, $ = _ * s.ventilacaoDaIluminacao.valor, aa = Q.fonte, ba = O.tipo.classe === "transitoria" ? "1/8" : "1/6";
var ca = O.tipo.id === "banheiro" || O.tipo.id === "lavabo";
if (!W.length) {
if (!P.janela.exige) return;
if (ca) {
var da = b("ExaustAuto", "./exaustauto.js"), ea = da ? ((x = x || da.varrer({ estado: t, avaliarFam: u })).filter(function (oa) { return oa.id === String(O.id); })[0] || {}).exaustor || [] : [], fa = q.sanitario && O.tipo.id !== "lavabo" && r === "residencial_unifamiliar";
if (ea.length && !fa) return;
var ga = q.sanitario, ha = X.length ? [{ id: "gerar", texto: "Lançar basculante na parede externa", ops: z(O.id) }] : [{ id: "nota-mec", texto: "Sem parede externa: especifique exaustor ou duto de ventilação no projeto." }];
if (da && !ea.length) { var ia = da.resolver({ estado: t, avaliarFam: u, ambienteId: O.id, municipio: m.municipio }); if (ia.ok && ia.lote) ha.push({ id: "exaustor", texto: "Colocar exaustor (" + ia.equipamento.modelo + ", " + ia.caminho.nome + ")", ops: ia.ops }); }
if (ga && O.tipo.id === "lavabo") {
y("ESQ_BANHO_VENT", "aviso", ga.nivel, "\"" + O.nome + "\" sem janela", "Lavabo sem abertura para fora: " + ga.lavaboArtificial + " (" + q.sigla + ", art. " + ga.artAbertura + ", parágrafo único). Especifique o duto/poço ou exaustor no projeto. " + ga.duto + ".", [O.id], ha);
} else if (ga && r === "residencial_unifamiliar") {
y("ESQ_BANHO_VENT", "aviso", "B", "\"" + O.nome + "\" sem janela para espaço descoberto", "Em residência unifamiliar o banheiro deve ter abertura para espaço descoberto (" + q.sigla + ", art. " + ga.artAbertura + "); a ventilação indireta ou forçada por duto/chaminé do art. " + ga.artIndireta + " é das edificações não residenciais e residenciais verticais. Sem janela, " + (ga.laudoArtificial || "a ventilação artificial depende da Prefeitura") + ". " + ga.confirmar + "; " + (ga.seplan || "ponto a confirmar com a Prefeitura") + "." + (ea.length ? " O exaustor já está no modelo; faltam o laudo e a ART." : ""), [O.id],
ha.concat([{ id: "nota-laudo", texto: "Se não houver parede externa: especifique o exaustor e anexe laudo técnico + ART da ventilação artificial (art. " + ga.artAbertura + ", parágrafo único, VIII) e confirme com a Seplan." }]));
} else if (ga) {
y("ESQ_BANHO_VENT", "aviso", ga.nivel, "\"" + O.nome + "\" sem janela", "Sanitário sem abertura para fora: nesta edificação (" + (p.USOS[r] || r) + ") o art. " + ga.artIndireta + " admite ventilação indireta ou forçada. " + ga.duto + ".", [O.id], ha);
} else {
y("ESQ_BANHO_VENT", "aviso", "B", "\"" + O.nome + "\" sem janela", "Banheiro/lavabo sem abertura para fora: precisa de ventilação mecânica (exaustor) ou indireta (duto/poço), se o código de obras do município admitir. " + aa + ".", [O.id], ha);
}
return;
}
y("ESQ_SEM_JANELA", "erro", "B", "\"" + O.nome + "\" sem janela", "Ambiente de permanência " + (O.tipo.classe || "") + " sem abertura: exigido " + g(_) + " m² (" + ba + " de " + g(O.area) + " m²). " + aa + (q.padrao ? "" : "; abertura para espaço descoberto: art. 51") + ".", [O.id],
X.length ? [{ id: "gerar", texto: "Lançar a janela automática", ops: z(O.id) }] : [{ id: "nota-planta", texto: "O ambiente não tem parede externa: reveja a planta (pátio, poço de luz ou mudar o uso)." }]);
return;
}
if (U < _ - 1e-6) y("ESQ_ILUMINACAO", "erro", "B", "\"" + O.nome + "\": janela pequena (" + g(U) + " de " + g(_) + " m²)", "Iluminação ≥ " + ba + " da área do piso, contada pela área do VÃO (\"área das aberturas\"). " + aa + ".", [O.id].concat(W),
[{ id: "gerar", texto: "Completar a área com janela automática", ops: z(O.id) }]);
if (V < $ - 1e-6 && Z.length) y("ESQ_VENTILACAO", "aviso", "C", "\"" + O.nome + "\": ventilação não medida (" + Z.join(", ") + ")", "A ventilação é a área que ABRE da esquadria (≥ " + Math.round(s.ventilacaoDaIluminacao.valor * 100) + " % da iluminação exigida = " + g($) + " m²), mas a família de " + Z.join(", ") + " não declara a parte móvel (família importada, fixa ou sem movimento cadastrado): o que abre não foi medido. Medido nas demais: " + g(V) + " m². " + s.ventilacaoDaIluminacao.fonte + ".", [O.id].concat(W),
[{ id: "nota-abre", texto: "Confira com o fabricante a área de abertura de " + Z.join(", ") + "; se for fixa, troque por uma que abra (ou use Completar a ventilação)." }, { id: "gerar", texto: "Completar a ventilação com janela automática", ops: z(O.id) }]);
else if (V < $ - 1e-6) y("ESQ_VENTILACAO", "erro", "B", "\"" + O.nome + "\": ventilação " + g(V) + " de " + g($) + " m²", "Ventilação ≥ " + Math.round(s.ventilacaoDaIluminacao.valor * 100) + " % da iluminação exigida (" + g(_) + " m²), medida pela área que ABRE da esquadria, pela geometria da família: " + Y.join("; ") + ". " + s.ventilacaoDaIluminacao.fonte + ".", [O.id].concat(W),
[{ id: "gerar", texto: "Completar a ventilação com janela automática", ops: z(O.id) }]);
if (q.profundidade && O.pe > 0) {
var ja = [];
X.forEach(function (oa) {
var pa = v.porParede[oa.paredeId]; if (!pa) return;
v.vaos.forEach(function (qa) { if (A(qa, oa) && (qa.tipo === "janela" || qa.correr)) ja.push({ a: o.ptParede(pa, qa.t - qa.largura / 2, oa.lado * pa.espessura / 2), b: o.ptParede(pa, qa.t + qa.largura / 2, oa.lado * pa.espessura / 2), interno: oa.poco === true }); });
});
var ka = p.profundidade(q, O.pe, O.pts, ja);
if (ka && !ka.ok) {
var la = z(O.id);
y("ESQ_PROFUNDIDADE", q.gravidadeNovas, ka.nivel, "\"" + O.nome + "\": ponto mais afastado a " + g(ka.maxima) + " m da abertura (máximo " + g(ka.limite) + " m)",
"Nenhum compartimento é considerado iluminado e ventilado quando o ponto mais afastado dista da abertura mais de " + g(ka.fator) + " × o pé-direito (" + g(O.pe) + " m) = " + g(ka.limite) + " m, " + (ka.interno ? "para espaço interno" : "para espaço externo") + " (" + ka.citacao + ").", [O.id].concat(W),
la.length ? [{ id: "gerar", texto: "Acrescentar janela mais perto do ponto mais afastado", ops: la }] : [{ id: "nota-prof", texto: "Aproxime a abertura do fundo do ambiente (janela em outra parede) ou reduza a profundidade do ambiente a até " + g(ka.limite) + " m da abertura." }]);
}
}
var ma = o.faixaPeitoril ? o.faixaPeitoril(v, O, P.janela.peitoril) : { pf: P.janela.peitoril, regra: null }, na = ma.pf;
X.forEach(function (oa) {
v.vaos.forEach(function (pa) {
if (!A(pa, oa) || pa.tipo !== "janela" || !na) return;
if (pa.peitoril < na[0] - 1e-6 || pa.peitoril > na[1] + 1e-6) {
var qa = Math.min(na[1], Math.max(na[0], h(s.verga.valor - pa.altura)));
y("ESQ_PEITORIL", "aviso", "C", "Janela " + pa.id + " (" + O.nome + "): peitoril " + g(pa.peitoril) + " m", "A faixa do critério RA para " + O.tipo.rotulo.toLowerCase() + " é " + g(na[0]) + "–" + g(na[1]) + " m (prática de projeto, editável; NBR 15575-1:2013 13.2.6 recomenda ≤ 1,00 em sala e dormitório)" + (ma.regra ? "; aqui " + ma.regra : "") + ".", [pa.id],
[{ id: "peitoril", texto: "Peitoril em " + g(qa) + " m", ops: [{ op: "instancia", id: pa.id, inst: { Peitoril: qa } }] }]);
}
});
});
});
var H = q.divisa && q.divisa.referencia === "eixo" ? q.divisa : null;
if (v.divisa) v.ambientes.forEach(function (O) {
O.trechos.forEach(function (P) {
if (P.vizinho != null) return;
var Q = v.porParede[P.paredeId]; if (!Q) return;
v.vaos.forEach(function (R) {
if (!A(R, P)) return;
var S = R.tipo === "janela" || R.correr, T = H ? o.distEixoDivisa(v, Q, P.lado, R.t) : null, U = T && T.dist < H.minimo - 1e-6, V = "", W = "";
if (U) {
W = q.sigla + ", art. " + H.art + ": nenhuma abertura a menos de " + g(H.minimo) + " m da divisa, medido em planta na perpendicular do eixo da abertura — o eixo fica a " + g(T.dist) + " m da divisa (" + T.ladoNome + "; nível B, " + p.CONFERIR_UDI + ")" + (T.frente ? ". " + q.divisa.frenteViaPublica : "");
V = " Também fere a " + W + ".";
}
if (!S) {
if (U && R.tipo === "porta") y("ESQ_DIVISA_MUN", "aviso", "B", "Porta " + R.id + ": eixo a " + g(T.dist) + " m da divisa", "Porta externa a menos de " + g(H.minimo) + " m da divisa." + V + " O texto diz \"abertura\" sem separar porta de janela: ponto a confirmar.", [R.id],
[{ id: "nota-porta", texto: "Afaste a porta da divisa (eixo a " + g(H.minimo) + " m ou mais) ou confirme com a Prefeitura se porta entra no art. " + H.art + "." }]);
return;
}
var X = o.distDivisa(v, Q, P.lado, R.t - R.largura / 2, R.t + R.largura / 2, s);
if (X.frente < s.divisaFrente.valor - 1e-6) {
var Y = i(t, R.id);
y("ESQ_DIVISA", "erro", "A", "Janela " + R.id + " a " + g(X.frente) + " m da divisa", "Abertura que vê a divisa (de frente ou oblíqua) precisa de ≥ " + g(s.divisaFrente.valor) + " m (" + s.divisaFrente.fonte + "). O vizinho pode exigir o fechamento." + V, [R.id],
[{ id: "relancar", texto: "Tirar a janela e relançar longe da divisa", ops: [{ op: "apagar", id: R.id }].concat(z(O.id, Y)) }, { id: "apagar", texto: "Só tirar a janela", ops: [{ op: "apagar", id: R.id }] }]);
} else if (X.lado < s.divisaPerpendicular.valor - 1e-6) {
var Z = i(t, R.id);
y("ESQ_DIVISA_LADO", "erro", "A", "Janela " + R.id + ": ponta a " + g(X.lado) + " m da divisa perpendicular", "Janela perpendicular à divisa (sem visão sobre ela) precisa de ≥ " + g(s.divisaPerpendicular.valor) + " m (" + s.divisaPerpendicular.fonte + ")." + V, [R.id],
[{ id: "relancar", texto: "Tirar a janela e relançar longe da divisa", ops: [{ op: "apagar", id: R.id }].concat(z(O.id, Z)) }, { id: "apagar", texto: "Só tirar a janela", ops: [{ op: "apagar", id: R.id }] }]);
} else if (U) {
var _ = i(t, R.id);
y("ESQ_DIVISA_MUN", T.frente ? "aviso" : "erro", "B", "Janela " + R.id + ": eixo a " + g(T.dist) + " m da divisa", "Fere a " + W + ".", [R.id],
[{ id: "relancar", texto: "Tirar a janela e relançar longe da divisa", ops: [{ op: "apagar", id: R.id }].concat(z(O.id, _)) }, { id: "apagar", texto: "Só tirar a janela", ops: [{ op: "apagar", id: R.id }] }]);
}
});
});
});
if (!v.divisa && E && v.vaos.some(function (O) { return O.tipo === "janela" || O.correr; })) y("ESQ_DIVISA_PENDENTE", "aviso", H ? "B" : "A", "Divisa do lote não modelada: distância das janelas à divisa sem conferir",
"Sem o lote não dá para medir a distância das aberturas à divisa: Código Civil art. 1.301 (1,50 m; 0,75 m na perpendicular)" + (H ? " e " + q.sigla + ", art. " + H.art + " (1,50 m na perpendicular do eixo da abertura)" : "") + " ficam PENDENTES.", [],
[{ id: "nota-lote", texto: "Lance a divisa do terreno (Terreno › Divisa) e audite de novo." }]);
var I = v.vaos.filter(function (O) { return O.tipo === "porta"; });
function J(O) {
var P = [];
v.ambientes.forEach(function (Q) { Q.trechos.forEach(function (R) { if (A(O, R) && P.indexOf(Q) < 0) P.push(Q); }); });
return P;
}
function K(O) { return !!m.acessivel || /\b(pne|pcd|acessivel)\b/.test(n.normalizar(O.nome)); }
function L(O, P) {
var Q = v.porParede[O.parede]; if (!Q || O.correr) return [];
var R = { t: O.t, folha: O.folha, maoDireita: P ? P.mao : O.maoDireita, abreFora: P ? P.fora : O.abreFora }, S = j(o, Q, R), T = [];
var U = null; v.ambientes.forEach(function (V) { if (o.dentro(o.ptParede(Q, O.t, S.lado * (Q.espessura / 2 + 0.2)), V.pts) && V.pav === O.pav) U = V; });
if (U && S.pts.some(function (V) { return !o.dentro(V, U.pts) && o.foraDoLivre(v, V, O.pav); })) T.push({ tipo: "fora", nome: "a parede de \"" + U.nome + "\"" });
v.moveis.forEach(function (V) { if (V.pav !== O.pav || V.y >= 2.0) return; if (S.pts.some(function (W) { return o.dentro(W, V.pts); }) || V.pts.some(S.tem)) T.push({ tipo: "movel", id: V.id, nome: V.nome }); });
I.forEach(function (V) {
if (V.id === O.id || V.correr) return; var W = v.porParede[V.parede]; if (!W) return;
var X = j(o, W, V);
if (S.pts.some(X.tem) || X.pts.some(S.tem)) T.push({ tipo: "porta", id: V.id, nome: "a porta " + V.id });
});
return T;
}
I.forEach(function (O) {
var P = J(O), Q = P.slice().sort(function (ba, ca) { return n.privacidade(ba.tipo.id) - n.privacidade(ca.tipo.id); })[0];
if (!Q) return;
var R = Q.tipo.def, S = P.some(K), T = O.famId === "ra-porta-giro";
var U = R.porta && R.porta.minimo ? R.porta.minimo / 100 : 0.6, V = O.folha - s.descontoVaoLivre.valor;
function W(ba) { var ca = n.PORTAS.filter(function (da) { return da.folha / 100 >= ba - 1e-6; })[0]; return T && ca ? [{ id: "tipo", texto: "Trocar para a folha de " + g(ca.folha / 100) + " m", ops: [{ op: "instancia", id: O.id, tipoId: ca.tipoId }] }] : [{ id: "nota-tipo", texto: "Escolha um tipo mais largo em Propriedades." }]; }
if (!O.correr && O.folha < U - 1e-6) y("ESQ_PORTA_LARG", "erro", "B", "Porta " + O.id + " (" + Q.nome + "): folha " + g(O.folha) + " m < " + g(U) + " m", "Mínimo do ambiente: " + s.portaMinimaFonte.fonte + ".", [O.id], W(Math.max(U, R.porta && R.porta.folha ? R.porta.folha / 100 : U)));
if (S && V < s.vaoLivreAcessivel.valor - 1e-6) y("ESQ_PORTA_ACESS", "erro", "A", "Porta " + O.id + ": vão livre ≈ " + g(V) + " m < " + g(s.vaoLivreAcessivel.valor) + " m", "Rota acessível: " + s.vaoLivreAcessivel.fonte + " (vão livre ≈ folha − " + g(s.descontoVaoLivre.valor) + " m, " + s.descontoVaoLivre.fonte + ").", [O.id], W(s.vaoLivreAcessivel.valor + s.descontoVaoLivre.valor));
var X = P.filter(function (ba) { return (ba.tipo.id === "banheiro" || ba.tipo.id === "lavabo") && K(ba); })[0];
if (X && T) {
var Y = v.porParede[O.parede], Z = X.trechos.filter(function (ba) { return A(O, ba); })[0];
var _ = Z && ((O.abreFora ? 1 : -1) === Z.lado);
if (_ && Y) y("ESQ_BANHO_ACESS", "erro", "A", "Porta " + O.id + " do banheiro acessível abre para dentro", "NBR 9050:2020 7.5: a porta de eixo vertical do sanitário acessível abre para FORA (ou é de correr).", [O.id],
[{ id: "inverter", texto: "Abrir para fora", ops: [{ op: "instancia", id: O.id, inst: { Abre_para_fora: !O.abreFora } }] }]);
}
var $ = L(O);
if ($.length) {
var aa = [];
[{ mao: !O.maoDireita, fora: O.abreFora, t: "Espelhar a mão" }, { mao: O.maoDireita, fora: !O.abreFora, t: "Abrir para o outro lado" }, { mao: !O.maoDireita, fora: !O.abreFora, t: "Outro lado e outra mão" }].forEach(function (ba, ca) {
if (aa.length) return;
if (X && ba.fora !== O.abreFora) return;
if (!L(O, ba).length) aa.push({ id: "inv" + ca, texto: ba.t, ops: [{ op: "instancia", id: O.id, inst: { Mao_direita: ba.mao, Abre_para_fora: ba.fora } }] });
});
if (!aa.length) aa.push({ id: "nota-mover", texto: "Nenhuma inversão resolve: arraste a porta na parede (cotas temporárias) ou mova o móvel." });
y("ESQ_PORTA_COLISAO", "erro", "C", "Porta " + O.id + ": a folha bate em " + $.map(function (ba) { return ba.nome || ba.id; }).join(", "), "A varredura da folha (quarto de círculo, raio = folha) não pode cruzar outra porta, móvel ou louça, nem sair do ambiente (critério RA).", [O.id].concat($.filter(function (ba) { return ba.id; }).map(function (ba) { return ba.id; })), aa);
}
});
var M = b("GuardaCorpo", "./guardacorpo.js");
if (M) M.auditar({ estado: t, L: v, avaliarFam: u, EAm: o, grupo: m.grupoGuarda, regiao: m.regiaoGuarda }).forEach(function (O) { y(O.codigo, O.gravidade, O.nivel, O.titulo, O.texto, O.pecas, O.solucoes); });
v.ambientes.forEach(function (O) {
if (O.tipo.def.semPortaPropria || O.tipo.def.externo || O.tipo.def.porta === null) return;
var P = O.trechos.some(function (R) { return I.some(function (S) { return A(S, R); }); });
var Q = O.trechos.some(function (R) { return R.vizinho != null && R.vizinho !== "?"; });
if (!P && !O.aberto) y("ESQ_SEM_PORTA", "erro", "C", "\"" + O.nome + "\" sem porta", "Nenhuma porta nas paredes do ambiente" + (Q ? "" : " (nem parede para outro ambiente: confira a separação)") + ".", [O.id],
[{ id: "gerar", texto: "Lançar a porta automática", ops: z(O.id) }]);
});
w.forEach(function (O) { O.solucoes.forEach(function (P) { if (P.ops && !P.ops.length) delete P.ops; }); });
var N = {}; w.forEach(function (O) { N[O.codigo] = (N[O.codigo] || 0) + 1; });
return { problemas: w, porCodigo: N, ambientes: v.ambientes.map(function (O) { return { id: O.id, nome: O.nome, tipo: O.tipo.id, classe: O.tipo.classe, area: O.area }; }), criterios: s,
codigo: { id: q.id, nome: q.nome, nivel: q.nivel, fonte: q.fonte, aviso: q.aviso, conferir: q.conferir, padrao: !!q.padrao, uso: r, usoAssumido: m.uso == null } };
}
var l = { auditar: k };
a.EsqAuditor = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
