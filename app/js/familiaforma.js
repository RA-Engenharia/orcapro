/*RA:85e4c5afad71822fd51678d28a5926ae:320749edea4fa7fae09f2c6fbf0bcb66*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI / 180;
function d(ra, sa) { if (a[ra]) return a[ra]; if (typeof require === "function") { try { return require("./" + sa); } catch (ta) { return null; } } return null; }
function e(ra, sa) { return typeof ra === "number" && isFinite(ra) ? ra : sa; }
function f(ra) { return Array.isArray(ra) ? ra : []; }
function g(ra, sa, ta) { return ra < sa ? sa : (ra > ta ? ta : ra); }
function h(ra) { return Math.round(ra * 1e6) / 1e6; }
function i(ra) { var sa = Math.sqrt(ra[0] * ra[0] + ra[1] * ra[1] + ra[2] * ra[2]); return sa > 1e-12 ? [ra[0] / sa, ra[1] / sa, ra[2] / sa] : [0, 0, 0]; }
function j(ra, sa) { return [ra[1] * sa[2] - ra[2] * sa[1], ra[2] * sa[0] - ra[0] * sa[2], ra[0] * sa[1] - ra[1] * sa[0]]; }
function k(ra, sa) { return ra[0] * sa[0] + ra[1] * sa[1] + ra[2] * sa[2]; }
function l(ra) { var sa = new Error(ra); sa.receita = true; throw sa; }
function m(ra, sa) { if (!(ra > 0)) l(sa + " ficou ≤ 0 (" + ra + ")"); return ra; }
var n = {
extrusao: { pede: ["perfil", "altura"], aceita: ["borda", "bordaBaixo", "furos", "bordaFuro", "abaulado"], diz: "perfil visto de cima que sobe reto; borda = raio do canto de cima (e bordaBaixo do de baixo); furos = perfis vazados; bordaFuro = chanfro na boca de cima dos furos; abaulado = [quanto o fundo desce no centro, raio onde zera]" },
revolucao: { pede: ["perfil"], aceita: ["segmentos", "ex", "ez", "fechar", "pe", "gomos", "caminho", "curva", "vinco", "trama"], diz: "perfil [[raio, altura]…] que dá a volta no eixo vertical; trama = { de, ate, passo, alto }: entre essas alturas o lado de fora é repartido de passo em passo e os pontos sobem e descem alternados, como a malha trançada do engate; caminho + curva = a peça já pronta entorta por esse caminho e a altura do perfil vira a distância andada nele (sifão sanfonado, engate); vinco = ângulo a partir do qual a aresta aparece (38); pe = { claro, escuro, quanto }: do raio claro ao escuro a luz cai (pé do filete da rosca); gomos = { n, cheio, rampa, giro, miudo, alto }: ressaltos em volta da peça (porca, punho, manípulo), `alto` é o perfil em cima do ressalto, com os mesmos pontos, miudo = ressalto de menos de 5 mm, com menos colunas; fechar \"perfil\" = anel oco" },
varredura: { pede: ["caminho"], aceita: ["raio", "perfil", "curva", "afina", "fechado", "larguras", "suave"], diz: "tubo ou perfil que anda por um caminho [[x, y, z]…]; curva = raio das dobras; afina = escala na ponta final; larguras = [[escala x, escala z]…], uma por ponto do caminho: a alavanca da maçaneta, que engorda e afina; suave = o caminho e as larguras passam pelos pontos em curva" },
transicao: { pede: ["secoes"], aceita: ["casca", "cavidade", "suave"], diz: "passa de um perfil a outro: secoes [{ y, perfil, x, z, viva }]; casca = espessura da parede (aberta em cima); cavidade = seções de dentro, de cima para baixo" },
fundido: { pede: ["partes"], aceita: ["passo", "triangulos", "quina", "fresta", "alcance"], diz: "corpo de metal fundido ou plástico injetado, uma peça só com as emendas em curva; quina = ângulo em graus a partir do qual a aresta aparece (32): partes [{ tipo torno | prisma | traco, modo soma | tira | cruza, raio da emenda, canto, posição }] (js/familiafundida.js)" },
conexao: { pede: ["a", "b"], aceita: ["angulo", "curva", "curvaDentro", "encontro", "desvio", "ramal", "visita", "segmentos", "pe"], diz: "conexão de tubo oca, com a parede: joelho, curva, luva, tê, junção, redução; a (baixo) e b (cima) = { fora: [[distância ao centro, raio, canto]…], dentro } do corpo para a boca; angulo e curva dobram a perna b para o +X; desvio afasta o eixo dela (redução excêntrica); ramal = { angulo, filete, fora, dentro }; encontro = { degrau, fundo, canto }: peça injetada, as bolsas avançam até se encontrar e o miolo afundado só aparece entre os degraus; encontro = { vinco, canto }: joelho de ponta e bolsa, quina viva por dentro que some a `vinco` do eixo (js/familiatubo.js)" },
caixa: { pede: ["corpo", "faixa", "altura", "cima", "baixo"], aceita: ["bocas", "segmentos", "gomos", "quadrado", "pe"], diz: "caixa redonda de plástico com fundo e bocas de lado (caixa sifonada, ralo): corpo = [raio de fora, raio de dentro]; faixa = [y de baixo, y de cima] do trecho liso onde ficam as bocas; altura do eixo delas; cima e baixo = { fora, dentro } com [distância a partir da faixa, raio, canto], o fundo termina em raio 0; bocas = [{ giro, filete, tampa, cai, fora, dentro }]; gomos = lados da boca mais estreita (32)" },
relevo: { pede: ["raio", "alto"], aceita: ["texto", "tracos", "altura", "traco", "giro", "leitura"], diz: "marca do molde em relevo sobre a peça: texto (números, N, B, R, D, S, x, -, / e ponto) ou tracos [[[x, y]…]…]; raio da superfície, alto = quanto sobressai, altura da letra, traco = largura do cordão, giro = posição na volta (0 = frente), leitura volta | eixo | desce | face (js/familiatubo.js). Só texto confirmado pela tabela ou legível na foto" },
vistas: { pede: ["frente", "tras", "lado"], aceita: ["topo", "topoDe", "quadra", "cavidade", "escala"], diz: "volume lido no desenho cotado: frente e tras [[altura, z]…] da vista lateral, lado [[altura, meia largura]…] da vista de frente, topo = meio contorno [[z, x]…] da vista de cima" },
almofada: { pede: ["dx", "dy", "dz"], aceita: ["canto", "coroa", "coroaB", "barriga", "borda", "costura", "vivoR", "passo", "recuo", "amassa", "semente", "leve", "cheia", "barrigaL", "franzido", "malha", "frente", "nx", "soCima", "exata"], diz: "almofada com enchimento e costura (vivo, pesponto ou simples)" },
encosto: { pede: ["dx", "altura", "espessura", "inclina"], aceita: ["canto", "coroa", "coroaB", "barriga", "borda", "costura", "vivoR", "passo", "recuo", "amassa", "semente", "leve", "cheia", "barrigaL", "franzido", "malha", "nx"], diz: "almofada em pé, inclinada para trás, com o pé de trás na origem; altura = a que ela ocupa já inclinada" },
braco: { pede: ["dx", "altura", "dz"], aceita: ["canto", "coroa", "barriga", "borda", "costura", "vivoR", "passo", "recuo", "amassa", "rolo", "leve", "cheia", "barrigaL", "franzido", "malha"], diz: "braço estofado; a costura contorna o painel da frente; rolo = braço enrolado" },
corpo: { pede: ["dx", "dy", "dz"], aceita: ["canto", "coroa", "coroaB", "barriga", "borda", "costura", "amassa", "nx"], diz: "caixa estofada da base ou da estrutura" },
painel: { pede: ["dx", "dy", "espessura"], aceita: ["padrao", "passo", "fundo"], diz: "pano em pé com relevo: botone, capitone ou canelado" },
travesseiro: { pede: ["dx", "dy"], aceita: ["espessura", "semente"], diz: "almofada solta de decoração" },
concha: { pede: ["rede", "dx", "dy", "dz", "espessura"], aceita: ["simetrico", "macia", "nu", "nv", "vivoR"], diz: "casca curva de espessura real (compensado moldado, couro esticado, encosto que abraça): rede = fileiras de pontos [x, y, z] em proporção, da fileira de baixo (ou da frente) para a de cima; a peça pronta mede dx × dy × dz. simetrico = a fileira vai do meio para a direita e o outro lado é espelho" },
tecido: { pede: ["largura", "altura", "pano", "pregas"], aceita: ["barra", "cabecote", "sentido", "espessura", "abre", "semente", "pontos", "linhas"], diz: "pano pregueado pendurado: o comprimento do pano não muda; a fundura da prega sai da conta" },
planta: { pede: ["especie", "parte"], aceita: ["altura", "copa", "estacao", "semente", "comprimento", "largura"], diz: "uma parte (tronco, raquis, folha, flor, fruto…) de uma planta de js/plantaespecies.js; estacao = primavera, verao, outono, inverno ou projeto (segue a estação escolhida no 3D)" }
};
var o = ["id", "nome", "forma", "op", "x", "y", "z", "rot", "giroX", "giroZ", "visivel", "material", "cor", "corVivo", "repete", "espelha", "naParede", "corTecnica", "peca", "obs", "arco", "em", "sombra"];
var p = { texto: 1, sombra: 1, leitura: 1, id: 1, nome: 1, forma: 1, op: 1, tipo: 1, material: 1, cor: 1, corVivo: 1, costura: 1, padrao: 1, cabecote: 1, fechar: 1, espelha: 1, modo: 1, corTecnica: 1, peca: 1, obs: 1, especie: 1, parte: 1, estacao: 1 };
function q(ra, sa, ta, ua) {
if (Array.isArray(ra)) return ra.map(function (wa) { return q(wa, sa, ta, ua); });
if (ra && typeof ra === "object") { var va = {}; Object.keys(ra).forEach(function (wa) { va[wa] = q(ra[wa], sa, ta, wa); }); return va; }
if (typeof ra === "string") { if (p[ua]) return ra.charAt(0) === "@" ? String(ta(ra.slice(1))) : ra; return ra === "" ? undefined : sa(ra); }
return ra;
}
function r(ra, sa) {
var ta = [], ua = n[ra.op];
if (!ua) return ["operação de forma \"" + (ra.op || "") + "\" desconhecida (" + Object.keys(n).join(", ") + ")"];
ua.pede.forEach(function (va) { if (ra[va] == null || ra[va] === "") ta.push("a operação " + ra.op + " precisa de \"" + va + "\""); });
if (ra.op === "varredura" && ra.raio == null && !ra.perfil) ta.push("a varredura precisa de \"raio\" ou de \"perfil\"");
Object.keys(ra).forEach(function (va) { if (o.indexOf(va) < 0 && ua.pede.indexOf(va) < 0 && ua.aceita.indexOf(va) < 0) ta.push("\"" + va + "\" não existe na operação " + ra.op); });
(function va(wa, xa, ya) {
if (Array.isArray(wa)) { wa.forEach(function (Aa, Ba) { va(Aa, xa, ya + "[" + (Ba + 1) + "]"); }); return; }
if (wa && typeof wa === "object") { Object.keys(wa).forEach(function (Aa) { va(wa[Aa], Aa, ya ? ya + "." + Aa : Aa); }); return; }
if (typeof wa !== "string" || wa === "") return;
var za = p[xa] ? (wa.charAt(0) === "@" ? sa(wa.slice(1)) : "") : sa(wa);
if (za) ta.push(ya + ": " + za);
})(ra, "", "");
return ta;
}
function s(ra) { var sa = 0, ta, ua = ra.length; for (ta = 0; ta < ua; ta++) { var va = ra[ta], wa = ra[(ta + 1) % ua]; sa += va[0] * wa[1] - wa[0] * va[1]; } return sa / 2; }
function t(ra, sa, ta) {
var ua = [], va = ra.length, wa, xa, ya = ta ? va : va - 1;
for (wa = 0; wa < ya; wa++) {
var za = ra[ta ? (wa + va - 1) % va : Math.max(0, wa - 1)], Aa = ra[wa], Ba = ra[(wa + 1) % va], Ca = ra[ta ? (wa + 2) % va : Math.min(va - 1, wa + 2)];
for (xa = 0; xa < sa; xa++) { var Da = xa / sa; ua.push(Aa.map(function (Ea, Fa) { return 0.5 * (2 * Aa[Fa] + (Ba[Fa] - za[Fa]) * Da + (2 * za[Fa] - 5 * Aa[Fa] + 4 * Ba[Fa] - Ca[Fa]) * Da * Da + (3 * Aa[Fa] - za[Fa] - 3 * Ba[Fa] + Ca[Fa]) * Da * Da * Da); })); }
}
if (!ta) ua.push(ra[va - 1].slice());
return ua;
}
function u(ra, sa, ta) {
ta = ta || "perfil"; var ua = [], va, wa, xa;
if (!ra || typeof ra !== "object") l(ta + " ausente");
if (ra.tipo === "circulo") { var ya = m(ra.raio, ta + ": raio"); xa = ra.lados ? Math.max(8, Math.round(e(ra.lados, 32) * [1, 0.56, 0.32][sa])) : sa === 0 && ya < 0.02 ? 18 : [32, 18, 10][sa]; for (va = 0; va < xa; va++) ua.push([Math.cos(b * va / xa) * ya, Math.sin(b * va / xa) * ya]); }
else if (ra.tipo === "retangulo") {
var za = m(ra.dx, ta + ": dx") / 2, Aa = m(ra.dz, ta + ": dz") / 2, Ba = e(ra.canto, 0), Ca = (Ba < 0.008 ? [3, 2, 1] : Ba < 0.015 ? [4, 2, 1] : [6, 3, 1])[sa];
if (Ba < 0 || Ba > Math.min(za, Aa) + 1e-9) l(ta + ": canto " + Ba + " não cabe em " + ra.dx + " × " + ra.dz);
Ba = Math.min(Ba, Math.min(za, Aa) - 1e-5);
if (Ba < 1e-5) ua = [[za, -Aa], [za, Aa], [-za, Aa], [-za, -Aa]];
else [[za - Ba, Aa - Ba, 0], [-za + Ba, Aa - Ba, 90], [-za + Ba, -Aa + Ba, 180], [za - Ba, -Aa + Ba, 270]].forEach(function (Oa) { for (wa = 0; wa <= Ca; wa++) { var Pa = (Oa[2] + 90 * wa / Ca) * c; ua.push([Oa[0] + Math.cos(Pa) * Ba, Oa[1] + Math.sin(Pa) * Ba]); } });
} else if (ra.tipo === "oval") {
var Da = m(ra.largura, ta + ": largura") / 2, Ea = m(ra.frente, ta + ": frente"), Fa = m(ra.tras, ta + ": tras"), Ga = e(ra.kFrente, 2), Ha = e(ra.kTras, 2);
xa = [40, 22, 12][sa]; for (va = 0; va < xa; va++) { var Ia = Math.cos(b * va / xa), Ja = Math.sin(b * va / xa), Ka = 2 / (Ja >= 0 ? Ga : Ha); ua.push([(Ia < 0 ? -1 : 1) * Math.pow(Math.abs(Ia), Ka) * Da, (Ja < 0 ? -1 : 1) * Math.pow(Math.abs(Ja), Ka) * (Ja >= 0 ? Ea : Fa)]); }
} else if (ra.tipo === "pontos") {
var La = f(ra.pontos).map(function (Oa) { return [e(Oa[0], NaN) * e(ra.ex, 1), e(Oa[1], NaN) * e(ra.ez, 1)]; });
if (La.some(function (Oa) { return !(isFinite(Oa[0]) && isFinite(Oa[1])); })) l(ta + ": ponto sem medida");
if (ra.simetrico) { var Ma = ra.suave ? t(La, [4, 2, 1][sa], false) : La; ua = Ma.slice(); for (va = Ma.length - 1; va >= 0; va--) if (Math.abs(Ma[va][0]) > 1e-6) ua.push([-Ma[va][0], Ma[va][1]]); }
else ua = ra.suave ? t(La, [4, 2, 1][sa], true) : La;
if (ua.length < 3) l(ta + " precisa de 3 pontos ou mais");
ua = ua.filter(function (Oa, Pa) { var Qa = ua[(Pa + ua.length - 1) % ua.length]; return Math.abs(Oa[0] - Qa[0]) + Math.abs(Oa[1] - Qa[1]) > 1e-7; });
} else l(ta + ": tipo \"" + ra.tipo + "\" desconhecido (retangulo, circulo, oval, pontos)");
var Na = s(ua); if (Math.abs(Na) < 1e-10) l(ta + " não tem área");
if (Na < 0) ua.reverse();
return ua;
}
function v(ra, sa) {
var ta = ra.length;
return ra.map(function (ua, va) {
var wa = ra[(va + ta - 1) % ta], xa = ra[(va + 1) % ta], ya = i([ua[0] - wa[0], 0, ua[1] - wa[1]]), za = i([xa[0] - ua[0], 0, xa[1] - ua[1]]), Aa = [ya[2], -ya[0]], Ba = [za[2], -za[0]], Ca = [Aa[0] + Ba[0], Aa[1] + Ba[1]], Da = Ca[0] * Aa[0] + Ca[1] * Aa[1];
var Ea = Da > 1e-6 ? Math.min(3, 1 / Da) : 0; return [ua[0] - Ca[0] * Ea * sa, ua[1] - Ca[1] * Ea * sa];
});
}
function w(ra, sa) {
var ta, ua = ra.length, va = -1, wa = -1e9, xa = 0, ya = [0], za = [], Aa = 0; ra.forEach(function (Oa) { Aa += Oa[0] / ua; });
for (ta = 0; ta < ua; ta++) { var Ba = ra[ta], Ca = ra[(ta + 1) % ua]; if ((Ba[0] - Aa) * (Ca[0] - Aa) <= 0 && Ba[0] !== Ca[0]) { var Da = (Aa - Ba[0]) / (Ca[0] - Ba[0]), Ea = Ba[1] + (Ca[1] - Ba[1]) * Da; if (Ea > wa) { wa = Ea; va = ta; } } }
var Fa = va < 0 ? ra.slice() : [[Aa, wa]].concat(ra.slice(va + 1), ra.slice(0, va + 1)); ua = Fa.length;
for (ta = 0; ta < ua; ta++) { var Ga = Fa[ta], Ha = Fa[(ta + 1) % ua]; xa += Math.sqrt(Math.pow(Ha[0] - Ga[0], 2) + Math.pow(Ha[1] - Ga[1], 2)); ya.push(xa); }
for (var Ia = 0, Ja = 0; Ia < sa; Ia++) { var Ka = xa * Ia / sa; while (ya[Ja + 1] < Ka) Ja++; var La = Fa[Ja], Ma = Fa[(Ja + 1) % ua], Na = (Ka - ya[Ja]) / Math.max(1e-12, ya[Ja + 1] - ya[Ja]); za.push([La[0] + (Ma[0] - La[0]) * Na, La[1] + (Ma[1] - La[1]) * Na]); }
return za;
}
function x(ra, sa) {
var ta = ra.slice(), ua = ra.map(function (Oa, Pa) { return Pa; }), va = [];
f(sa).slice().sort(function (Oa, Pa) { return Math.max.apply(null, Pa.map(function (Qa) { return Qa[0]; })) - Math.max.apply(null, Oa.map(function (Qa) { return Qa[0]; })); }).forEach(function (Oa) {
var Pa = ta.length, Qa = 0, Ra, Sa, Ta = -1, Ua = 1e18; Oa.forEach(function (Xa) { ta.push(Xa); });
for (Ra = 0; Ra < Oa.length; Ra++) if (Oa[Ra][0] > Oa[Qa][0]) Qa = Ra;
for (Ra = 0; Ra < ua.length; Ra++) { Sa = ta[ua[Ra]]; var Va = Math.pow(Sa[0] - Oa[Qa][0], 2) + Math.pow(Sa[1] - Oa[Qa][1], 2); if (Va < Ua && xa(Sa, Oa[Qa], ua, Oa)) { Ua = Va; Ta = Ra; } }
if (Ta < 0) l("furo fora do perfil");
var Wa = []; for (Ra = 0; Ra <= Oa.length; Ra++) Wa.push(Pa + (Qa - Ra + Oa.length * 2) % Oa.length);
ua = ua.slice(0, Ta + 1).concat(Wa, ua.slice(Ta));
});
function wa(Oa, Pa, Qa, Ra) { function Sa(Ta, Ua, Va) { return (Ua[0] - Ta[0]) * (Va[1] - Ta[1]) - (Ua[1] - Ta[1]) * (Va[0] - Ta[0]); } return Sa(Oa, Pa, Qa) * Sa(Oa, Pa, Ra) < -1e-18 && Sa(Qa, Ra, Oa) * Sa(Qa, Ra, Pa) < -1e-18; }
function xa(Oa, Pa, Qa, Ra) { var Sa; for (Sa = 0; Sa < Qa.length; Sa++) if (wa(Oa, Pa, ta[Qa[Sa]], ta[Qa[(Sa + 1) % Qa.length]])) return false; for (Sa = 0; Sa < Ra.length; Sa++) if (wa(Oa, Pa, Ra[Sa], Ra[(Sa + 1) % Ra.length])) return false; return true; }
function ya(Oa, Pa, Qa) { return (Pa[0] - Oa[0]) * (Qa[1] - Oa[1]) - (Pa[1] - Oa[1]) * (Qa[0] - Oa[0]); }
var za = ua.slice(), Aa = za.length * za.length + 10, Ba = 0, Ca = 0;
while (za.length > 3 && Aa-- > 0) {
var Da = za.length, Ea = za[(Ba + Da - 1) % Da], Fa = za[Ba % Da], Ga = za[(Ba + 1) % Da], Ha = ta[Ea], Ia = ta[Fa], Ja = ta[Ga], Ka = ya(Ha, Ia, Ja), La = Ka > 1e-14, Ma;
if (La) for (Ma = 0; Ma < Da; Ma++) { var Na = ta[za[Ma]]; if (za[Ma] === Ea || za[Ma] === Fa || za[Ma] === Ga || (Na[0] === Ha[0] && Na[1] === Ha[1]) || (Na[0] === Ia[0] && Na[1] === Ia[1]) || (Na[0] === Ja[0] && Na[1] === Ja[1])) continue; if (ya(Ha, Ia, Na) >= 0 && ya(Ia, Ja, Na) >= 0 && ya(Ja, Ha, Na) >= 0) { La = false; break; } }
if (!La && Ca > Da && Math.abs(Ka) <= 1e-14) La = true;
if (La) { va.push(Ea, Fa, Ga); za.splice(Ba % Da, 1); Ca = 0; Ba = Ba % Da; if (Ba >= za.length) Ba = 0; } else { Ba = (Ba + 1) % Da; Ca++; if (Ca > 2 * Da + 2) l("o perfil se cruza"); }
}
if (za.length === 3) va.push(za[0], za[1], za[2]);
return { P: ta, t: va };
}
function y(ra, sa) { var ta = 0, ua; for (ua = 0; ua < sa.length; ua += 3) { var va = sa[ua] * 3, wa = sa[ua + 1] * 3, xa = sa[ua + 2] * 3; ta += ra[va] * (ra[wa + 1] * ra[xa + 2] - ra[wa + 2] * ra[xa + 1]) - ra[va + 1] * (ra[wa] * ra[xa + 2] - ra[wa + 2] * ra[xa]) + ra[va + 2] * (ra[wa] * ra[xa + 1] - ra[wa + 1] * ra[xa]); } return ta / 6; }
function z(ra) { if (y(ra.v, ra.f) < 0) A(ra); return ra; }
function A(ra) { for (var sa = 0; sa < ra.f.length; sa += 3) { var ta = ra.f[sa + 1]; ra.f[sa + 1] = ra.f[sa + 2]; ra.f[sa + 2] = ta; } return ra; }
function B(ra, sa, ta, ua, va) { var wa = ra.v.length / 3; sa.forEach(function (xa) { ra.v.push(xa[0] + (ua || 0), ta, xa[1] + (va || 0)); }); return wa; }
function C(ra, sa, ta, ua) { for (var va = 0; va < ua; va++) { var wa = (va + 1) % ua; ra.f.push(sa + va, ta + va, ta + wa, sa + va, ta + wa, sa + wa); } }
function D(ra, sa, ta, ua) { var va = x(ta).t; for (var wa = 0; wa < va.length; wa += 3) { if (ua) ra.f.push(sa + va[wa], sa + va[wa + 2], sa + va[wa + 1]); else ra.f.push(sa + va[wa], sa + va[wa + 1], sa + va[wa + 2]); } }
function E(ra, sa) {
var ta = ra.v, ua = ra.f, va = ra.luz, wa = va ? [] : undefined, xa = ua.length / 3, ya = [], za = {}, Aa = Math.cos((sa || 38) * c), Ba, Ca, Da = {}, Ea = [];
for (Ba = 0; Ba < ta.length / 3; Ba++) { var Fa = Math.round(ta[Ba * 3] * 1e6) + "," + Math.round(ta[Ba * 3 + 1] * 1e6) + "," + Math.round(ta[Ba * 3 + 2] * 1e6); if (Da[Fa] == null) Da[Fa] = Ba; Ea[Ba] = Da[Fa]; }
var Ga = []; for (Ba = 0; Ba < xa; Ba++) { var Ha = Ea[ua[Ba * 3]], Ia = Ea[ua[Ba * 3 + 1]], Ja = Ea[ua[Ba * 3 + 2]]; if (Ha !== Ia && Ia !== Ja && Ha !== Ja) Ga.push(Ha, Ia, Ja); }
xa = Ga.length / 3;
for (Ba = 0; Ba < xa; Ba++) { var Ka = Ga[Ba * 3] * 3, La = Ga[Ba * 3 + 1] * 3, Ma = Ga[Ba * 3 + 2] * 3; ya.push(i(j([ta[La] - ta[Ka], ta[La + 1] - ta[Ka + 1], ta[La + 2] - ta[Ka + 2]], [ta[Ma] - ta[Ka], ta[Ma + 1] - ta[Ka + 1], ta[Ma + 2] - ta[Ka + 2]]))); for (Ca = 0; Ca < 3; Ca++) (za[Ga[Ba * 3 + Ca]] = za[Ga[Ba * 3 + Ca]] || []).push(Ba * 3 + Ca); }
var Na = [], Oa = new Array(Ga.length);
Object.keys(za).forEach(function (Pa) {
var Qa = [];
za[Pa].forEach(function (Ta) { var Ua = ya[(Ta / 3) | 0], Va = null, Wa; for (Wa = 0; Wa < Qa.length && !Va; Wa++) if (Qa[Wa].n.some(function (Xa) { return k(Xa, Ua) > Aa; })) Va = Qa[Wa]; if (!Va) { Va = { n: [], q: [] }; Qa.push(Va); } Va.n.push(Ua); Va.q.push(Ta); });
for (var Ra = 0; Ra < Qa.length; Ra++) for (var Sa = Qa.length - 1; Sa > Ra; Sa--) if (Qa[Ra].n.some(function (Ta) { return Qa[Sa].n.some(function (Ua) { return k(Ta, Ua) > Aa; }); })) { Qa[Ra].n = Qa[Ra].n.concat(Qa[Sa].n); Qa[Ra].q = Qa[Ra].q.concat(Qa[Sa].q); Qa.splice(Sa, 1); Sa = Qa.length; }
Qa.forEach(function (Ta) { var Ua = Na.length / 3; Na.push(h(ta[Pa * 3]), h(ta[Pa * 3 + 1]), h(ta[Pa * 3 + 2])); if (va) wa.push(va[Pa]); Ta.q.forEach(function (Va) { Oa[Va] = Ua; }); });
});
return va ? { v: Na, f: Oa, luz: wa } : { v: Na, f: Oa };
}
var F = {};
F.extrusao = function (ra, sa) {
var ta = u(ra.perfil, sa), ua = m(ra.altura, "altura"), va = { v: [], f: [] }, wa = ta.length, xa = e(ra.borda, 0), ya = e(ra.bordaBaixo, 0), za = [4, 2, 1][sa], Aa, Ba, Ca = [], Da;
if (xa < 0 || ya < 0 || xa + ya > ua + 1e-9) l("borda não cabe na altura " + ua);
var Ea = f(ra.furos).map(function (Pa, Qa) { var Ra = u(Pa, sa, "furo " + (Qa + 1)); return Ra.map(function (Sa) { return [Sa[0] + e(Pa.x, 0), Sa[1] + e(Pa.z, 0)]; }); });
Aa = ya > 0.004 ? za : Math.min(2, za); if (ya > 0) for (Ba = 0; Ba < Aa; Ba++) { var Fa = Ba / Aa * Math.PI / 2; Ca.push([v(ta, ya * (1 - Math.sin(Fa))), ya * (1 - Math.cos(Fa))]); }
Ca.push([ta, ya]); if (ua - xa > ya + 1e-9) Ca.push([ta, ua - xa]);
Aa = xa > 0.004 ? za : Math.min(2, za); if (xa > 0) for (Ba = 1; Ba <= Aa; Ba++) { var Ga = Ba / Aa * Math.PI / 2; Ca.push([v(ta, xa * (1 - Math.cos(Ga))), ua - xa * (1 - Math.sin(Ga))]); }
if (s(Ca[0][0]) <= 0 || s(Ca[Ca.length - 1][0]) <= 0) l("borda maior que o perfil");
var Ha = -1; Ca.forEach(function (Pa) { var Qa = B(va, Pa[0], Pa[1]); if (Ha >= 0) C(va, Ha, Qa, wa); Ha = Qa; });
var Ia = [], Ja = [], Ka = e(ra.bordaFuro, 0), La = Ea.map(function (Pa) { return Ka > 0 ? v(Pa, -Ka) : Pa; }); if (Ka < 0 || Ka >= ua) l("bordaFuro não cabe na altura"); Ea.forEach(function (Pa, Qa) { var Ra = B(va, Pa, 0), Sa = Ka > 0 ? B(va, Pa, ua - Ka) : Ra, Ta = B(va, La[Qa], ua); if (Ka > 0) C(va, Sa, Ra, Pa.length); C(va, Ta, Sa, Pa.length); Ia.push(Ra); Ja.push(Ta); });
function Ma(Pa, Qa, Ra, Sa) {
Da = x(Qa, Sa ? La : Ea); var Ta = [], Ua = Ea.map(function (Wa, Xa) { return Xa; }).sort(function (Wa, Xa) { return Math.max.apply(null, Ea[Xa].map(function (Ya) { return Ya[0]; })) - Math.max.apply(null, Ea[Wa].map(function (Ya) { return Ya[0]; })); });
Qa.forEach(function (Wa, Xa) { Ta.push(Pa + Xa); }); Ua.forEach(function (Wa) { Ea[Wa].forEach(function (Xa, Ya) { Ta.push(Ra[Wa] + Ya); }); });
for (var Va = 0; Va < Da.t.length; Va += 3) if (Sa) va.f.push(Ta[Da.t[Va]], Ta[Da.t[Va + 2]], Ta[Da.t[Va + 1]]); else va.f.push(Ta[Da.t[Va]], Ta[Da.t[Va + 1]], Ta[Da.t[Va + 2]]);
}
Ma(0, Ca[0][0], Ia, false); Ma(Ha, Ca[Ca.length - 1][0], Ja, true);
if (ra.abaulado) { var Na = e(ra.abaulado[0], 0), Oa = e(ra.abaulado[1], 0); if (!(Na >= 0 && Oa > 0)) l("abaulado: [quanto desce no centro, raio onde zera]"); for (Ba = 0; Ba < va.v.length; Ba += 3) if (va.v[Ba + 1] < ya + 1e-9) va.v[Ba + 1] -= Na * Math.max(0, 1 - (va.v[Ba] * va.v[Ba] + va.v[Ba + 2] * va.v[Ba + 2]) / (Oa * Oa)); }
return va;
};
function G(ra, sa, ta, ua, va) {
var wa = f(sa.alto).map(function (Na) { return [e(Na[0], NaN), e(Na[1], NaN)]; }), xa = Math.round(e(sa.n, 0)), ya = e(sa.cheio, 0.5) / 2, za = e(sa.rampa, 0.05), Aa = e(sa.giro, 0) * c, Ba = { v: [], f: [], luz: [] }, Ca, Da, Ea;
if (!(xa >= 2) || wa.length !== ra.length || wa.some(function (Na) { return !(Na[0] >= 0) || !isFinite(Na[1]); }) || ya + 2.2 * za > 0.5) l("gomos: precisa de n, de `alto` com os mesmos pontos do perfil e de ressalto que caiba no passo");
Ca = ta === 2 ? [[-ya, 1, 0], [ya, 1, 0], [0.5, 0, 0]] : ta === 1 ? [[-ya - za, 0, -0.3], [-ya, 1, 0], [ya, 1, 0], [ya + za, 0, -0.3]] : sa.miudo ? [[-ya - za, 0, -0.4], [-ya, 1, 0.12], [0, 1, 0], [ya, 1, 0.12], [ya + za, 0, -0.4], [0.5, 0, -0.05]] : [[-ya - 2.2 * za, 0, 0], [-ya - za, 0, -0.45], [-ya - 0.2 * za, 0.82, 0], [-ya + 0.35 * za, 1, 0.22], [0, 1, 0], [ya - 0.35 * za, 1, 0.22], [ya + 0.2 * za, 0.82, 0], [ya + za, 0, -0.45], [ya + 2.2 * za, 0, 0], [0.5, 0, 0]];
var Fa = xa * Ca.length, Ga = ra.length;
for (Da = 0; Da < Ga; Da++) for (Ea = 0; Ea < Fa; Ea++) {
var Ha = Ca[Ea % Ca.length], Ia = Aa + b * (Math.floor(Ea / Ca.length) + Ha[0]) / xa, Ja = ra[Da][0] + (wa[Da][0] - ra[Da][0]) * Ha[1], Ka = ra[Da][1] + (wa[Da][1] - ra[Da][1]) * Ha[1];
Ba.v.push(Math.cos(Ia) * Ja * ua, Ka, Math.sin(Ia) * Ja * va); Ba.luz.push(Math.abs(wa[Da][0] - ra[Da][0]) > 1e-7 ? Ha[2] : 0);
}
for (Da = 0; Da < Ga; Da++) for (Ea = 0; Ea < Fa; Ea++) { var La = (Da + 1) % Ga, Ma = (Ea + 1) % Fa; if (wa[Da][0] + wa[La][0] + ra[Da][0] + ra[La][0] < 1e-9) continue; Ba.f.push(Da * Fa + Ea, La * Fa + Ea, La * Fa + Ma, Da * Fa + Ea, La * Fa + Ma, Da * Fa + Ma); }
return z(Ba);
}
F.conexao = function (ra, sa) { var ta = d("FamiliaTubo", "familiatubo.js"); if (!ta) l("o motor da conexão (js/familiatubo.js) não carregou"); var ua = ta.conexao(ra, sa); return ra.pe ? ia(ua, ra.pe) : ua; };
F.caixa = function (ra, sa) { var ta = d("FamiliaTubo", "familiatubo.js"); if (!ta) l("o motor da caixa (js/familiatubo.js) não carregou"); return ta.caixa(ra, sa); };
F.relevo = function (ra, sa) { var ta = d("FamiliaTubo", "familiatubo.js"); if (!ta) l("o motor do relevo (js/familiatubo.js) não carregou"); return ta.relevo(ra, sa); };
F.revolucao = function (ra, sa) {
var ta = f(ra.perfil).map(function (Na) { return [e(Na[0], NaN), e(Na[1], NaN)]; }), ua = Math.max(e(ra.segmentos, 32) < 8 ? 5 : 8, Math.round(e(ra.segmentos, 32) * [1, 0.55, 0.32][sa])), va = e(ra.ex, 1), wa = e(ra.ez, 1), xa = { v: [], f: [] }, ya, za, Aa = [];
if (ta.length < 2 || ta.some(function (Na) { return !(Na[0] >= 0) || !isFinite(Na[1]); })) l("perfil da revolução com raio negativo ou sem medida");
if (ra.fechar === "perfil") ta.push(ta[0].slice()); else { if (ta[0][0] > 1e-9) ta.unshift([0, ta[0][1]]); if (ta[ta.length - 1][0] > 1e-9) ta.push([0, ta[ta.length - 1][1]]); }
if (ra.caminho) ta = K(ta, H(ra), sa);
if (ra.gomos) { var Ba = ra.gomos, Ca = { miudo: Ba.miudo, n: Ba.n, cheio: Ba.cheio, rampa: Ba.rampa, giro: Ba.giro, alto: f(Ba.alto).slice() }; if (ra.fechar === "perfil") ta.pop(); else { if (f(Ba.alto)[0] && e(f(Ba.alto)[0][0], 0) > 1e-9) Ca.alto.unshift([0, f(Ba.alto)[0][1]]); if (Ca.alto.length < ta.length) Ca.alto.push([0, Ca.alto[Ca.alto.length - 1][1]]); } return G(ta, Ca, sa, va, wa); }
var Da = ra.trama, Ea = Da ? e(Da.de, 0) : 0, Fa = Da ? e(Da.ate, 0) : 0, Ga = Da ? e(Da.alto, 0) : 0, Ha = Da ? e(Da.passo, 0) : 0, Ia = {};
if (Da) { xa.luz = []; ua = 2 * Math.round(ua / 2); if (!(Ha > 0 && Fa > Ea)) l("trama precisa de passo e de altura `ate` maior que `de`"); Ha *= [1, 2, 6][sa]; var Ja = []; ta.forEach(function (Na, Oa) {
Ja.push(Na); var Pa = ta[Oa + 1], Qa = Pa ? Math.max(Na[1], Ea) : 0, Ra = Pa ? Math.min(Pa[1], Fa) : 0, Sa = Math.round((Ra - Qa) / Ha); if (!Pa || !(Pa[1] > Na[1]) || Sa < 2) return;
if (Sa > 2000) l("trama com passo miúdo demais"); for (ya = sa === 2 ? Sa : 1; ya < Sa; ya++) { var Ta = Qa + (Ra - Qa) * ya / Sa; Ia[Ja.length] = 1; Ja.push([Na[0] + (Pa[0] - Na[0]) * (Ta - Na[1]) / (Pa[1] - Na[1]), Ta]); } }); ta = Ja; }
ta.forEach(function (Na, Oa) { Aa.push(xa.v.length / 3); for (za = 0; za < (Na[0] > 1e-9 ? ua : 1); za++) { var Pa = Na[0] + (Ia[Oa] ? ((Oa + za) % 2 ? Ga : -Ga) : 0); xa.v.push(Math.cos(b * za / ua) * Pa * va, Na[1], Math.sin(b * za / ua) * Pa * wa); if (Da) xa.luz.push(Ia[Oa] ? ((Oa + za) % 2 ? 0.25 : -0.75) : 0); } });
for (ya = 0; ya + 1 < ta.length; ya++) for (za = 0; za < ua; za++) { var Ka = (za + 1) % ua, La = ta[ya][0] > 1e-9, Ma = ta[ya + 1][0] > 1e-9; if (La && Ma && (Ia[ya] || Ia[ya + 1]) && (ya + za) % 2 === 0) xa.f.push(Aa[ya] + za, Aa[ya + 1] + za, Aa[ya] + Ka, Aa[ya + 1] + za, Aa[ya + 1] + Ka, Aa[ya] + Ka); else if (La && Ma) xa.f.push(Aa[ya] + za, Aa[ya + 1] + za, Aa[ya + 1] + Ka, Aa[ya] + za, Aa[ya + 1] + Ka, Aa[ya] + Ka); else if (La) xa.f.push(Aa[ya] + za, Aa[ya + 1], Aa[ya] + Ka); else if (Ma) xa.f.push(Aa[ya], Aa[ya + 1] + za, Aa[ya + 1] + Ka); }
return z(xa);
};
function H(ra) {
var sa = f(ra.caminho).map(function (Ma) { return [e(Ma[0], NaN), e(Ma[1], NaN), e(Ma[2], 0)]; }), ta = e(ra.curva, 0), ua = [], va, wa, xa = 0, ya, za = [];
if (sa.some(function (Ma) { return !Ma.every(isFinite); })) l("caminho precisa de pontos [x, y, z]");
sa = sa.filter(function (Ma, Na) { return !Na || Math.abs(Ma[0] - sa[Na - 1][0]) + Math.abs(Ma[1] - sa[Na - 1][1]) + Math.abs(Ma[2] - sa[Na - 1][2]) > 1e-7; }); wa = sa.length; if (wa < 2) l("caminho precisa de 2 pontos ou mais");
for (va = 0; va + 1 < wa; va++) { var Aa = [sa[va + 1][0] - sa[va][0], sa[va + 1][1] - sa[va][1], sa[va + 1][2] - sa[va][2]]; za.push({ t: i(Aa), l: Math.sqrt(k(Aa, Aa)) }); }
var Ba = Math.abs(za[0].t[1]) > 0.9 ? [1, 0, 0] : i(j([0, 1, 0], za[0].t)), Ca = za[0].t, Da = 0; Ba = i([Ba[0] - Ca[0] * k(Ba, Ca), Ba[1] - Ca[1] * k(Ba, Ca), Ba[2] - Ca[2] * k(Ba, Ca)]); ya = sa[0];
for (va = 0; va + 1 < wa; va++) {
var Ea = za[va], Fa = va + 2 < wa ? Math.acos(g(k(Ea.t, za[va + 1].t), -1, 1)) : 0, Ga = 0;
if (Fa > 1e-3) { if (Fa > Math.PI - 0.05) l("o caminho volta sobre si mesmo"); Ga = ta * Math.tan(Fa / 2); if (Ga > Ea.l - Da + 1e-7 || Ga > za[va + 1].l + 1e-7) l("a curva de raio " + h(ta) + " não cabe no caminho"); }
var Ha = Math.max(0, Ea.l - Da - Ga), Ia = j(Ea.t, Fa > 1e-3 ? za[va + 1].t : Ba); ua.push({ d: xa, l: Ha, p: ya, t: Ea.t, X: Ba }); xa += Ha; ya = [ya[0] + Ea.t[0] * Ha, ya[1] + Ea.t[1] * Ha, ya[2] + Ea.t[2] * Ha];
if (Fa > 1e-3) { Ia = i(Ia); var Ja = { d: xa, l: ta * Fa, p: ya, t: Ea.t, X: Ba, k: Ia, R: ta, ce: null }, Ka = j(Ia, Ea.t); Ja.ce = [ya[0] + Ka[0] * ta, ya[1] + Ka[1] * ta, ya[2] + Ka[2] * ta]; ua.push(Ja); xa += Ja.l; var La = J([Ja], xa); ya = La.p; Ba = La.X; }
Da = Ga;
}
ua.total = xa; return ua;
}
function I(ra, sa, ta) { var ua = Math.cos(ta), va = Math.sin(ta), wa = j(sa, ra), xa = k(sa, ra) * (1 - ua); return [ra[0] * ua + wa[0] * va + sa[0] * xa, ra[1] * ua + wa[1] * va + sa[1] * xa, ra[2] * ua + wa[2] * va + sa[2] * xa]; }
function J(ra, sa) {
var ta = 0, ua, va; while (ta + 1 < ra.length && sa > ra[ta + 1].d) ta++; ua = ra[ta]; va = sa - ua.d;
if (!ua.k) return { p: [ua.p[0] + ua.t[0] * va, ua.p[1] + ua.t[1] * va, ua.p[2] + ua.t[2] * va], t: ua.t, X: ua.X };
var wa = va / ua.R, xa = I([ua.p[0] - ua.ce[0], ua.p[1] - ua.ce[1], ua.p[2] - ua.ce[2]], ua.k, wa); return { p: [ua.ce[0] + xa[0], ua.ce[1] + xa[1], ua.ce[2] + xa[2]], t: I(ua.t, ua.k, wa), X: I(ua.X, ua.k, wa) };
}
function K(ra, sa, ta) {
var ua = [], va, wa, xa = [10, 18, 30][ta] * c, ya; for (va = 0; va < ra.length; va++) {
var za = ra[va], Aa = ra[va + 1], Ba = []; ua.push(za); if (!Aa) break; var Ca = Math.min(za[1], Aa[1]), Da = Math.max(za[1], Aa[1]);
sa.forEach(function (Ea) { if (!Ea.k) return; ya = Da - Ca > Ea.R * 0.5 ? xa * 0.7 : xa; var Fa = Math.max(1, Math.ceil(Ea.l / Ea.R / ya)), Ga; if (Da - Ca < Ea.R * ya * 1.01) return; for (wa = 0; wa <= Fa; wa++) { Ga = Ea.d + Ea.l * wa / Fa; if (Ga > Ca + 1e-5 && Ga < Da - 1e-5) Ba.push(Ga); } });
Ba.sort(function (Ea, Fa) { return Aa[1] > za[1] ? Ea - Fa : Fa - Ea; }).filter(function (Ea, Fa) { return !Fa || Math.abs(Ea - Ba[Fa - 1]) > 6e-5; }).forEach(function (Ea) { ua.push([za[0] + (Aa[0] - za[0]) * (Ea - za[1]) / (Aa[1] - za[1]), Ea]); });
}
return ua;
}
function L(ra, sa) {
for (var ta = 0; ta < ra.v.length; ta += 3) { var ua = J(sa, ra.v[ta + 1]), va = j(ua.X, ua.t), wa = ra.v[ta], xa = ra.v[ta + 2]; for (var ya = 0; ya < 3; ya++) ra.v[ta + ya] = h(ua.p[ya] + ua.X[ya] * wa + va[ya] * xa); }
return ra;
}
function M(ra, sa, ta, ua) {
var va = [], wa = ra.length, xa, ya;
for (xa = 0; xa < wa; xa++) {
if (!ua && (xa === 0 || xa === wa - 1) || !(sa > 0)) { va.push(ra[xa]); continue; }
var za = ra[(xa + wa - 1) % wa], Aa = ra[xa], Ba = ra[(xa + 1) % wa], Ca = [za[0] - Aa[0], za[1] - Aa[1], za[2] - Aa[2]], Da = [Ba[0] - Aa[0], Ba[1] - Aa[1], Ba[2] - Aa[2]], Ea = Math.sqrt(k(Ca, Ca)), Fa = Math.sqrt(k(Da, Da)); Ca = i(Ca); Da = i(Da);
var Ga = Math.acos(g(k(Ca, Da), -1, 1)); if (Ga > Math.PI - 0.02) { va.push(Aa); continue; }
var Ha = Math.min(sa / Math.tan(Ga / 2), Ea * 0.49, Fa * 0.49), Ia = Ha * Math.tan(Ga / 2), Ja = i([Ca[0] + Da[0], Ca[1] + Da[1], Ca[2] + Da[2]]), Ka = Ia / Math.sin(Ga / 2), La = [Aa[0] + Ja[0] * Ka, Aa[1] + Ja[1] * Ka, Aa[2] + Ja[2] * Ka], Ma = [Aa[0] + Ca[0] * Ha - La[0], Aa[1] + Ca[1] * Ha - La[1], Aa[2] + Ca[2] * Ha - La[2]], Na = [Aa[0] + Da[0] * Ha - La[0], Aa[1] + Da[1] * Ha - La[1], Aa[2] + Da[2] * Ha - La[2]], Oa = Math.PI - Ga, Pa = Math.max(1, Math.ceil(ta * Oa / (Math.PI / 2)));
for (ya = 0; ya <= Pa; ya++) { var Qa = ya / Pa, Ra = Math.sin((1 - Qa) * Oa) / Math.sin(Oa), Sa = Math.sin(Qa * Oa) / Math.sin(Oa); va.push([La[0] + Ma[0] * Ra + Na[0] * Sa, La[1] + Ma[1] * Ra + Na[1] * Sa, La[2] + Ma[2] * Ra + Na[2] * Sa]); }
}
return va;
}
F.varredura = function (ra, sa) {
var ta = f(ra.caminho).map(function (Ua) { return [e(Ua[0], NaN), e(Ua[1], NaN), e(Ua[2], NaN)]; }), ua = { v: [], f: [] }, va, wa;
if (ta.length < 2 || ta.some(function (Ua) { return !Ua.every(isFinite); })) l("caminho precisa de 2 pontos [x, y, z] ou mais");
var xa = ra.perfil ? u(ra.perfil, sa) : u({ tipo: "circulo", raio: m(ra.raio, "raio") }, Math.min(2, sa + (ra.raio < 0.0095 ? 2 : ra.raio < 0.02 ? 1 : 0))), ya = !!ra.fechado, za = ra.larguras ? f(ra.larguras).map(function (Ua) { return [e(Ua[0], NaN), e(Ua[1], NaN)]; }) : null, Aa, Ba, Ca = xa.length, Da = e(ra.afina, 1), Ea = [0], Fa = null;
if (za) {
if (za.length !== ta.length || za.some(function (Ua) { return !(Ua[0] > 0 && Ua[1] > 0); })) l("larguras: um par de escalas maior que zero para cada ponto do caminho");
if (e(ra.curva, 0) > 0 || ya) l("larguras não combina com curva nem com caminho fechado; use suave");
if (ra.suave) { var Ga = t(ta.map(function (Ua, Va) { return Ua.concat(za[Va]); }), [4, 2, 1][sa], false); ta = Ga.map(function (Ua) { return Ua.slice(0, 3); }); za = Ga.map(function (Ua) { return [Math.max(1e-3, Ua[3]), Math.max(1e-3, Ua[4])]; }); }
Aa = ta;
} else Aa = M(ta, e(ra.curva, 0), [6, 3, 2][sa], ya);
Ba = Aa.length;
for (va = 1; va < Ba; va++) Ea.push(Ea[va - 1] + Math.sqrt(Math.pow(Aa[va][0] - Aa[va - 1][0], 2) + Math.pow(Aa[va][1] - Aa[va - 1][1], 2) + Math.pow(Aa[va][2] - Aa[va - 1][2], 2)));
for (va = 0; va < Ba; va++) {
var Ha = Aa[ya ? (va + Ba - 1) % Ba : Math.max(0, va - 1)], Ia = Aa[ya ? (va + 1) % Ba : Math.min(Ba - 1, va + 1)], Ja = i([Aa[va][0] - Ha[0], Aa[va][1] - Ha[1], Aa[va][2] - Ha[2]]), Ka = i([Ia[0] - Aa[va][0], Ia[1] - Aa[va][1], Ia[2] - Aa[va][2]]), La = i([Ja[0] + Ka[0], Ja[1] + Ka[1], Ja[2] + Ka[2]]);
if (!Fa) Fa = Math.abs(La[1]) > 0.9 ? [1, 0, 0] : i(j([0, 1, 0], La));
Fa = i([Fa[0] - La[0] * k(Fa, La), Fa[1] - La[1] * k(Fa, La), Fa[2] - La[2] * k(Fa, La)]); var Ma = j(La, Fa), Na = 1 + (Da - 1) * Ea[va] / Ea[Ba - 1];
var Oa = ya || (va > 0 && va < Ba - 1) ? Math.max(0.35, k(La, Ka)) : 1, Pa = i([Ka[0] - Ja[0], Ka[1] - Ja[1], Ka[2] - Ja[2]]);
var Qa = za ? za[va][0] : Na, Ra = za ? za[va][1] : Na;
for (wa = 0; wa < Ca; wa++) { var Sa = [Fa[0] * xa[wa][0] * Qa + Ma[0] * xa[wa][1] * Ra, Fa[1] * xa[wa][0] * Qa + Ma[1] * xa[wa][1] * Ra, Fa[2] * xa[wa][0] * Qa + Ma[2] * xa[wa][1] * Ra]; if (Oa < 0.999) { var Ta = k(Sa, Pa) * (1 / Oa - 1); Sa = [Sa[0] + Pa[0] * Ta, Sa[1] + Pa[1] * Ta, Sa[2] + Pa[2] * Ta]; } ua.v.push(Aa[va][0] + Sa[0], Aa[va][1] + Sa[1], Aa[va][2] + Sa[2]); }
}
for (va = 0; va < (ya ? Ba : Ba - 1); va++) C(ua, va * Ca, (va + 1) % Ba * Ca, Ca);
if (!ya) { D(ua, 0, xa, false); D(ua, (Ba - 1) * Ca, xa, true); }
return z(ua);
};
function N(ra, sa, ta, ua) {
return ra.map(function (va, wa) { var xa = w(u(va.perfil, sa, ua + " " + (wa + 1)), ta), ya = e(va.escala, 1); return { y: e(va.y, NaN), P: xa.map(function (za) { return [za[0] * ya + e(va.x, 0), za[1] * ya + e(va.z, 0)]; }) }; });
}
function O(ra, sa, ta) {
var ua = { v: [], f: [] }, va = -1, wa = ra[0], xa, ya = ra.concat(sa || []);
ya.forEach(function (za) { if (!isFinite(za.y)) l("seção sem altura (y)"); var Aa = B(ua, za.P, za.y); if (va >= 0) C(ua, va, Aa, ta); va = Aa; xa = za; });
D(ua, 0, wa.P, false); D(ua, va, xa.P, true);
return ua;
}
function P(ra, sa) { for (var ta = 1; ta < ra.length; ta++) if (!(ra[ta].y >= ra[ta - 1].y - 1e-9)) l(sa + ": a seção " + (ta + 1) + " está abaixo da anterior"); }
F.transicao = function (ra, sa) {
var ta = f(ra.secoes), ua, va = null; if (ta.length < 2) l("a transição precisa de 2 seções ou mais");
var wa = ta.every(function (Ga) { return Ga.perfil && Ga.perfil.tipo === "circulo" && Ga.perfil.raio < 0.04; }), xa = (wa ? [16, 10, 6] : [48, 28, 14])[sa];
ua = N(ta, sa, xa, "seção"); P(ua, "transição");
if (ra.suave && sa < 2) { var ya = sa ? 2 : 4, za = t(ua.map(function (Ga) { return [Ga.y].concat([].concat.apply([], Ga.P)); }), ya, false); ua = za.map(function (Ga) { var Ha = []; for (var Ia = 1; Ia < Ga.length; Ia += 2) Ha.push([Ga[Ia], Ga[Ia + 1]]); return { y: Ga[0], P: Ha }; }); for (var Aa = 1; Aa < ua.length; Aa++) if (ua[Aa].y < ua[Aa - 1].y) ua[Aa].y = ua[Aa - 1].y; }
if (ra.casca) {
var Ba = m(ra.casca, "casca"), Ca = ua[0].y + Ba; if (Ca >= ua[ua.length - 1].y) l("casca mais grossa que a peça");
va = ua.filter(function (Ga) { return Ga.y > Ca + 1e-6; }).map(function (Ga) { var Ha = v(Ga.P, Ba); if (s(Ha) <= 0) l("casca mais grossa que a seção"); return { y: Ga.y, P: Ha }; }).reverse();
for (Aa = 1; Aa < ua.length && ua[Aa].y < Ca; Aa++) {} var Da = ua[Aa - 1], Ea = ua[Aa], Fa = Ea.y > Da.y ? (Ca - Da.y) / (Ea.y - Da.y) : 0; va.push({ y: Ca, P: v(Da.P.map(function (Ga, Ha) { return [Ga[0] + (Ea.P[Ha][0] - Ga[0]) * Fa, Ga[1] + (Ea.P[Ha][1] - Ga[1]) * Fa]; }), Ba) });
} else if (ra.cavidade) va = N(f(ra.cavidade), sa, xa, "cavidade");
return O(ua, va, xa);
};
function Q(ra, sa) {
ra = f(ra).map(function (xa) { return [e(xa[0], NaN), e(xa[1], NaN)]; }); if (ra.length < 2 || ra.some(function (xa) { return !isFinite(xa[0]) || !isFinite(xa[1]); })) l("vista " + sa + " precisa de 2 pontos [altura, medida] ou mais");
for (var ta = 1; ta < ra.length; ta++) if (ra[ta][0] < ra[ta - 1][0]) l("vista " + sa + ": as alturas têm de subir (ponto " + (ta + 1) + ")");
var ua = [], va = ra.length, wa = []; for (ta = 0; ta + 1 < va; ta++) ua.push((ra[ta + 1][1] - ra[ta][1]) / Math.max(1e-9, ra[ta + 1][0] - ra[ta][0]));
for (ta = 0; ta < va; ta++) wa.push(ta === 0 ? ua[0] : ta === va - 1 ? ua[va - 2] : ua[ta - 1] * ua[ta] <= 0 ? 0 : 2 * ua[ta - 1] * ua[ta] / (ua[ta - 1] + ua[ta]));
return { T: ra, em: function (xa) { if (xa <= ra[0][0]) return ra[0][1]; if (xa >= ra[va - 1][0]) return ra[va - 1][1]; var ya = 0; while (xa > ra[ya + 1][0]) ya++; var za = ra[ya + 1][0] - ra[ya][0], Aa = za > 0 ? (xa - ra[ya][0]) / za : 0, Ba = Aa * Aa, Ca = Ba * Aa; return (2 * Ca - 3 * Ba + 1) * ra[ya][1] + (Ca - 2 * Ba + Aa) * za * wa[ya] + (3 * Ba - 2 * Ca) * ra[ya + 1][1] + (Ca - Ba) * za * wa[ya + 1]; } };
}
function R(ra, sa) {
var ta = ra[0][0], ua = ra[ra.length - 1][0], va = 0, wa = [0], xa, ya = [], za = 0; ra.forEach(function (Ca) { va = Math.max(va, Ca[1]); ta = Math.min(ta, Ca[0]); ua = Math.max(ua, Ca[0]); });
for (xa = 1; xa < ra.length; xa++) wa.push(wa[xa - 1] + Math.sqrt(Math.pow(ra[xa][0] - ra[xa - 1][0], 2) + Math.pow(ra[xa][1] - ra[xa - 1][1], 2)));
for (xa = 0; xa <= sa; xa++) { var Aa = wa[wa.length - 1] * xa / sa; while (za < ra.length - 2 && wa[za + 1] < Aa) za++; var Ba = (Aa - wa[za]) / Math.max(1e-9, wa[za + 1] - wa[za]); ya.push([(ra[za][0] + (ra[za + 1][0] - ra[za][0]) * Ba - ta) / (ua - ta), (ra[za][1] + (ra[za + 1][1] - ra[za][1]) * Ba) / va]); }
return { P: ya, z0: ta, z1: ua, x: va };
}
function S(ra, sa, ta) { var ua = [], va, wa, xa, ya; for (va = 0; va <= 60; va++) { wa = Math.PI * va / 60; xa = Math.cos(wa); ya = 2 / (xa > 0 ? sa : ra); ua.push([0.5 - 0.5 * (xa < 0 ? -1 : 1) * Math.pow(Math.abs(xa), ya), Math.pow(Math.sin(wa), ya)]); } return R(ua, ta).P; }
function T(ra, sa, ta, ua) { var va = [], wa = ra.length - 1, xa; for (xa = wa; xa >= 0; xa--) va.push([ra[xa][1] * sa, ta + (ua - ta) * ra[xa][0]]); for (xa = 1; xa < wa; xa++) va.push([-ra[xa][1] * sa, ta + (ua - ta) * ra[xa][0]]); return s(va) < 0 ? va.reverse() : va; }
F.vistas = function (ra, sa) {
var ta = [16, 12, 8][sa], ua = Q(ra.frente, "frente"), va = Q(ra.tras, "tras"), wa = Q(ra.lado, "lado"), xa = ra.escala || {}, ya = e(xa.x, 1), za = e(xa.y, 1), Aa = e(xa.z, 1), Ba = f(ra.quadra), Ca = S(e(Ba[0], 2), e(Ba[1], 2), ta), Da = ra.topo ? R(ra.topo, ta) : null;
var Ea = ua.T[0][0], Fa = ua.T[ua.T.length - 1][0], Ga = e(ra.topoDe, Fa), Ha = [], Ia = (Fa - Ea) / [34, 15, 7][sa], Ja, Ka = [], La = 1e9, Ma = Ea;
for (Ja = 0; Ja <= 400; Ja++) { var Na = Ea + (Ga - Ea) * Ja / 400, Oa = wa.em(Na); if (Oa <= La) { La = Oa; Ma = Na; } } var Pa = wa.em(Ga);
[ua, va, wa].forEach(function (Ra) { Ra.T.forEach(function (Sa) { if (Sa[0] > Ea && Sa[0] < Fa) Ha.push(Sa[0]); }); }); for (Ja = Ea; Ja < Fa; Ja += Ia) Ha.push(Ja); if (Ga < Fa) Ha.push(Ga); Ha.sort(function (Ra, Sa) { return Ra - Sa; });
Ha = [Ea].concat(Ha.filter(function (Ra) { return Ra > Ea && Ra < Fa; }).reduce(function (Ra, Sa) { if (!Ra.length ? Sa - Ea > Ia * 0.35 : Sa - Ra[Ra.length - 1] > Ia * 0.35) Ra.push(Sa); return Ra; }, []), [Fa]);
Ha.forEach(function (Ra) {
var Sa = Da ? (Ra >= Ga ? 1 : Ra <= Ma ? 0 : g((wa.em(Ra) - La) / Math.max(1e-9, Pa - La), 0, 1)) : 0, Ta, Ua = ua.em(Ra), Va = va.em(Ra); Sa = Sa * Sa * (3 - 2 * Sa);
if (!(Ua > Va) || !(wa.em(Ra) > 0)) l("na altura " + h(Ra) + " a frente não passa do fundo ou a largura é zero");
Ta = Ca.map(function (Wa, Xa) { return Da ? [Wa[0] + (Da.P[Xa][0] - Wa[0]) * Sa, Wa[1] + (Da.P[Xa][1] - Wa[1]) * Sa] : Wa; });
Ka.push({ y: Ra * za, P: T(Ta, wa.em(Ra) * ya, Va * Aa, Ua * Aa) });
});
var Qa = ra.cavidade ? f(ra.cavidade).map(function (Ra, Sa) { var Ta = Ra.topo ? R(Ra.topo, ta) : { P: S(e(f(Ra.quadra)[0], 2), e(f(Ra.quadra)[1], 2), ta), z0: e(Ra.z0, NaN), z1: e(Ra.z1, NaN), x: e(Ra.x, NaN) }, Ua = e(Ra.escala, 1), Va = (Ta.z0 + Ta.z1) / 2, Wa = (Ta.z1 - Ta.z0) / 2 * Ua; if (!isFinite(Wa) || !isFinite(Ta.x)) l("cavidade " + (Sa + 1) + " sem medida"); return { y: e(Ra.y, NaN) * za, P: T(Ta.P, Ta.x * Ua * ya, (Va - Wa) * Aa, (Va + Wa) * Aa) }; }) : null;
return O(Ka, Qa, 2 * ta);
};
var U = 0.06;
function V(ra, sa) { return [ra + U * Math.sin(2 * b * ra), -Math.cos(b * ra) * sa]; }
function W(ra, sa) {
var ta = 32, ua = 0, va; for (va = 0; va <= ta; va++) { var wa = 0.25 * va / ta, xa = sa * (1 + 2 * b * U * Math.cos(2 * b * wa)), ya = b * ra * Math.sin(b * wa); ua += Math.sqrt(xa * xa + ya * ya) * (va === 0 || va === ta ? 1 : (va % 2 ? 4 : 2)); }
return ua / (3 * ta);
}
function X(ra, sa) { if (sa <= ra) return 0; var ta = 0, ua = sa / 2, va; for (va = 0; va < 40; va++) { var wa = (ta + ua) / 2; if (W(wa, ra) < sa) ta = wa; else ua = wa; } return (ta + ua) / 2; }
F.tecido = function (ra, sa) {
var ta = d("Estofado", "estofado.js"); if (!ta) l("o motor de estofaria (js/estofado.js) não carregou");
var ua = m(ra.largura, "largura"), va = m(ra.altura, "altura"), wa = Math.round(m(ra.pregas, "pregas")), xa = ua / wa, ya = m(ra.pano, "pano") / wa, za = X(xa, ya), Aa = e(ra.sentido, 1) < 0 ? -1 : 1, Ba = e(ra.espessura, 0.0022), Ca = e(ra.barra, 0), Da = e(ra.semente, 1), Ea = String(ra.cabecote || "onda").toLowerCase(), Fa = e(ra.abre, 0.1), Ga = sa ? Math.min([0, 6, 3][sa], e(ra.pontos, 12)) : e(ra.pontos, 12), Ha = sa ? [0, 4, 1][sa] : Math.round(e(ra.linhas, 9));
if (ya < xa - 1e-9) l("pano (" + h(ra.pano) + " m) menor que a largura coberta (" + h(ua) + " m)");
var Ia = [], Ja; for (Ja = 0; Ja <= Ha; Ja++) Ia.push(Ja / Ha); if (Ca > 0 && sa === 0) { Ia = Ia.filter(function ($a) { return Math.abs($a - Ca / va) > 0.03; }); Ia.push(Ca / va - 0.001, Ca / va + 0.001); Ia.sort(function ($a, ab) { return $a - ab; }); } if (Ea === "americana" && sa < 2) { Ia = Ia.filter(function ($a) { return (1 - $a) * va > 0.6 || $a === 1; }); [0.045, 0.085, 0.125, 0.24, 0.55].forEach(function ($a) { if ($a < va * 0.6) Ia.push(1 - $a / va); }); Ia.sort(function ($a, ab) { return $a - ab; }); }
function Ka($a) { var ab = $a * (Ia.length - 1), bb = Math.min(Ia.length - 2, Math.floor(ab)); return Ia[bb] + (Ia[bb + 1] - Ia[bb]) * (ab - bb); }
var La = [0], Ma = [], Na = 0, Oa = [], Pa = xa * 0.6, Qa = Math.min(xa * 1.4, ya * 0.999); for (Ja = 0; Ja < wa; Ja++) { Ma[Ja] = 1 + Math.min(0.36, 3.4 * Fa) * Math.sin(Ja * 2.4 + Da) * Math.cos(Ja * 0.9 + Da * 2); Na += Ma[Ja]; } for (Ja = 0; Ja < wa; Ja++) La.push(La[Ja] + Ma[Ja] / Na);
for (Ja = 0; Ja <= 24; Ja++) Oa.push(X(Pa + (Qa - Pa) * Ja / 24, ya));
function Ra($a) { var ab = g(($a - Pa) / Math.max(1e-9, Qa - Pa), 0, 1) * 24, bb = Math.min(23, Math.floor(ab)); return Oa[bb] + (Oa[bb + 1] - Oa[bb]) * (ab - bb); }
function Sa($a, ab) {
var bb = Ka(ab), cb = $a * wa, db = Math.min(wa - 1, Math.floor(cb)), eb = cb - db, fb = 1 - bb, gb = Math.pow(fb, 0.7), hb = ua * ((1 - gb) / wa + (La[db + 1] - La[db]) * gb), ib = Ra(hb), jb;
jb = V(eb, ib);
if (Ea === "americana") {
var kb = fb * va, lb = kb < 0.11 ? 1 : (kb < 0.55 ? 0.5 + 0.5 * Math.cos(Math.PI * (kb - 0.11) / 0.44) : 0), mb = 0.13 - 0.06 * Math.exp(-Math.pow((kb - 0.085) / 0.03, 2)), nb = Math.exp(-Math.pow((eb - 0.5) / mb, 2));
jb[1] = jb[1] * (1 - lb) + lb * (-za * 0.35 + Math.min(za * 1.35, 0.062) * nb);
}
return [Aa * ua * ((db + jb[0]) / wa * (1 - gb) + (La[db] + (La[db + 1] - La[db]) * jb[0]) * gb), bb * va, jb[1]];
}
var Ta = ta._malhaFolha(Sa, wa * Ga, Ia.length - 1, Ca > 0 && sa === 0 ? function ($a, ab) { return Ka(ab) < Ca / va ? Ba * 2.1 : Ba; } : Ba), Ua = wa * Ga, Va, Wa;
Ta.uvm = []; for (Va = 0; Va < 2; Va++) for (Wa = 0; Wa < Ia.length; Wa++) for (Ja = 0; Ja <= Ua; Ja++) Ta.uvm.push(h(Ja / Ua * ra.pano), h(Ia[Wa] * va));
var Xa = Ta.v.length / 3, Ya = Xa / 2, Za = 0; for (Ja = 0; Ja < Xa; Ja++) Za = Math.max(Za, Math.abs(Ta.v[Ja * 3 + 2]));
Ta.esc = []; for (Ja = 0; Ja < Xa; Ja++) { var _a = g(0.5 - (Ja < Ya ? 1 : -1) * Ta.v[Ja * 3 + 2] / (2 * Za || 1), 0, 1); Ta.esc.push(h(0.75 * _a * _a)); }
return Ta;
};
function Y(ra, sa, ta, ua, va) { return 0.5 * (2 * sa + (ta - ra) * va + (2 * ra - 5 * sa + 4 * ta - ua) * va * va + (3 * sa - ra - 3 * ta + ua) * va * va * va); }
F.concha = function (ra, sa) {
var ta = d("Estofado", "estofado.js"); if (!ta) l("o motor de estofaria (js/estofado.js) não carregou");
var ua = [m(ra.dx, "dx"), m(ra.dy, "dy"), m(ra.dz, "dz")], va = m(ra.espessura, "espessura"), wa = f(ra.rede).map(function (Qa) { return f(Qa).map(function (Ra) { return [e(Ra[0], NaN), e(Ra[1], NaN), e(Ra[2], NaN)]; }); }), xa, ya;
if (ra.simetrico) wa = wa.map(function (Qa) { return Qa.slice(1).reverse().map(function (Ra) { return [-Ra[0], Ra[1], Ra[2]]; }).concat(Qa); });
var za = (wa[0] || []).length, Aa = wa.length; if (Aa < 2 || za < 2 || wa.some(function (Qa) { return Qa.length !== za || Qa.some(function (Ra) { return !Ra.every(isFinite); }); })) l("a rede da concha precisa de 2 fileiras ou mais, todas com o mesmo número de pontos [x, y, z]");
var Ba = [1, 1, 1], Ca = [0, 0, 0];
function Da(Qa) { var Ra = [[1e9, -1e9], [1e9, -1e9], [1e9, -1e9]]; for (xa = 0; xa < Qa.length; xa++) { Ra[xa % 3][0] = Math.min(Ra[xa % 3][0], Qa[xa]); Ra[xa % 3][1] = Math.max(Ra[xa % 3][1], Qa[xa]); } return Ra; }
function Ea(Qa, Ra) {
var Sa = Qa * (za - 1), Ta = Math.min(za - 2, Math.floor(Sa)), Ua = Sa - Ta, Va = Ra * (Aa - 1), Wa = Math.min(Aa - 2, Math.floor(Va)), Xa = Va - Wa, Ya = [0, 1, 2].map(function (Za) {
function _a($a) { var ab = wa[Math.max(0, Math.min(Aa - 1, $a))]; return Y(ab[Math.max(0, Ta - 1)][Za], ab[Ta][Za], ab[Ta + 1][Za], ab[Math.min(za - 1, Ta + 2)][Za], Ua); }
return Y(_a(Wa - 1), _a(Wa), _a(Wa + 1), _a(Wa + 2), Xa); });
return [Ya[0] * Ba[0] + Ca[0], Ya[1] * Ba[1] + Ca[1], Ya[2] * Ba[2] + Ca[2]];
}
var Fa = Math.round(e(ra.nu, 14)), Ga = Math.round(e(ra.nv, 10)), Ha = !!ra.macia, Ia = Da([].concat.apply([], [].concat.apply([], wa)));
for (ya = 0; ya < 3; ya++) { if (!(Ia[ya][1] - Ia[ya][0] > 1e-9)) l("a rede da concha é plana em " + "xyz".charAt(ya)); Ba[ya] = Math.max(ua[ya] - va, ua[ya] * 0.3) / (Ia[ya][1] - Ia[ya][0]); Ca[ya] = -(Ia[ya][0] + Ia[ya][1]) / 2 * Ba[ya]; }
function Ja(Qa, Ra, Sa) {
var Ta = ta._malhaFolha(Ea, Qa, Ra, va, Ha); if (!Sa) return Ta;
var Ua = [], Va = Ta.v.length / 3, Wa; for (xa = 0; xa <= Fa; xa++) { Wa = Ea(xa / Fa, 1); Ua.push([Wa[0], Wa[1] + ra.vivoR * 0.4, Wa[2]]); }
Wa = F.varredura({ caminho: Ua, raio: ra.vivoR }, 0); Ta.v = Ta.v.concat(Wa.v); Wa.f.forEach(function (Xa) { Ta.f.push(Xa + Va); }); return Ta;
}
for (var Ka = 0; Ka < 6; Ka++) {
var La = Da(Ja(Fa, Ga, ra.vivoR > 0).v), Ma = 0;
for (ya = 0; ya < 3; ya++) {
var Na = La[ya][1] - La[ya][0], Oa = 1 + (ua[ya] - Na) / Math.max(1e-6, (Ia[ya][1] - Ia[ya][0]) * Ba[ya]), Pa = ya === 1 ? 0 : -ua[ya] / 2;
if (!(Oa > 0)) l("a concha de " + h(va) + " m de espessura não cabe em " + h(ua[ya]) + " m");
Ma = Math.max(Ma, Math.abs(ua[ya] - Na), Math.abs(La[ya][0] - Pa));
Ca[ya] += Pa - La[ya][0] - Ia[ya][0] * Ba[ya] * (Oa - 1); Ba[ya] *= Oa;
}
if (Ma < 2e-5) break;
}
return Ja(sa ? Math.max(3, Math.round(Fa / (sa * 2))) : Fa, sa ? Math.max(2, Math.round(Ga / (sa * 2))) : Ga, ra.vivoR > 0 && sa < 2);
};
var Z = {
almofada: function (ra, sa, ta, ua) {
var va = m(ua.dy, "dy"), wa = va, xa;
for (xa = 0; ua.exata && xa < 3; xa++) { var ya = d("Mob", "mobgeo.js").cena(), za = -9; ra.almofada(ya, ta, 0, 0, 0, m(ua.dx, "dx"), wa, m(ua.dz, "dz"), ua); ya.ordem.forEach(function (Aa) { var Ba = ya.grupos[Aa].v; for (var Ca = 1; Ca < Ba.length; Ca += 3) if (Ba[Ca] > za) za = Ba[Ca]; }); wa += va - za; }
ra.almofada(sa, ta, 0, 0, 0, m(ua.dx, "dx"), wa, m(ua.dz, "dz"), ua);
},
encosto: function (ra, sa, ta, ua) {
var va = m(ua.altura, "altura"), wa = va, xa, ya, za;
for (ya = 0; ua.costura === "vivo" && ya < 2; ya++) {
var Aa = d("Mob", "mobgeo.js").cena(); ra.encosto(Aa, ta, 0, 0, 0, ua.dx, wa, ua.espessura, e(ua.inclina, 10), ua); za = -9;
Aa.ordem.forEach(function (Ba) { var Ca = Aa.grupos[Ba].v; for (xa = 1; xa < Ca.length; xa += 3) if (Ca[xa] > za) za = Ca[xa]; }); wa += va - za;
}
ra.encosto(sa, ta, 0, 0, 0, m(ua.dx, "dx"), wa, m(ua.espessura, "espessura"), e(ua.inclina, 10), ua);
},
braco: function (ra, sa, ta, ua) { ra.braco(sa, ta, 0, 0, -m(ua.dz, "dz") / 2, m(ua.dx, "dx"), m(ua.altura, "altura"), m(ua.dz, "dz"), ua); },
corpo: function (ra, sa, ta, ua) { ra.corpo(sa, ta, 0, 0, 0, m(ua.dx, "dx"), m(ua.dy, "dy"), m(ua.dz, "dz"), ua); },
painel: function (ra, sa, ta, ua) { ra.painel(sa, ta, 0, 0, 0, m(ua.dx, "dx"), m(ua.dy, "dy"), m(ua.espessura, "espessura"), ua); },
travesseiro: function (ra, sa, ta, ua) { var va = { semente: ua.semente, corVivo: ua.corVivo }; if (ua.espessura) va.esp = ua.espessura; ra.travesseiro(sa, ta, 0, 0, 0, m(ua.dx, "dx"), m(ua.dy, "dy"), va); }
};
function _(ra) {
var sa = d("Estofado", "estofado.js"), ta = d("Mob", "mobgeo.js"), ua = "\u0001", va, wa = {}; if (!sa || !ta) l("o motor de estofaria (js/estofado.js) não carregou");
Object.keys(ra).forEach(function (xa) { if (ra[xa] !== undefined && ["x", "y", "z", "rot", "giroX", "giroZ"].indexOf(xa) < 0) wa[xa] = ra[xa]; });
va = ta.cena(); Z[ra.op](sa, va, ra.material || "tecido", wa);
return va.ordem.map(function (xa) { var ya = va.grupos[xa]; return { material: ya.material, niveis: [{ v: ya.v, f: ya.f, esc: ya.esc }].concat(f(ya.lod).map(function (za) { return { v: za.v, f: za.f, esc: za.esc }; })) }; });
}
function $(ra) {
var sa = e(ra.giroX, 0) * c, ta = e(ra.giroZ, 0) * c, ua = e(ra.rot, 0) * c, va = Math.cos(sa), wa = Math.sin(sa), xa = Math.cos(ta), ya = Math.sin(ta), za = Math.cos(ua), Aa = Math.sin(ua);
return function (Ba) { var Ca = Ba[1] * va - Ba[2] * wa, Da = Ba[1] * wa + Ba[2] * va, Ea = Ba[0] * xa - Ca * ya; Ca = Ba[0] * ya + Ca * xa; return [Ea * za + Da * Aa, Ca, -Ea * Aa + Da * za]; };
}
function aa(ra) {
var sa = $(ra), ta = [[sa([1, 0, 0]), sa([0, 1, 0]), sa([0, 0, 1]), [e(ra.x, 0), e(ra.y, 0), e(ra.z, 0)]]], ua;
(Array.isArray(ra.repete) ? ra.repete : ra.repete ? [ra.repete] : []).forEach(function (va) {
var wa = Math.round(e(va.n, 1)), xa; if (wa < 1 || wa > 400) l("repetição de " + wa + " cópias (1 a 400)"); ua = [];
for (xa = 0; xa < wa; xa++) ta.forEach(function (ya) { var za = $({ rot: e(va.giro, 0) * xa }), Aa = [e(va.dx, 0) * xa, e(va.dy, 0) * xa, e(va.dz, 0) * xa]; var Ba = za(ya[3]); ua.push([za(ya[0]), za(ya[1]), za(ya[2]), [Ba[0] + Aa[0], Ba[1] + Aa[1], Ba[2] + Aa[2]]]); });
ta = ua;
});
if (ra.em) { ua = []; f(ra.em).forEach(function (va) { if (va.quando != null && !va.quando) return; var wa = $({ rot: e(va.rot, 0) }); ta.forEach(function (xa) { var ya = wa(xa[3]); ua.push([wa(xa[0]), wa(xa[1]), wa(xa[2]), [ya[0] + e(va.x, 0), ya[1] + e(va.y, 0), ya[2] + e(va.z, 0)]]); }); }); if (!ua.length) l("nenhum lugar em \"em\""); ta = ua; }
String(ra.espelha || "").split("").forEach(function (va) { var wa = { x: 0, z: 2 }[va]; if (wa == null) l("espelha aceita x, z ou xz"); ta = ta.concat(ta.map(function (xa) { return xa.map(function (ya) { ya = ya.slice(); ya[wa] = -ya[wa]; return ya; }); })); });
return ta;
}
function ba(ra) { return k(j(ra[0], ra[1]), ra[2]); }
function ca(ra, sa) {
var ta = { v: [], f: [], esc: sa.esc ? [] : undefined, uvm: sa.uvm ? [] : undefined, n: sa.n ? [] : undefined, luz: sa.luz ? [] : undefined, liso: sa.liso };
ra.forEach(function (ua) { var va = ta.v.length / 3, wa, xa = ba(ua) < 0; for (wa = 0; wa < sa.v.length; wa += 3) { var ya = sa.v[wa], za = sa.v[wa + 1], Aa = sa.v[wa + 2]; ta.v.push(h(ua[0][0] * ya + ua[1][0] * za + ua[2][0] * Aa + ua[3][0]), h(ua[0][1] * ya + ua[1][1] * za + ua[2][1] * Aa + ua[3][1]), h(ua[0][2] * ya + ua[1][2] * za + ua[2][2] * Aa + ua[3][2])); } for (wa = 0; wa < sa.f.length; wa += 3) ta.f.push(sa.f[wa] + va, sa.f[wa + (xa ? 2 : 1)] + va, sa.f[wa + (xa ? 1 : 2)] + va); if (ta.n) for (wa = 0; wa < sa.n.length; wa += 3) { var Ba = sa.n[wa], Ca = sa.n[wa + 1], Da = sa.n[wa + 2]; ta.n.push(ua[0][0] * Ba + ua[1][0] * Ca + ua[2][0] * Da, ua[0][1] * Ba + ua[1][1] * Ca + ua[2][1] * Da, ua[0][2] * Ba + ua[1][2] * Ca + ua[2][2] * Da); } if (ta.esc) ta.esc.push.apply(ta.esc, sa.esc); if (ta.luz) ta.luz.push.apply(ta.luz, sa.luz); if (ta.uvm) ta.uvm.push.apply(ta.uvm, sa.uvm); });
return ta;
}
function da(ra, sa) {
if (!ra) return sa; var ta = m(ra.raio, "arco: raio"), ua = e(ra.centro, 0), va = e(ra.ex, 1), wa = e(ra.ez, 1), xa = e(ra.desloca, 0), ya = sa.v, za;
for (za = 0; za < ya.length; za += 3) { var Aa = ya[za] / ta, Ba = ua - ya[za + 2]; ya[za] = h(Math.sin(Aa) * Ba * va); ya[za + 2] = h((ua + xa - Math.cos(Aa) * Ba) * wa); }
return sa;
}
function ea(ra, sa) {
var ta = { v: [], f: [], uvm: [], de: [] }, ua = {}, va, wa;
for (va = 0; va < sa.length; va += 3) {
var xa = sa[va] * 3, ya = sa[va + 1] * 3, za = sa[va + 2] * 3, Aa = j([ra[ya] - ra[xa], ra[ya + 1] - ra[xa + 1], ra[ya + 2] - ra[xa + 2]], [ra[za] - ra[xa], ra[za + 1] - ra[xa + 1], ra[za + 2] - ra[xa + 2]]);
var Ba = Math.abs(Aa[0]), Ca = Math.abs(Aa[1]), Da = Math.abs(Aa[2]), Ea = Da >= Ba && Da >= Ca ? 2 : (Ca >= Ba ? 1 : 0);
for (wa = 0; wa < 3; wa++) {
var Fa = sa[va + wa], Ga = Fa * 3 + Ea;
if (ua[Ga] == null) { ua[Ga] = ta.de.length; ta.de.push(Fa); ta.v.push(ra[Fa * 3], ra[Fa * 3 + 1], ra[Fa * 3 + 2]); ta.uvm.push(Ea === 0 ? ra[Fa * 3 + 2] : ra[Fa * 3], Ea === 1 ? ra[Fa * 3 + 2] : ra[Fa * 3 + 1]); }
ta.f.push(ua[Ga]);
}
}
return ta;
}
var fa = {}, ga = [];
function ha(ra, sa) {
var ta = d("FamiliaFundida", "familiafundida.js"), ua; if (!ta) l("o motor da peça fundida (js/familiafundida.js) não carregou");
ua = JSON.stringify([ra.partes, ra.passo, ra.triangulos, ra.quina, ra.fresta, ra.alcance]);
if (!fa[ua]) { fa[ua] = ta.malhas(ra, function (va) { return u(va, 0); }, aa); ga.push(ua); if (ga.length > 30) delete fa[ga.shift()]; }
return fa[ua][sa];
}
function ia(ra, sa) {
ra.luz = [];
for (var ta = 0; ta < ra.v.length; ta += 3) { var ua = (Math.sqrt(ra.v[ta] * ra.v[ta] + ra.v[ta + 2] * ra.v[ta + 2]) - sa.claro) / (sa.escuro - sa.claro || 1e-9); ra.luz.push(-e(sa.quanto, 0.8) * g(ua, 0, 1) * (1 - g(ua - 2.2, 0, 1))); }
return ra;
}
var ja = {}, ka = 0, la = 900000;
function ma(ra, sa) {
var ta = JSON.stringify(ra, function (wa, xa) { return wa === "id" || wa === "nome" || wa === "visivel" ? undefined : xa; }), ua = ja[ta]; if (ua) return ua;
ua = sa(); var va = 0; ua.forEach(function (wa) { wa.niveis.forEach(function (xa) { va += xa.v.length / 3; }); });
if (ka + va > la) { ja = {}; ka = 0; } ja[ta] = ua; ka += va; return ua;
}
function na(ra, sa, ta) {
var ua = d("PlantaEspecies", "plantaespecies.js"), va = String(sa.estacao || "verao").toLowerCase(), wa = va === "projeto", xa = ua && (ua.ESPECIES[sa.especie] || ua.GRAMAS[sa.especie]), ya, za; if (!ua) l("o gerador de plantas (js/plantaespecies.js) não carregou"); if (!xa) l("espécie \"" + sa.especie + "\" desconhecida");
if (!wa && ua.ESTACOES.indexOf(va) < 0) l("estação \"" + sa.estacao + "\" desconhecida (primavera, verao, outono, inverno ou projeto)"); if (sa.altura != null && !(sa.altura > 0)) l("a altura ficou ≤ 0");
if (ua.GRAMAS[sa.especie]) {
if (!(sa.comprimento > 0) || !(sa.largura > 0)) l("o gramado precisa de comprimento e largura maiores que zero"); var Aa = sa.comprimento / 2, Ba = sa.largura / 2, Ca = ca(ta, E({ v: [-Aa, 0, -Ba, Aa, 0, -Ba, Aa, 0, Ba, -Aa, 0, Ba, -Aa, 0.01, -Ba, Aa, 0.01, -Ba, Aa, 0.01, Ba, -Aa, 0.01, Ba], f: [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 5, 1, 0, 4, 5, 1, 6, 2, 1, 5, 6, 2, 7, 3, 2, 6, 7, 3, 4, 0, 3, 7, 4] }, 38));
delete sa.visivel; return { ok: true, erros: [], receita: sa, copias: ta, malhas: [{ sufixo: "", material: sa.material || "", v: Ca.v, f: Ca.f, lod: [], volume: h(y(Ca.v, Ca.f)), planta: { especie: sa.especie, parte: "base", area: true, altura: sa.altura, estacao: va } }] };
}
ya = wa ? ["verao"].concat(ua.ESTACOES) : [va]; for (var Da = 0; Da < ya.length && !za; Da++) za = ua.pronta(sa.especie, { nivel: 2, altura: sa.altura, copa: sa.copa, estacao: ya[Da], semente: sa.semente }).pecas.filter(function (Fa) { return Fa.papel === sa.parte; })[0];
delete sa.visivel; if (!za) return { ok: true, erros: [], receita: sa, copias: ta, malhas: [] };
var Ea = ca(ta, za.malha); return { ok: true, erros: [], receita: sa, copias: ta, malhas: [{ sufixo: "", material: sa.material || "", v: Ea.v, f: Ea.f, esc: Ea.esc, lod: [], volume: h(y(Ea.v, Ea.f)), planta: { especie: sa.especie, parte: sa.parte, altura: sa.altura, copa: sa.copa, estacao: va, semente: sa.semente } }] };
}
function oa(ra, sa, ta) {
var ua = "sólido \"" + (ra.nome || ra.id) + "\": ", va, wa, xa;
try {
if (!n[ra.op]) l("operação de forma \"" + (ra.op || "") + "\" desconhecida");
va = q(ra, sa, ta); wa = aa(va);
if (ra.op === "planta") return na(ra, va, wa);
if (va.material) va.material = String(ta(va.material)); if (va.corVivo) va.corVivo = String(ta(va.corVivo));
if (Z[ra.op] && (va.costura === "" || va.costura === "auto")) va.costura = /couro|courino/i.test(va.material) ? "pesponto" : va.cheia ? "simples" : "vivo";
if (va.costura === "vivo" && va.borda) va.borda = 0;
xa = ma(va, function () { return Z[ra.op] ? _(va) : [{ material: va.material || "", niveis: [0, 1, 2].map(function (ya) { if (ra.op === "fundido") return ha(va, ya); var za = F[ra.op](va, ya); if (ra.op === "revolucao" && (va.caminho || va.vinco)) { za = E(za, e(va.vinco, 38)); if (va.pe) ia(za, va.pe); return va.caminho ? L(za, H(va)) : za; } if (va.pe && ra.op !== "conexao") return ia(E(za, 38), va.pe); return ra.op === "tecido" || za.n ? za : E(za, 38); }) }]; });
} catch (ya) { if (!ya.receita) throw ya; return { ok: false, erros: [ua + ya.message], malhas: [] }; }
delete va.visivel;
return { ok: true, erros: [], receita: va, copias: wa, malhas: xa.map(function (ya, za) { var Aa = ya.niveis.map(function (Ba) { return da(va.arco, ca(wa, Ba)); }); return { sufixo: za ? ":" + ya.material : "", material: ya.material, v: Aa[0].v, f: Aa[0].f, esc: Aa[0].esc, uvm: Aa[0].uvm, n: Aa[0].n, luz: Aa[0].luz, liso: Aa[0].liso, lod: Aa.slice(1), volume: h(y(Aa[0].v, Aa[0].f)) }; }) };
}
function pa(ra) {
var sa = {}, ta = 0, ua = [], va = {}, wa, xa, ya = 0; for (wa = 0; wa < ra.v.length; wa += 3) { xa = Math.round(ra.v[wa] * 1e5) + "," + Math.round(ra.v[wa + 1] * 1e5) + "," + Math.round(ra.v[wa + 2] * 1e5); if (sa[xa] == null) sa[xa] = ta++; ua.push(sa[xa]); }
for (wa = 0; wa < ra.f.length; wa += 3) { var za = [ua[ra.f[wa]], ua[ra.f[wa + 1]], ua[ra.f[wa + 2]]]; if (za[0] === za[1] || za[1] === za[2] || za[0] === za[2]) continue; for (xa = 0; xa < 3; xa++) { var Aa = za[xa], Ba = za[(xa + 1) % 3], Ca = Aa < Ba ? Aa + "_" + Ba : Ba + "_" + Aa; va[Ca] = (va[Ca] || 0) + (Aa < Ba ? 1 : -1); } }
Object.keys(va).forEach(function (Da) { if (va[Da]) ya++; }); return { fechada: ya === 0, abertas: ya, volume: y(ra.v, ra.f) };
}
var qa = { VERSAO: 1, OPS: n, validar: r, construir: oa, assentar: ea, resolver: q, prova: pa, perfil: u, onda: V, arco: W, amplitude: X, _tampa: x, _faz: F, _vincar: E };
a.FamiliaForma = qa;
if (typeof module !== "undefined" && module.exports) module.exports = qa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
