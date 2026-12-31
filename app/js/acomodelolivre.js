/*RA:59f35008ed95fa72cb88753968b3be02:5f95cf94c4f6af18cc6952191668f9ce*/
(function (a) {
"use strict";
function b(pa, qa) { if (a[pa]) return a[pa]; if (typeof require === "function") { try { return require(qa); } catch (ra) {} } return null; }
function c() { return b("PerfisAco", "./perfisaco.js"); }
function d() { return b("AcoModelo", "./acomodelo.js"); }
function e() { return b("AcoMateriais", "./acomateriais.js"); }
function f() { return b("BimMetal", "./metalpeca.js"); }
function g() { return b("MetalCriar", "./metalcriar.js"); }
function h() { return b("AcoAnalise", "./acoanalise.js"); }
function i() { return b("AcoCargas", "./acocargas.js"); }
function j() { return b("AcoVento", "./acovento.js"); }
function k() { return b("AcoIsopletas", "./acoisopletas.js"); }
function l(pa, qa) { if (pa == null || pa === "") return qa; var ra = Number(pa); return isFinite(ra) ? ra : qa; }
function m(pa) { return Array.isArray(pa) ? pa : []; }
function n(pa) { return typeof pa === "number" && isFinite(pa); }
function o(pa, qa) { if (pa == null || !isFinite(pa)) return "—"; qa = qa == null ? 2 : qa; var ra = (Math.round(pa * Math.pow(10, qa)) / Math.pow(10, qa)).toFixed(qa); return ra.replace(".", ","); }
function p(pa) { return Math.round(pa * 1e6) / 1e6; }
function q(pa, qa) { return [pa[0] + qa[0], pa[1] + qa[1], pa[2] + qa[2]]; }
function r(pa, qa) { return [pa[0] - qa[0], pa[1] - qa[1], pa[2] - qa[2]]; }
function s(pa, qa) { return [pa[0] * qa, pa[1] * qa, pa[2] * qa]; }
function t(pa, qa) { return pa[0] * qa[0] + pa[1] * qa[1] + pa[2] * qa[2]; }
function u(pa, qa) { return [pa[1] * qa[2] - pa[2] * qa[1], pa[2] * qa[0] - pa[0] * qa[2], pa[0] * qa[1] - pa[1] * qa[0]]; }
function v(pa) { return Math.sqrt(t(pa, pa)); }
function w(pa) { var qa = v(pa); return qa > 1e-12 ? s(pa, 1 / qa) : null; }
function x(pa, qa) { return v(r(pa, qa)); }
function y(pa) { return Array.isArray(pa) ? [l(pa[0], 0), l(pa[1], 0), l(pa[2], 0)] : null; }
var z = [0, 1, 0];
var A = 0.01;
var B = Math.cos(15 * Math.PI / 180);
var C = "ABNT NBR 6120:2019";
var D = [
{ id: "escritorio", grupo: "Edifícios comerciais, corporativos e de escritórios", local: "Salas de uso geral e sanitários", q: 2.5, pag: 21, psi: "Q-uso-a" },
{ id: "escritorio-corredor", grupo: "Edifícios comerciais, corporativos e de escritórios", local: "Corredores de uso comum", q: 3, pag: 21, psi: "Q-uso-a" },
{ id: "callcenter", grupo: "Edifícios comerciais, corporativos e de escritórios", local: "Call center", q: 3, pag: 21, psi: "Q-uso-b" },
{ id: "arquivo-deslizante", grupo: "Edifícios comerciais, corporativos e de escritórios", local: "Regiões de arquivos deslizantes", q: 5, pag: 21, psi: "Q-cobertura" },
{ id: "industrial-adm", grupo: "Edificações industriais", local: "Salas administrativas", q: 2.5, pag: 21, psi: "Q-uso-a", nota: "Edificações industriais: as cargas devem ser validadas caso a caso, com os mínimos da Tabela 10 (nota s)." },
{ id: "industrial-corredor", grupo: "Edificações industriais", local: "Corredores", q: 3, pag: 21, psi: "Q-uso-a", nota: "Edificações industriais: validar caso a caso (nota s)." },
{ id: "industrial-refeitorio", grupo: "Edificações industriais", local: "Refeitórios", q: 3, pag: 21, psi: "Q-uso-b", nota: "Edificações industriais: validar caso a caso (nota s)." },
{ id: "industrial-producao", grupo: "Edificações industriais", local: "Áreas de produção, processos, manufatura etc.", q: null, pag: 21, psi: "Q-uso-b", nota: "A Tabela 10 remete a 6.8 (cargas em fábricas e armazéns): o valor é do projeto — informe a carga do equipamento/processo (do fabricante)." },
{ id: "deposito", grupo: "Depósitos de uso geral", local: "Depósito (validar caso a caso)", q: 7.5, pag: 20, psi: "Q-cobertura", estoque: { ate: 2.5, base: 7.5, porMetro: 3 }, nota: "7,5 kN/m² até 2,5 m de altura de estoque + 3 kN/m² por metro de estoque excedente (nota p: altura de estoque = pé-direito disponível para empilhar). Tráfego de empilhadeira: verificar 6.6.2 (nota q)." },
{ id: "deposito-mercadorias", grupo: "Depósitos de uso geral", local: "Locais sujeitos ao acúmulo de mercadorias, incluindo zonas de acesso", q: 7.5, pag: 20, psi: "Q-cobertura" },
{ id: "residencial", grupo: "Edifícios residenciais", local: "Dormitórios, sala, copa, cozinha, sanitários", q: 1.5, pag: 20, psi: "Q-uso-a" },
{ id: "residencial-servico", grupo: "Edifícios residenciais", local: "Despensa, área de serviço e lavanderia", q: 2, pag: 20, psi: "Q-uso-a" },
{ id: "residencial-comum", grupo: "Edifícios residenciais", local: "Corredores de uso comum; depósitos", q: 3, pag: 20, psi: "Q-uso-a" },
{ id: "loja", grupo: "Lojas, centros comerciais, shopping centers", local: "Circulações e lojas em geral", q: 4, pag: 24, psi: "Q-uso-b" },
{ id: "loja-mezanino", grupo: "Lojas, centros comerciais, shopping centers", local: "Mezanino metálico (apenas carga de uso)", q: 2, pag: 24, psi: "Q-uso-b" },
{ id: "loja-deposito", grupo: "Lojas, centros comerciais, shopping centers", local: "Depósitos", q: 5, pag: 24, psi: "Q-cobertura" },
{ id: "loja-adm", grupo: "Lojas, centros comerciais, shopping centers", local: "Salas administrativas", q: 2.5, pag: 24, psi: "Q-uso-a" },
{ id: "passarela-sem-publico", grupo: "Escadas e passarelas", local: "Sem acesso público", q: 2.5, pag: 21, psi: "Q-uso-a", nota: "Nota t: passarelas NÃO inseridas nas edificações não fazem parte do escopo da NBR 6120 — consultar a ABNT NBR 7188." },
{ id: "passarela-publico", grupo: "Escadas e passarelas", local: "Com acesso público", q: 3, pag: 21, psi: "Q-uso-b", nota: "Nota t: passarelas NÃO inseridas nas edificações não fazem parte do escopo da NBR 6120 — consultar a ABNT NBR 7188." },
{ id: "passarela-comercial", grupo: "Escadas e passarelas", local: "Edifícios comerciais, clubes, escritórios, bibliotecas", q: 3, pag: 21, psi: "Q-uso-a", nota: "Nota t: passarelas NÃO inseridas nas edificações → ABNT NBR 7188." },
{ id: "passarela-shopping", grupo: "Escadas e passarelas", local: "Cinemas, centros comerciais, shopping centers", q: 4, pag: 21, psi: "Q-uso-b", nota: "Nota t: passarelas NÃO inseridas nas edificações → ABNT NBR 7188." },
{ id: "area-tecnica", grupo: "Áreas técnicas", local: "Áreas técnicas em geral (fora da projeção dos equipamentos), exceto barrilete", q: 3, pag: 17, psi: "Q-uso-b", nota: "Áreas técnicas: validar caso a caso; o peso dos equipamentos é à parte (carga pontual ou permanente)." },
{ id: "forro-manutencao", grupo: "Edifícios residenciais", local: "Forro acessível apenas para manutenção e sem estoque de materiais", q: 0.1, pag: 20, psi: "Q-uso-a" },
{ id: "cobertura", grupo: "Coberturas", local: "Cobertura com acesso só para manutenção (NBR 6120:2019, 6.4)", q: null, pag: null, psi: "Q-cobertura", cobertura: true },
{ id: "outro", grupo: "Outro", local: "Valor informado pelo engenheiro", q: null, pag: null, psi: "Q-uso-b", informado: true }
];
function E(pa) { for (var qa = 0; qa < D.length; qa++) if (D[qa].id === pa) return D[qa]; return null; }
function F(pa) {
pa = pa || {};
var qa = E(pa.uso) || E("outro"), ra = [], sa = null, ta = "", ua = "";
if (qa.cobertura) {
var va = i(), wa = va ? va.sobrecargaCobertura(l(pa.inclinacaoPct, 3), { empocamentoVerificado: !!pa.empocamentoVerificado }) : null;
if (!wa || !wa.ok) return { ok: false, motivo: wa ? wa.motivo : "AcoCargas não carregado." };
sa = wa.q; ta = wa.texto; ua = wa.referencia; ra = ra.concat(m(wa.avisos));
} else if (qa.informado || qa.q == null) {
sa = l(pa.qInformado, null);
if (sa == null || !(sa >= 0)) return { ok: false, motivo: qa.id === "outro" ? "Informe a sobrecarga de uso (kN/m²)." : "\"" + qa.local + "\": " + (qa.nota || "a Tabela 10 não dá o valor — informe a carga.") };
ta = "q = " + o(sa, 2) + " kN/m² informado pelo engenheiro" + (qa.id !== "outro" ? " (" + qa.grupo + " — " + qa.local + ": " + (qa.nota || "") + ")" : "");
ua = qa.pag ? C + ", Tabela 10 (p. " + qa.pag + ")" : "valor do projeto";
} else if (qa.estoque) {
var xa = l(pa.alturaEstoque, qa.estoque.ate), ya = Math.max(0, xa - qa.estoque.ate);
sa = qa.estoque.base + qa.estoque.porMetro * ya;
ta = qa.grupo + " — " + qa.local + ": q = " + o(qa.estoque.base, 1) + " + " + o(qa.estoque.porMetro, 0) + " × " + o(ya, 2) + " = " + o(sa, 2) + " kN/m² (altura de estoque " + o(xa, 2) + " m)";
ua = C + ", Tabela 10 (p. " + qa.pag + ")";
} else {
sa = qa.q; ta = qa.grupo + " — " + qa.local + ": q = " + o(sa, sa < 1 ? 2 : 1) + " kN/m²"; ua = C + ", Tabela 10 (p. " + qa.pag + ")";
}
if (qa.nota) ra.push(qa.nota);
if (pa.qInformado != null && !qa.informado && qa.q != null && l(pa.qInformado, 0) > sa) { sa = l(pa.qInformado, sa); ta += " — adotado " + o(sa, 2) + " kN/m² (informado, maior que o da norma)"; }
return { ok: true, q: sa, texto: ta, referencia: ua, psi: qa.psi, uso: qa, avisos: ra,
psiTexto: "ψ da categoria \"" + (i() && i().PSI[qa.psi] ? i().PSI[qa.psi].nome : qa.psi) + "\" (NBR 8800:2008, Tabela 2 — classificação do uso conferir)" };
}
var G = [
{ id: "chapa-aco", nome: "Chapa de aço (piso)", porEsp: 78.5, unidade: "mm", texto: "78,5 kN/m³ × espessura", ref: C + ", Tabela 1 (aço 77 a 78,5 kN/m³; adotado 78,5)" },
{ id: "concreto", nome: "Laje de concreto armado (espessura média)", porEsp: 25, unidade: "cm", texto: "25 kN/m³ × espessura", ref: C + ", Tabela 1 (concreto armado 25 kN/m³)" },
{ id: "rev-com-5", nome: "Revestimento de piso residencial/comercial 5 cm", valor: 1.0, ref: C + ", Tabela 4 (γ = 20 kN/m³)" },
{ id: "rev-com-7", nome: "Revestimento de piso residencial/comercial 7 cm", valor: 1.4, ref: C + ", Tabela 4 (γ = 20 kN/m³)" },
{ id: "rev-ind-5", nome: "Revestimento de piso industrial 5 cm", valor: 1.7, ref: C + ", Tabela 4 (γ = 34 kN/m³)" },
{ id: "rev-ind-7", nome: "Revestimento de piso industrial 7 cm", valor: 2.4, ref: C + ", Tabela 4 (γ = 34 kN/m³)" }
];
var H = { "G-industrializado": { id: "GI", nome: "Permanente — elementos industrializados (γ 1,35)" }, "G-insitu": { id: "GL", nome: "Permanente — industrializados com adições in loco (γ 1,40)" },
"G-geral": { id: "GE", nome: "Permanente — elementos construtivos em geral e equipamentos (γ 1,50)" },
"G-removivel": { id: "GR", nome: "Permanente removível — instalações, forro, placas solares (γ 1,50; favorável 0 — AUDITORIA A7)" } };
function I(pa, qa, ra) {
var sa = String(pa || "");
if (ra && ra.forma === "circ") return "diagonal";
if (/contravent|diagonal|tirante|m[aã]o.?francesa/i.test(sa)) return "diagonal";
if (Math.abs(t(qa, z)) >= B) return "pilar";
if (/ter[cç]a|travessa/i.test(sa)) return "terca";
return "viga";
}
var J = { pilar: "P", viga: "V", terca: "T", diagonal: "D" };
var K = { pilar: 1, viga: 1, terca: 1, diagonal: 1 };
function L(pa) {
var qa = b("AcoSecao", "./acosecao.js"); if (!qa || !pa) return null;
var ra = l(pa.d, 0) * 1000, sa = l(pa.bf, 0) * 1000, ta = l(pa.tw, 0) * 1000, ua = l(pa.tf, 0) * 1000;
var va = String(pa.rotulo || pa.nome || ("PS " + Math.round(ra) + " x " + Math.round(sa) + " x " + o(ta, 1) + " x " + o(ua, 1)));
var wa = { nome: va, forma: "I", d: ra, bf: sa, tw: ta, tf: ua, r: 0, soldado: true };
var xa = qa.dePerfil(wa, "I"); if (!xa || !(xa.A > 0)) return null;
wa.massa = xa.massa;
return { nome: va, mm: xa, A: xa.A * 1e-6, Iz: xa.Ix * 1e-12, Iy: xa.Iy * 1e-12, J: xa.J * 1e-12, massa: xa.massa, forma: "I", cat: wa, soldado: true };
}
var M = { pilar: "pilar", viga: "viga", terca: "terça", diagonal: "diagonal" };
function N(pa) {
if (pa["Chapa de topo"] || pa["Chapa de extremidade"] || pa["Chapa de mesa (superior)"] || pa["Mata-junta (mesa superior)"]) return "rigida";
if (pa["Cantoneira de topo (momento)"]) return "rigida";
if (pa["Chapa de cabeça"]) return "rotulada";
if (pa["Tala da alma"] || pa["Tala da mesa"]) return "continua";
if (pa["Cantoneira de ligação"] || pa["Clip de terça"] || pa["Chapa gusset"] || pa["Gusset de nó"] || pa["Chapa simples"] || pa["Chapa de topo curta"] || pa["Cantoneira de assento"] || pa["Chapa de assento"]) return "rotulada";
if (pa["Placa de base"]) return "base";
return null;
}
var O = { rigida: "chapa de extremidade/topo (rígida)", continua: "emenda por cobrejunta (contínua)", rotulada: "rotulada (cantoneira/clip/gusset)", base: "placa de base" };
function P(pa, qa) {
qa = qa || {};
var ra = c(), sa = d(), ta = e(), ua = f(), va = g();
var wa = { ok: true, pecas: [], semPerfil: [], semAco: [], ignoradas: [], curtas: [], ligacoes: {}, avisos: [], estrutura: { aco: 0, outros: 0, semClasse: [], adotado: 0 }, naoVerificados: [], tipologias: [] };
if (!ra || !sa || !ta || !ua || !va) { wa.ok = false; wa.motivo = "Motores não carregados (perfisaco, acomodelo, acomateriais, metalpeca, metalcriar)."; return wa; }
var xa = null; if (m(qa.ids).length) { xa = {}; qa.ids.forEach(function (Ba) { xa[String(Ba)] = 1; }); }
function ya(Ba) { return wa.ligacoes[Ba] || (wa.ligacoes[Ba] = { id: Ba, papeis: {}, membros: {}, pecas: [] }); }
m(pa).forEach(function (Ba) {
if (Ba && (Ba.tipo === "pilar" || Ba.tipo === "viga") && !Ba.metal) { za(Ba); return; }
if (!Ba || Ba.tipo !== "metal" || !Ba.metal) return;
var Ca = Ba.metal, Da = String(Ba.id);
if (Ca.lig) { var Ea = ya(String(Ca.lig)); Ea.papeis[Ca.papel] = true; Ea.pecas.push(Da); if (Ca.soldadaEm != null) Ea.membros[String(Ca.soldadaEm)] = true; if (Ba.ligInfo && Ba.ligInfo.tipologia) Ea.tipologia = String(Ba.ligInfo.tipologia); if (Ba.ligInfo && Ba.ligInfo.entrada && !Ea.entrada) Ea.entrada = Ba.ligInfo.entrada; if (Ba.ligInfo && Ba.ligInfo.ligDim && !Ea.ligDim) Ea.ligDim = Ba.ligInfo.ligDim;
if (Ba.ligInfo && Ba.ligInfo.aConfirmar && Ba.ligInfo.origem === "lancar-viga") Ea.provisoria = true;
return; }
if (Ca.kind !== "perfil") { if (Ca.kind === "chapa" || Ca.kind === "mecanica") wa.ignoradas.push({ id: Da, nome: ua.nome(Ba), motivo: "não é barra (chapa/peça mecânica fora de ligação): não entra no modelo de barras" }); return; }
m(Ba.metalFuros).concat(m(Ca.furos)).forEach(function (Xa) { if (Xa && Xa.lig != null) ya(String(Xa.lig)).membros[Da] = true; });
if (xa && !xa[Da]) return;
var Fa = ua.nome(Ba), Ga = Ca.perfil && Ca.perfil.cat, Ha = Ga ? ra.obter(Ga) : null;
var Ia = Ha ? sa.secaoDe(Ha.nome) : null;
if (!Ha && Ca.perfil && Ca.perfil.soldadoCalc) { var Ja = L(Ca.perfil); if (Ja) { Ia = Ja; Ha = Ja.cat; } }
if (!Ia || !Ia.mm) { wa.semPerfil.push({ id: Da, nome: Fa, perfil: Ga || (Ca.perfil && Ca.perfil.forma) || "?", motivo: Ga ? "perfil \"" + Ga + "\" sem propriedades no catálogo" : "perfil paramétrico (sem nome do catálogo)" }); return; }
var Ka = va.linhaAtual(Ba), La = y(Ka.a), Ma = y(Ka.b), Na = x(La, Ma);
if (!(Na > 0.05)) { wa.curtas.push({ id: Da, nome: Fa, L: Na }); return; }
var Oa = w(r(Ma, La)), Pa = ua.quadro(Ba), Qa = y(Pa.Y);
Qa = w(r(Qa, s(Oa, t(Qa, Oa)))) || (Math.abs(Oa[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
var Ra = ua.secao(Ca.perfil) || {}, Sa = l(Ra.alt, 0.2), Ta = l(Ra.larg, 0.1);
var Ua = ta.aco(Ca.aco);
if (!Ua) { wa.semAco.push({ id: Da, nome: Fa, aco: Ca.aco || "(vazio)" }); return; }
var Va = Ca.calc && typeof Ca.calc === "object" ? JSON.parse(JSON.stringify(Ca.calc)) : null;
var Wa = Va && K[Va.papel] ? Va.papel : I(Ca.papel, Oa, Ia);
if (Va) {
m(Va.naoVerificado).forEach(function (Xa) { if (Xa && Xa.tema && !wa.naoVerificados.some(function (Ya) { return Ya.tema === Xa.tema && Ya.motivo === Xa.motivo; })) wa.naoVerificados.push({ tema: String(Xa.tema), motivo: String(Xa.motivo || "") }); });
if (Va.tipologia && wa.tipologias.indexOf(String(Va.tipologia)) < 0) wa.tipologias.push(String(Va.tipologia));
}
wa.pecas.push({ id: Da, nome: Fa, cat: Ha.nome, sec: Ia, reg: Ha, aco: { id: Ua.id, fy: Ua.fy, fu: Ua.fu }, papelBim: Ca.papel, papel: Wa,
a: La, b: Ma, L: Na, X: Oa, ey: Qa, ez: u(Oa, Qa), alt: Sa, larg: Ta, h: Math.max(Sa, Ta),
tracao: (Ia.forma === "circ" && !(Va && Va.compressao)) || !!(Va && Va.tracao), calc: Va });
});
function za(Ba) {
var Ca = String(Ba.id), Da = Ba.perfil || {}, Ea = wa.estrutura;
if (Ba.material !== "aco") { Ea.outros++; return; }
Ea.aco++;
if (xa && !xa[Ca]) return;
var Fa = (Ba.nome || (Ba.tipo === "pilar" ? "Pilar" : "Viga")) + (Da.cat ? " " + Da.cat : "") + " (Estrutura)";
var Ga = Da.cat ? ra.obter(Da.cat) : null, Ha = Ga ? sa.secaoDe(Ga.nome) : null;
if (!Ha || !Ha.mm) { wa.semPerfil.push({ id: Ca, nome: Fa, perfil: Da.cat || Da.forma || "?", motivo: Da.cat ? "perfil \"" + Da.cat + "\" sem propriedades no catálogo" : "medidas digitadas na aba Estrutura (sem perfil do catálogo)", estrutura: true }); return; }
var Ia, Ja, Ka, La = l(Ba.rotY, 0), Ma = Math.cos(La), Na = Math.sin(La);
if (Ba.tipo === "pilar") {
var Oa = l(Ba.altura, 0), Pa = Ba.basePilar != null ? l(Ba.basePilar, 0) : l(Ba.cy, 0) - Oa / 2, Qa = Ba.estilo === "inclinado";
Ia = [l(Ba.cx, 0), Pa, l(Ba.cz, 0)]; Ja = [Ia[0] + (Qa ? l(Ba.topoDx, 0) : 0), Pa + Oa, Ia[2] + (Qa ? l(Ba.topoDz, 0) : 0)];
Ka = [Na, 0, Ma];
} else {
var Ra = l(Ba.comprimento, 0), Sa = Ba.topoViga != null ? l(Ba.topoViga, 0) : l(Ba.cy, 0) + l(Ba.altura, 0) / 2;
Ia = [l(Ba.cx, 0) - Ma * Ra / 2, Sa + l(Ba.dIni, 0), l(Ba.cz, 0) + Na * Ra / 2]; Ja = [l(Ba.cx, 0) + Ma * Ra / 2, Sa + l(Ba.dFim, 0), l(Ba.cz, 0) - Na * Ra / 2];
Ka = z;
}
var Ta = x(Ia, Ja); if (!(Ta > 0.05)) { wa.curtas.push({ id: Ca, nome: Fa, L: Ta }); return; }
var Ua = w(r(Ja, Ia)); Ka = w(r(Ka, s(Ua, t(Ka, Ua)))) || (Math.abs(Ua[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
var Va = Ba.aco || qa.acoEstrutura || null, Wa = Va ? ta.aco(Va) : null;
if (!Wa) { wa.semAco.push({ id: Ca, nome: Fa, aco: Va || "(a aba Estrutura não guarda a classe do aço)", estrutura: true }); Ea.semClasse.push(Ca); return; }
if (!Ba.aco) Ea.adotado++;
var Xa = ua.secao(ra.paraPerfil ? ra.paraPerfil(Ga.nome) : Da) || {}, Ya = l(Xa.alt, l(Ba.tipo === "pilar" ? Ba.espessura : Ba.altura, 0.2)), Za = l(Xa.larg, l(Ba.tipo === "pilar" ? Ba.comprimento : Ba.espessura, 0.1));
var _a = I(Ba.tipo === "pilar" ? "Pilar" : "Viga", Ua, Ha);
wa.pecas.push({ id: Ca, nome: Fa, cat: Ga.nome, sec: Ha, reg: Ga, aco: { id: Wa.id, fy: Wa.fy, fu: Wa.fu }, papelBim: Ba.tipo === "pilar" ? "Pilar" : "Viga", papel: _a,
a: Ia, b: Ja, L: Ta, X: Ua, ey: Ka, ez: u(Ua, Ka), alt: Ya, larg: Za, h: Math.max(Ya, Za), tracao: Ha.forma === "circ", origem: "estrutura" });
}
if (wa.estrutura.outros) wa.avisos.push(wa.estrutura.outros + " pilar(es)/viga(s) de concreto ou madeira da aba Estrutura não entram no cálculo de aço.");
Object.keys(wa.ligacoes).forEach(function (Ba) { var Ca = wa.ligacoes[Ba]; Ca.tipo = N(Ca.papeis); Ca.membros = Object.keys(Ca.membros); });
if (wa.semPerfil.length || wa.semAco.length) wa.ok = false;
var Aa = {}; wa.pecas.forEach(function (Ba) { Aa[Ba.papel] = (Aa[Ba.papel] || 0) + 1; Ba.mid = J[Ba.papel] + Aa[Ba.papel]; });
return wa;
}
function Q(pa, qa, ra, sa) { var ta = t(r(pa, qa), ra); var ua = Math.max(0, Math.min(sa, ta)); return { t: ta, tc: ua, d: x(pa, q(qa, s(ra, ua))) }; }
function R(pa, qa) {
var ra = s(pa.X, pa.L), sa = s(qa.X, qa.L), ta = r(pa.a, qa.a), ua = t(ra, ra), va = t(sa, sa), wa = t(sa, ta), xa = t(ra, ta), ya = t(ra, sa), za = ua * va - ya * ya, Aa, Ba;
if (za < 1e-12 * ua * va) return null;
Aa = Math.max(0, Math.min(1, (ya * wa - xa * va) / za)); Ba = (ya * Aa + wa) / va;
if (Ba < 0) { Ba = 0; Aa = Math.max(0, Math.min(1, -xa / ua)); } else if (Ba > 1) { Ba = 1; Aa = Math.max(0, Math.min(1, (ya - xa) / ua)); }
var Ca = q(pa.a, s(ra, Aa)), Da = q(qa.a, s(sa, Ba));
return { s: Aa * pa.L, t: Ba * qa.L, d: x(Ca, Da), P: Ca, Q: Da };
}
var S = { pilar: 4, viga: 3, terca: 2, diagonal: 1 };
function T(pa) { return S[pa.papel] * 10 + pa.alt; }
function U(pa, qa) {
var ra = Array.isArray(pa.P) ? y(pa.P) : null, sa = pa.ref && Array.isArray(pa.ref.a) && Array.isArray(pa.ref.b) ? { a: y(pa.ref.a), b: y(pa.ref.b) } : null;
var ta = pa.s == null || pa.s === "" ? null : l(pa.s, null);
if (ra && sa) {
var ua = r(sa.b, sa.a), va = v(ua); if (!(va > 1e-6)) return ta != null ? ta : qa.L / 2;
var wa = s(ua, 1 / va), xa = t(r(ra, sa.a), wa), ya = Math.abs(t(qa.X, wa)) > 0.9999;
function afast(Ea) { var Fa = r(Ea, sa.a); return v(r(Fa, s(wa, t(Fa, wa)))); }
var za = t(qa.X, wa) >= 0, Aa = za ? sa.a : sa.b, Ba = za ? sa.b : sa.a;
if (ya && afast(qa.a) <= 0.5 * qa.h + 0.01 && afast(qa.b) <= 0.5 * qa.h + 0.01 && x(qa.a, Aa) <= 0.6 + 0.5 * qa.h && x(qa.b, Ba) <= 0.6 + 0.5 * qa.h) return Q(ra, qa.a, qa.X, qa.L).t;
var Ca = xa / va, Da = t(qa.X, wa) >= 0 ? Ca * qa.L : (1 - Ca) * qa.L;
V.push("Carga pontual \"" + (pa.nome || "") + "\": a peça " + qa.mid + " mudou de lugar desde que a carga foi lançada — a carga a acompanhou na mesma fração do comprimento (" + o(Ca * 100, 1) + " %, " + o(Da, 2) + " m do início); confira a posição.");
return Da;
}
return ta != null ? ta : qa.L / 2;
}
var V = [];
var W = { pendular: true };
var X = { correntes: true, sentido: true, alturaTelhado: true, zonaParede: true };
var Y = { semPar: true, fator: 100 };
function Z(pa, qa) { return pa[0] * qa[0] + pa[1] * qa[1] + pa[2] * qa[2]; }
function _(pa, qa) {
qa = qa || {};
var ra = e(), sa = ra ? ra.CONST.E * 1000 : 2e8, ta = ra ? ra.CONST.G * 1000 : 7.7e7;
var ua = pa.pecas, va = [], wa = [], xa = [];
var ya = ua.length;
var za = []; ua.forEach(function (fc, gc) { za.push({ P: fc.a, ip: gc, lado: "ini" }, { P: fc.b, ip: gc, lado: "fim" }); });
var Aa = za.map(function (fc, gc) { return gc; });
function Ba(fc) { while (Aa[fc] !== fc) { Aa[fc] = Aa[Aa[fc]]; fc = Aa[fc]; } return fc; }
function Ca(fc, gc) { fc = Ba(fc); gc = Ba(gc); if (fc !== gc) Aa[Math.max(fc, gc)] = Math.min(fc, gc); }
function Da(fc, gc) { return A + 0.5 * (ua[fc].h + ua[gc].h); }
for (var Ea = 0; Ea < za.length; Ea++) for (var Fa = Ea + 1; Fa < za.length; Fa++) {
if (za[Ea].ip === za[Fa].ip) continue;
if (x(za[Ea].P, za[Fa].P) <= Da(za[Ea].ip, za[Fa].ip)) Ca(Ea, Fa);
}
var Ga = null;
function Ha() {
var fc = {}, gc = [];
za.forEach(function (hc, ic) { var jc = Ba(ic); if (!fc[jc]) { fc[jc] = { ends: [], passa: [] }; gc.push(fc[jc]); } fc[jc].ends.push(ic); });
gc.forEach(function (hc) {
var ic = [0, 0, 0], jc = 0; hc.ends.forEach(function (kc) { ic = q(ic, za[kc].P); jc = Math.max(jc, ua[za[kc].ip].h); });
hc.c = s(ic, 1 / hc.ends.length); hc.h = jc; hc.ips = {}; hc.ends.forEach(function (kc) { hc.ips[za[kc].ip] = true; });
});
return gc;
}
for (var Ia = 0; Ia < 4; Ia++) {
Ga = Ha();
var Ja = false;
Ga.forEach(function (fc) {
for (var gc = 0; gc < ya; gc++) {
if (fc.ips[gc]) continue;
var hc = ua[gc], ic = Q(fc.c, hc.a, hc.X, hc.L), jc = A + 0.5 * (hc.h + fc.h), kc = A + 0.5 * fc.h;
if (ic.d > jc) continue;
if (ic.tc <= kc || ic.tc >= hc.L - kc) { var lc = ic.tc <= kc ? 2 * gc : 2 * gc + 1; if (x(za[lc].P, fc.c) <= jc + kc) { Ca(fc.ends[0], lc); Ja = true; } }
}
});
if (!Ja) break;
}
Ga = Ha();
var Ka = 0, La = 0;
Ga.forEach(function (fc) {
if (fc.ends.length !== 1) return;
var gc = fc.ends[0], hc = za[gc], ic = ua[hc.ip]; if (ic.papel !== "diagonal") return;
var jc = hc.lado === "ini" ? s(ic.X, -1) : ic.X, kc = null;
Ga.forEach(function (lc) {
if (lc === fc || lc.ips[hc.ip]) return;
var mc = r(lc.c, hc.P), nc = t(mc, jc), oc = v(r(mc, s(jc, nc)));
if (nc > 0 && nc <= 0.6 && oc <= A + 0.5 * lc.h + 0.02 && (!kc || nc < kc.al)) kc = { g: lc, al: nc };
});
if (kc) { Ca(gc, kc.g.ends[0]); Ka++; La = Math.max(La, kc.al); }
});
if (Ka) { Ga = Ha(); va.push({ tema: "Diagonais recuadas", decisao: Ka + " ponta(s) de diagonal recuada(s) pela ligação desenhada (até " + o(La * 1000, 0) + " mm) ligadas ao nó para onde apontam", motivo: "a chapa de apoio/gusset leva a força da diagonal até o nó; a diagonal continua articulada nas pontas" }); }
Ga.forEach(function (fc) {
for (var gc = 0; gc < ya; gc++) {
if (fc.ips[gc]) continue;
var hc = ua[gc], ic = Q(fc.c, hc.a, hc.X, hc.L), jc = A + 0.5 * (hc.h + fc.h), kc = A + 0.5 * fc.h;
if (ic.d <= jc && ic.tc > kc && ic.tc < hc.L - kc) fc.passa.push({ ip: gc, t: ic.tc, d: ic.d });
}
});
var Ma = 0;
for (var Na = 0; Na < ya; Na++) for (var Oa = Na + 1; Oa < ya; Oa++) {
var Pa = ua[Na], Qa = ua[Oa];
if (Pa.papel === "diagonal" || Qa.papel === "diagonal") continue;
var Ra = R(Pa, Qa); if (!Ra) continue;
var Sa = A + 0.5 * (Pa.h + Qa.h), Ta = A + 0.5 * Qa.h, Ua = A + 0.5 * Pa.h;
if (Ra.d > Sa || Ra.s <= Ta || Ra.s >= Pa.L - Ta || Ra.t <= Ua || Ra.t >= Qa.L - Ua) continue;
var Va = Ga.some(function (fc) { return fc.passa.some(function (gc) { return gc.ip === Na; }) && fc.passa.some(function (gc) { return gc.ip === Oa; }); });
if (Va) continue;
Ga.push({ ends: [], passa: [{ ip: Na, t: Ra.s, d: 0 }, { ip: Oa, t: Ra.t, d: Ra.d }], c: s(q(Ra.P, Ra.Q), 0.5), h: Math.max(Pa.h, Qa.h), ips: {}, cruz: true });
Ma++;
}
if (Ma) va.push({ tema: "Cruzamentos", decisao: Ma + " cruzamento(s) de vigas/pilares viraram nó (as peças continuam contínuas e ficam ligadas ali)", motivo: "as linhas de cálculo se cruzam dentro da seção das peças — elas se tocam; se uma passa por baixo da outra sem ligação, afaste as peças no modelo" });
V = [];
m(qa.pontos).forEach(function (fc) {
var gc = -1; for (var hc = 0; hc < ya; hc++) if (ua[hc].id === String(fc.peca)) gc = hc;
if (gc < 0) return;
var ic = ua[gc], jc = U(fc, ic);
var kc = Math.max(0, Math.min(ic.L, jc)), lc = q(ic.a, s(ic.X, kc));
if (jc < -0.005 || jc > ic.L + 0.005) wa.push("Carga pontual \"" + (fc.nome || "") + "\": a posição (" + o(jc, 2) + " m do início) cai fora da peça " + ic.mid + " (" + o(ic.L, 2) + " m) — foi levada à ponta; confira.");
var mc = Ga.filter(function (oc) { return (oc.ips[gc] || oc.passa.some(function (pc) { return pc.ip === gc; })) && x(oc.c, lc) <= A + 0.5 * ic.h; })[0];
if (mc) { fc._grupo = mc; return; }
var nc = { ends: [], passa: [{ ip: gc, t: kc, d: 0 }], c: lc, h: ic.h, ips: {}, carga: true };
Ga.push(nc); fc._grupo = nc;
});
V.forEach(function (fc) { if (wa.indexOf(fc) < 0) wa.push(fc); });
var Wa = 0, Xa = 0;
Ga.forEach(function (fc) {
var gc = null;
fc.passa.forEach(function (kc) { if (!gc || T(ua[kc.ip]) > T(ua[gc.ip])) gc = kc; });
var hc;
if (gc) { var ic = ua[gc.ip]; hc = q(ic.a, s(ic.X, gc.t)); }
else {
var jc = null; fc.ends.forEach(function (kc) { if (jc === null || T(ua[za[kc].ip]) > T(ua[za[jc].ip])) jc = kc; });
hc = za[jc].P.slice();
}
fc.pos = [p(hc[0]), p(hc[1]), p(hc[2])];
fc.host = gc;
});
function Ya(fc, gc) { var hc = 2 * fc + (gc === "fim" ? 1 : 0); for (var ic = 0; ic < Ga.length; ic++) if (Ga[ic].ends.indexOf(hc) >= 0) return Ga[ic]; return null; }
for (var Za = 0; Za < 2; Za++) Ga.forEach(function (fc) {
if (!fc.host) return;
var gc = ua[fc.host.ip], hc = Ya(fc.host.ip, "ini"), ic = Ya(fc.host.ip, "fim"); if (!hc || !ic) return;
var jc = hc.pos, kc = ic.pos, lc = r(kc, jc), mc = t(lc, lc); if (!(mc > 1e-12)) return;
if (x(jc, gc.a) < 1e-6 && x(kc, gc.b) < 1e-6) return;
var nc = q(gc.a, s(gc.X, fc.host.t)), oc = Math.max(0, Math.min(1, t(r(nc, jc), lc) / mc)), pc = q(jc, s(lc, oc));
fc.pos = [p(pc[0]), p(pc[1]), p(pc[2])];
});
Ga.forEach(function (fc) {
fc.ends.forEach(function (hc) { var ic = x(za[hc].P, fc.pos); if (ic > 1e-4) { Xa++; Wa = Math.max(Wa, ic); } });
fc.passa.forEach(function (hc) { if (hc.d > 1e-4) { Xa++; Wa = Math.max(Wa, hc.d); } });
if (fc.host && fc.host.d <= 1e-4) { var gc = x(q(ua[fc.host.ip].a, s(ua[fc.host.ip].X, fc.host.t)), fc.pos); if (gc > 1e-4) { Xa++; Wa = Math.max(Wa, gc); } }
});
if (Xa) va.push({ tema: "Nós", decisao: Xa + " ponta(s) de peça levadas ao nó vizinho (maior afastamento " + o(Wa * 1000, 0) + " mm)", motivo: "as peças se tocam (afastamento menor que 1 cm + metade das seções): a ligação é tratada no eixo, sem a excentricidade do detalhe" });
Ga.sort(function (fc, gc) { return (fc.pos[1] - gc.pos[1]) || (fc.pos[0] - gc.pos[0]) || (fc.pos[2] - gc.pos[2]); });
var _a = [], $a = {};
Ga.forEach(function (fc, gc) {
fc.id = "N" + (gc + 1);
_a.push({ id: fc.id, x: fc.pos[0], y: fc.pos[1], z: fc.pos[2] });
$a[fc.id] = { id: fc.id, P: fc.pos, ends: fc.ends.map(function (hc) { return { ip: za[hc].ip, lado: za[hc].lado }; }), passa: fc.passa.map(function (hc) { return hc.ip; }) };
});
function ab(fc, gc) { var hc = 2 * fc + (gc === "fim" ? 1 : 0); for (var ic = 0; ic < Ga.length; ic++) if (Ga[ic].ends.indexOf(hc) >= 0) return Ga[ic]; return null; }
m(qa.pontos).forEach(function (fc) { if (fc._grupo) { fc.no = fc._grupo.id; delete fc._grupo; } });
var bb = ua.map(function () { return []; });
ua.forEach(function (fc, gc) {
var hc = ab(gc, "ini"), ic = ab(gc, "fim");
bb[gc].push({ s: 0, no: hc.id, ponta: "ini" }, { s: fc.L, no: ic.id, ponta: "fim" });
});
Ga.forEach(function (fc) { fc.passa.forEach(function (gc) { bb[gc.ip].push({ s: gc.t, no: fc.id }); }); });
var cb = [], db = [], eb = [], fb = {};
function gb(fc) { return $a[fc]; }
function hb(fc, gc) {
var hc = $a[fc], ic = { pilar: 0, pilarPassa: 0, viga: 0, vigaPassa: 0, terca: 0, diagonal: 0, ips: [] };
hc.ends.forEach(function (jc) { if (jc.ip === gc) return; var kc = ua[jc.ip].papel; ic[kc]++; ic.ips.push(jc.ip); });
hc.passa.forEach(function (jc) { if (jc === gc) return; var kc = ua[jc].papel; if (kc === "pilar") ic.pilarPassa++; else if (kc === "viga" || kc === "terca") ic.vigaPassa++; else ic[kc]++; ic.ips.push(jc); });
return ic;
}
function ib(fc, gc) {
var hc = ua[fc], ic = hb(gc, fc).ips.map(function (kc) { return ua[kc].id; }), jc = null;
Object.keys(pa.ligacoes || {}).forEach(function (kc) {
var lc = pa.ligacoes[kc]; if (!lc.tipo || lc.tipo === "base" || lc.provisoria) return;
if (lc.membros.indexOf(hc.id) < 0) return;
if (!lc.membros.some(function (mc) { return ic.indexOf(mc) >= 0; })) return;
if (!jc || lc.tipo === "rigida" || lc.tipo === "continua") jc = lc;
});
return jc;
}
function jb(fc) { return Math.abs(fc[0]) >= Math.abs(fc[2]) ? "X" : "Y"; }
var kb = Math.tan(15 * Math.PI / 180);
function lb(fc) { var gc = Math.abs(fc[0]), hc = Math.abs(fc[2]); if (Math.max(gc, hc) < 1e-6) return null; return Math.min(gc, hc) <= kb * Math.max(gc, hc) + 1e-12 ? jb(fc) : null; }
function mb(fc) { var gc = Math.abs(fc[0]), hc = Math.abs(fc[2]); return Math.atan2(Math.min(gc, hc), Math.max(gc, hc)) * 180 / Math.PI; }
function nb(fc, gc) { var hc = ua[fc]; return Math.round((gc === "X" ? hc.a[2] + hc.b[2] : hc.a[0] + hc.b[0]) / 2 * 20) / 20; }
function ob(fc) { var gc = {}; bb[fc].forEach(function (hc) { var ic = $a[hc.no]; if (!ic) return; ic.ends.forEach(function (jc) { if (jc.ip !== fc && ua[jc.ip].papel === "pilar") gc[jc.ip] = 1; }); ic.passa.forEach(function (jc) { if (jc !== fc && ua[jc].papel === "pilar") gc[jc] = 1; }); }); return gc; }
function pb(fc, gc) { var hc = {}; fc.forEach(function (ic) { var jc = nb(ic, gc), kc = hc[jc] || (hc[jc] = {}); Object.keys(ob(ic)).forEach(function (lc) { kc[lc] = 1; }); }); return Object.keys(hc).filter(function (ic) { return Object.keys(hc[ic]).length >= 2; }); }
function qb() {
var fc = []; ua.forEach(function (tc, uc) { if (tc.papel === "viga" && !/^Longarina/i.test(String(tc.papelBim || ""))) fc.push(uc); });
if (!fc.length) return { plano: null, motivo: "não há vigas no modelo" };
var gc = fc.filter(function (tc) { var uc = Math.abs(ua[tc].X[1]); return uc >= 0.01 && uc <= 0.5; }), hc = "";
if (gc.length) {
var ic = { X: [], Y: [] }, jc = { X: 0, Y: 0 }, kc = 0;
gc.forEach(function (tc) { var uc = lb(ua[tc].X); if (uc) ic[uc].push(tc); else kc++; });
fc.forEach(function (tc) { var uc = lb(ua[tc].X); if (uc) jc[uc]++; });
var lc = ["X", "Y"].filter(function (tc) { var uc = pb(ic[tc], tc).length; return uc >= 2 || (uc >= 1 && ic[tc].length > jc[tc] / 2); });
if (lc.length === 2) return { plano: null, motivo: "pórticos de vigas inclinadas nas DUAS direções (telhado de várias águas) — não dá para saber o plano do pórtico" };
if (lc.length === 1) { var mc = lc[0], nc = pb(ic[mc], mc).length; return { plano: mc, motivo: nc + " pórtico(s) de vigas de cobertura inclinadas na direção " + mc + " (" + ic[mc].length + " viga(s), de pilar a pilar): o caimento do telhado fica no plano do pórtico", criterio: "cobertura" }; }
hc = gc.length + " viga(s) inclinada(s) que não formam pórticos repetidos (marquise, rampa ou peça isolada)" + (kc ? ", " + kc + " oblíqua(s)" : "") + " — não decidem; ";
}
var oc = { X: 0, Y: 0 }, pc = { X: {}, Y: {} };
fc.forEach(function (tc) {
var uc = lb(ua[tc].X); if (!uc) return;
var vc = bb[tc].slice().sort(function (Ac, Bc) { return Ac.s - Bc.s; }), wc = [], xc = nb(tc, uc);
vc.forEach(function (Ac) { var Bc = hb(Ac.no, tc); if (Bc.pilar || Bc.pilarPassa) wc.push(Ac.s); });
for (var yc = 0; yc + 1 < wc.length; yc++) { var zc = wc[yc + 1] - wc[yc]; oc[uc] = Math.max(oc[uc], zc); pc[uc][xc] = Math.max(pc[uc][xc] || 0, zc); }
});
if (!oc.X && !oc.Y) return { plano: null, motivo: hc + "nenhuma viga entre dois pilares — não dá para saber o plano do pórtico" };
var qc = oc.X >= oc.Y ? "X" : "Y", rc = qc === "X" ? "Y" : "X", sc = Object.keys(pc[qc]).filter(function (tc) { return pc[qc][tc] >= 2 * oc[rc] - 1e-9; }).length;
if (oc[qc] >= 2 * oc[rc] && sc >= 2) return { plano: qc, motivo: hc + sc + " pórticos repetidos na direção " + qc + " com vão viga × pilar de " + o(oc[qc], 2) + " m" + (oc[rc] ? ", pelo menos o dobro do vão em " + rc + " (" + o(oc[rc], 2) + " m)" : ""), criterio: "vao" };
if (oc[qc] >= 2 * oc[rc]) return { plano: null, motivo: hc + "vão maior na direção " + qc + " (" + o(oc[qc], 2) + " m) mas só " + sc + " pórtico — sem pórticos repetidos não dá para saber o plano do pórtico" };
return { plano: null, motivo: hc + "vãos viga × pilar parecidos nas duas direções (X " + o(oc.X, 2) + " m, Y " + o(oc.Y, 2) + " m) — não dá para saber o plano do pórtico" };
}
function rb(fc) { return fc === "rigida" || fc === "rotulada" || fc === "auto" ? fc : null; }
var sb = rb(qa.vigaPilar), tb = { X: rb(qa.vigaPilarX) || sb, Y: rb(qa.vigaPilarY) || sb };
var ub = tb.X === "auto" || tb.Y === "auto" ? qb() : null;
function vb(fc) {
var gc = tb[fc];
if (!gc) return { tipo: "rotulada", origem: "padrao", txt: "rotulada (padrão)" };
if (gc !== "auto") return { tipo: gc, origem: "escolha", txt: (gc === "rigida" ? "rígida" : "rotulada") + " (escolha)" };
if (ub.plano) return ub.plano === fc ? { tipo: "rigida", origem: "auto", txt: "rígida (automático: plano do pórtico)" } : { tipo: "rotulada", origem: "auto", txt: "rotulada (automático: fora do plano do pórtico)" };
return { tipo: "rotulada", origem: "auto-sem-plano", txt: "rotulada (automático: plano do pórtico não identificado)" };
}
var wb = { X: vb("X"), Y: vb("Y"), auto: ub };
var xb = { vigaPilar: wb.X.tipo === wb.Y.tipo ? wb.X.tipo : "X " + wb.X.tipo + " / Y " + wb.Y.tipo, vigaPilarX: wb.X.tipo, vigaPilarY: wb.Y.tipo, vigaViga: qa.vigaViga === "rigida" ? "rigida" : "rotulada" };
var yb = { X: 0, Y: 0, obl: 0 }, zb = 0;
var Ab = wb.X.tipo === wb.Y.tipo ? wb.X.tipo : "rotulada";
var Bb = {};
var Cb = { rigida: 0, rotulada: 0, continua: 0, livre: 0, apoio: 0, desenhada: 0, emenda: 0, tipologia: 0 };
function Db(fc, gc, hc) {
var ic = ua[fc], jc = ic.id + ":" + gc, kc = hb(hc, fc), lc = (qa.ligacoes || {})[jc], mc = ib(fc, hc);
var nc = !kc.ips.length;
if (nc) return { tipo: "livre", motivo: "ponta livre" };
if (ic.papel === "diagonal") return { tipo: "rotulada", motivo: "diagonal: articulada nas pontas" };
if (lc === "rigida" || lc === "rotulada") return { tipo: lc, motivo: "escolha do engenheiro", escolha: true };
if (mc && ic.papel === "pilar" && mc.tipo === "rotulada" && !kc.vigaPassa) mc = null;
if (mc) { Cb.desenhada++; var oc = (ic.calc && ic.calc.tipologia && ic.calc[gc] === mc.tipo) ? String(ic.calc.tipologia) + " — " + (mc.tipo === "rigida" ? "rígida" : mc.tipo === "continua" ? "contínua" : "rotulada") : O[mc.tipo];
return { tipo: mc.tipo === "continua" ? "continua" : mc.tipo, motivo: "ligação desenhada: " + oc, lig: mc.id }; }
var pc = ic.calc && (ic.calc[gc] === "rigida" || ic.calc[gc] === "rotulada" || ic.calc[gc] === "continua") ? ic.calc[gc] : null;
if (pc) { Cb.tipologia++; return { tipo: pc, motivo: "ligação " + (pc === "rigida" ? "rígida" : pc === "continua" ? "contínua" : "rotulada") + " da tipologia" + (ic.calc.tipologia ? " (" + ic.calc.tipologia + ")" : "") + " — detalhar a ligação para valer o que o cálculo considerou", tipologia: true }; }
if (ic.papel === "terca") return { tipo: "rotulada", motivo: "terça: apoiada (clip) — padrão" };
if (ic.papel === "pilar") {
var qc = kc.ips.filter(function (xc) { return ua[xc].papel === "pilar" && Math.abs(t(ua[xc].X, ic.X)) > 0.995; }).length;
if (qc) return { tipo: "continua", motivo: "pilar continua no de cima/baixo" };
if (kc.vigaPassa) {
var rc = {}; $a[hc].passa.forEach(function (xc) { if (xc !== fc && (ua[xc].papel === "viga" || ua[xc].papel === "terca")) rc[lb(ua[xc].X) || "obl"] = 1; });
var sc = Object.keys(rc), tc = sc.map(function (xc) { return xc === "obl" ? Ab : wb[xc].tipo; });
if (sc.length === 1 || tc.every(function (xc) { return xc === tc[0]; })) { var uc = sc[0] || "X"; if (uc === "obl") return { tipo: Ab, motivo: "pilar sob/sobre viga contínua OBLÍQUA na planta (sem direção clara) — ligação " + Ab }; return { tipo: wb[uc].tipo, motivo: "pilar sob/sobre viga contínua na direção " + sc.join(" e ") + " — ligação " + wb[uc].txt }; }
return { tipo: "rotulada", motivo: "pilar sob/sobre vigas contínuas nas direções X (" + wb.X.txt + ") e Y (" + wb.Y.txt + "): o topo do pilar fica ROTULADO (uma ligação só não é rígida numa direção e rotulada na outra) — use Ponta a ponta para mudar" };
}
return { tipo: "continua", motivo: "o pilar recebe as vigas: a rótula, se houver, fica na ponta da viga" };
}
if (kc.pilar || kc.pilarPassa) {
var vc = lb(ic.X);
if (!vc) { yb.obl++; zb = Math.max(zb, mb(ic.X)); return { tipo: Ab, motivo: "viga × pilar sem ligação desenhada, viga OBLÍQUA na planta (" + o(mb(ic.X), 1) + "° do eixo mais perto, mais que 15°): sem direção clara — " + (wb.X.tipo === wb.Y.tipo ? "X e Y com a mesma escolha: " + Ab : "ROTULADA"), direcao: null, obliqua: true }; }
yb[vc]++; return { tipo: wb[vc].tipo, motivo: "viga × pilar sem ligação desenhada, viga na direção " + vc + " — " + wb[vc].txt, direcao: vc };
}
if (kc.vigaPassa) return { tipo: xb.vigaViga, motivo: "viga apoiada em viga sem ligação desenhada — " + (xb.vigaViga === "rigida" ? "rígida (escolha)" : "rotulada (padrão)") };
var wc = kc.ips.filter(function (xc) { return ua[xc].papel === "viga"; });
if (wc.length === 1 && kc.ips.length === 1 && Math.abs(t(ua[wc[0]].X, ic.X)) > 0.996) { Cb.emenda++; return { tipo: "continua", motivo: "emenda colinear sem nada no nó: tratada como CONTÍNUA (detalhar a emenda)" }; }
return { tipo: xb.vigaViga, motivo: "vigas que se encontram sem pilar — " + (xb.vigaViga === "rigida" ? "rígida (escolha)" : "rotulada (padrão)") };
}
var Eb = [], Fb = Infinity; ua.forEach(function (fc) { Fb = Math.min(Fb, fc.a[1], fc.b[1]); });
function Gb(fc, gc, hc) {
var ic = ua[fc], jc = ic.id + ":" + gc, kc = hb(hc, fc), lc = (qa.apoios || {})[jc];
if (lc === "fixo" || lc === "movel" || lc === "engaste") return { tipo: lc, motivo: "apoio marcado pelo engenheiro" };
if (/^Longarina/i.test(String(ic.papelBim || "")) && ic.papel !== "pilar") {
var mc = gc === "ini" ? ic.a : ic.b, nc = gc === "ini" ? ic.b : ic.a;
if (mc[1] < nc[1] - 0.05 && mc[1] <= Fb + 0.05 && !kc.ips.length && !$a[hc].passa.length) return { tipo: "fixo", motivo: "pé da escada apoiado no piso (apoio fixo)", escada: true };
return null;
}
if (ic.papel !== "pilar") return null;
var oc = gc === "ini" ? ic.b : ic.a, pc = gc === "ini" ? ic.a : ic.b;
if (pc[1] > oc[1]) return null;
if ($a[hc].passa.length) return null;
var qc = kc.ips.some(function (uc) { var vc = ua[uc], wc = x(vc.a, pc) < x(vc.b, pc) ? vc.b : vc.a; return wc[1] < pc[1] - 0.05; });
if (qc) return null;
if (pc[1] > Fb + 0.05 && kc.ips.some(function (uc) { return ua[uc].papel !== "diagonal"; })) return null;
var rc = ic.calc && (ic.calc.base === "engastada" || ic.calc.base === "rotulada") ? ic.calc.base : null;
var sc = (qa.bases || {})[ic.id] || rc || qa.basePadrao || "engastada";
var tc = Hb(ic.id);
if (tc) {
if (tc.tipo !== (sc === "engastada" ? "engastada" : "rotulada")) wa.push("Pilar " + ic.mid + " (" + ic.nome + "): a base escolhida na tela é " + sc + ", mas a placa DESENHADA é " + tc.tipo + " (" + tc.tipologia + ") — o cálculo usa a placa desenhada.");
return { tipo: tc.tipo, motivo: "placa de base desenhada: " + tc.tipo + " (" + tc.tipologia + ")", base: true, desenhada: true };
}
return { tipo: sc === "engastada" ? "engastada" : "rotulada", motivo: (qa.bases || {})[ic.id] ? "base escolhida no pilar" : (rc ? "base " + rc + " da tipologia" + (ic.calc.tipologia ? " (" + ic.calc.tipologia + ")" : "") : (qa.basePadrao ? "base escolhida para todos os pilares" : "base engastada (padrão)")), base: true };
}
function Hb(fc) {
var gc = null;
Object.keys(pa.ligacoes || {}).forEach(function (hc) {
var ic = pa.ligacoes[hc]; if (ic.tipo !== "base" || !ic.tipologia || ic.membros.indexOf(fc) < 0) return;
var jc = /engastada/.test(ic.tipologia) ? "engastada" : (/rotulada|quimico/.test(ic.tipologia) ? "rotulada" : null);
if (jc) gc = { tipo: jc, tipologia: ic.tipologia, lig: hc };
});
return gc;
}
function Ib(fc) { var gc = [Math.abs(fc[0]), Math.abs(fc[1]), Math.abs(fc[2])]; return gc[1] >= gc[0] && gc[1] >= gc[2] ? "ry" : (gc[0] >= gc[2] ? "rx" : "rz"); }
var Jb = {};
ua.forEach(function (fc, gc) {
["ini", "fim"].forEach(function (hc) {
var ic = ab(gc, hc).id, jc = Gb(gc, hc, ic);
if (!jc) return;
var kc = { no: ic, ux: true, uy: true, uz: true };
var lc = Ib(fc.X);
if (jc.tipo === "engastada" || jc.tipo === "engaste") { kc.rx = true; kc.ry = true; kc.rz = true; }
else if (jc.tipo === "rotulada" || jc.tipo === "fixo") kc[lc] = true;
else if (jc.tipo === "movel") { var mc = Math.abs(fc.X[0]) >= Math.abs(fc.X[2]) ? "ux" : "uz"; kc[mc] = false; kc[lc] = true; }
if (Jb[ic]) return;
Jb[ic] = { tipo: jc.tipo, peca: fc.id, mid: fc.mid, motivo: jc.motivo, base: !!jc.base };
eb.push(kc);
if (jc.base) { Eb.push({ no: ic, peca: fc.id, mid: fc.mid, tipo: jc.tipo, cota: (hc === "ini" ? fc.a : fc.b)[1] }); if ((hc === "ini" ? fc.a : fc.b)[1] > Fb + 0.05) wa.push("Pilar " + fc.mid + " (" + fc.nome + "): base na cota " + o((hc === "ini" ? fc.a : fc.b)[1], 2) + " m, acima do ponto mais baixo do modelo (" + o(Fb, 2) + " m) — confira se ele nasce mesmo ali."); }
});
});
var Kb = {}, Lb = [], Mb = [];
function Nb(fc, gc) {
if (!fc || fc.tipo !== "rigida" || !fc.lig) return null;
var hc = String(fc.lig), ic = hc + ":" + (gc && gc.id);
if (Kb[ic] === undefined) {
var jc = (pa.ligacoes || {})[hc], kc = b("AcoLigCalc2", "./acoligcalc2.js"), lc = null, mc = null;
var nc = gc && gc.sec && gc.sec.mm, oc = jc && jc.entrada && jc.entrada.viga;
var pc = jc ? ua.filter(function (sc) { return sc.papel === "pilar" && m(jc.membros).indexOf(sc.id) >= 0; })[0] : null, qc = pc && pc.sec && pc.sec.mm, rc = jc && jc.entrada && (jc.entrada.apoio || jc.entrada.pilar);
function difSec(sc, tc) { return !sc || !tc || !(l(sc.d, 0) > 0) || Math.abs(l(sc.d, 0) - l(tc.d, 0)) > 1 || Math.abs(l(sc.bf, 0) - l(tc.bf, 0)) > 1 || Math.abs(l(sc.tw, 0) - l(tc.tw, 0)) > 0.5 || Math.abs(l(sc.tf, 0) - l(tc.tf, 0)) > 0.5; }
function fyEnt(sc, tc) { return l(sc && sc.fy, tc); }
if (!jc || !jc.tipologia || !jc.entrada) mc = "ligação sem tipologia/entrada dimensionada";
else if (!nc || difSec(oc, nc)) mc = "ligação DESATUALIZADA: a viga do modelo" + (nc ? " (d = " + o(l(nc.d, 0), 0) + " mm)" : "") + " não é a da ligação" + (oc ? " (d = " + o(l(oc.d, 0), 0) + " mm)" : "") + " — redimensionar";
else if (!qc || difSec(rc, qc)) mc = "ligação DESATUALIZADA: o pilar do modelo" + (qc ? " (d = " + o(l(qc.d, 0), 0) + "; tw = " + o(l(qc.tw, 0), 2) + "; tf = " + o(l(qc.tf, 0), 2) + " mm)" : " não foi achado e") + " não é o da ligação — redimensionar";
else if (Math.abs(fyEnt(jc.entrada.acoViga, 345) - l(gc.aco && gc.aco.fy, 0)) > 1 || Math.abs(fyEnt(jc.entrada.acoApoio || jc.entrada.acoPilar, 345) - l(pc.aco && pc.aco.fy, 0)) > 1) mc = "ligação DESATUALIZADA: o aço da viga ou do pilar no modelo não é o da ligação — redimensionar";
else if (!kc) mc = "motor das ligações indisponível";
else { try { lc = kc.verificar(jc.tipologia, jc.entrada).rigidez; } catch (sc) { lc = null; mc = "erro no cálculo da ligação"; } }
if (!mc && !(lc && lc.calculada)) mc = "rigidez não calculada" + (lc && lc.motivos && lc.motivos[0] ? " (" + lc.motivos[0] + ")" : "");
else if (!mc && !lc.valida) mc = "rigidez não vale (" + (lc.motivos[0] || "") + ")";
else if (!mc && lc.classe === "rigida") mc = "classificada RÍGIDA (5.2.2.5): fica rígida";
else if (!mc && lc.tipo === "4ES") mc = "4ES: a rigidez calculada sem a nervura é menor que a real — fica rígida na análise até haver o cálculo próprio";
else if (!mc && !(isFinite(lc.Sj_eta) && lc.Sj_eta > 0)) mc = "Sj sem valor finito";
Kb[ic] = mc ? null : { Sj: lc.Sj_eta, Sjini: lc.Sjini, eta: lc.eta, classe: lc.classe };
if (mc) Mb.push((jc && jc.tipologia ? jc.tipologia : "ligação " + hc) + ": " + mc); else Lb.push((jc.tipologia) + ": Sj,ini/η = " + o(lc.Sjini, 0) + "/" + lc.eta + " = " + o(lc.Sj_eta, 0) + " kN·m/rad (" + lc.classe + ")");
}
return Kb[ic];
}
var Ob = {};
var Pb = {};
function Qb(fc, gc, hc) {
var ic = JSON.stringify(Cb), jc = JSON.stringify(yb), kc = zb, lc;
try { lc = Db(fc, gc, hc).tipo; } finally {
var mc = JSON.parse(ic), nc = JSON.parse(jc); Object.keys(mc).forEach(function (oc) { Cb[oc] = mc[oc]; }); Object.keys(nc).forEach(function (oc) { yb[oc] = nc[oc]; }); zb = kc; }
return lc;
}
function Rb(fc) {
if (Pb[fc] !== undefined) return Pb[fc];
var gc = ua[fc], hc = null;
if (W.pendular && gc.papel === "pilar" && m(bb[fc]).length === 2) {
var ic = bb[fc].filter(function (qc) { return qc.ponta === "ini"; })[0], jc = bb[fc].filter(function (qc) { return qc.ponta === "fim"; })[0];
var kc = null, lc = null;
[[ic, jc], [jc, ic]].forEach(function (qc) { if (!kc && qc[0] && qc[1] && Jb[qc[0].no] && Jb[qc[0].no].peca === gc.id && Jb[qc[0].no].base) { kc = qc[0]; lc = qc[1]; } });
if (kc && !/engast/.test(String(Jb[kc.no].tipo)) && !Jb[lc.no]) {
var mc = $a[lc.no], nc = mc ? mc.ends.filter(function (qc) { return qc.ip !== fc; }) : [];
if (mc && !mc.passa.length) {
var oc = Qb(fc, lc.ponta, lc.no);
var pc = nc.length > 0 && nc.every(function (qc) { return Qb(qc.ip, qc.lado, lc.no) === "rotulada"; });
if (oc === "rotulada" || pc) hc = kc.no;
}
}
}
Pb[fc] = hc; return hc;
}
function Sb(fc, gc, hc) {
var ic = fc + "|" + gc + "|" + hc; if (Ob[ic] != null) return Ob[ic];
var jc = {}, kc = {}, lc = [fc], mc = false; jc[fc] = 1; jc[hc] = 1; kc[gc] = 1;
while (lc.length && !mc) {
var nc = lc.shift(), oc = Rb(nc);
m(bb[nc]).forEach(function (pc) {
if (oc != null && pc.no === oc) return;
if (mc || kc[pc.no]) return; kc[pc.no] = 1;
if (Jb[pc.no]) { mc = true; return; }
var qc = $a[pc.no]; if (!qc) return;
qc.ends.map(function (rc) { return rc.ip; }).concat(qc.passa).forEach(function (rc) { if (!jc[rc]) { jc[rc] = 1; lc.push(rc); } });
});
}
Ob[ic] = mc; return mc;
}
var Tb = {}, Ub = [], Vb = {};
ua.forEach(function (fc, gc) {
var hc = bb[gc].slice().sort(function (Gc, Hc) { return Gc.s - Hc.s; });
var ic = []; hc.forEach(function (Gc) { if (ic.length && (ic[ic.length - 1].no === Gc.no || Math.abs(ic[ic.length - 1].s - Gc.s) < 1e-4)) { if (Gc.ponta) ic[ic.length - 1].ponta = Gc.ponta; return; } ic.push(Gc); });
var jc = Db(gc, "ini", ic[0].no), kc = Db(gc, "fim", ic[ic.length - 1].no);
if (Jb[ic[0].no] && Jb[ic[0].no].peca === fc.id) jc = { tipo: "apoio", motivo: Jb[ic[0].no].motivo };
if (Jb[ic[ic.length - 1].no] && Jb[ic[ic.length - 1].no].peca === fc.id) kc = { tipo: "apoio", motivo: Jb[ic[ic.length - 1].no].motivo };
Bb[fc.id + ":ini"] = jc; Bb[fc.id + ":fim"] = kc;
[jc, kc].forEach(function (Gc) { if (Cb[Gc.tipo] != null) Cb[Gc.tipo]++; });
var lc = [], mc = [];
for (var nc = 0; nc + 1 < ic.length; nc++) {
var oc = fc.mid + "_" + (nc + 1), pc = ic[nc + 1].s - ic[nc].s;
var qc = {};
if (nc === 0 && jc.tipo === "rotulada") qc.i = { ry: true, rz: true };
if (nc === 0 && jc.tipo === "rotulada" && fc.calc && fc.calc.escora) qc.i.rx = true;
if (nc + 2 === ic.length && kc.tipo === "rotulada") qc.j = { ry: true, rz: true };
var rc = { id: oc, i: ic[nc].no, j: ic[nc + 1].no, secao: { A: fc.sec.A, Iy: fc.sec.Iy, Iz: fc.sec.Iz, J: fc.sec.J }, E: sa, G: ta, vy: fc.ey.slice(), nElem: fc.tracao ? 1 : (pc > 3 ? 4 : 2), peca: fc.id, membro: fc.mid };
if (qc.i || qc.j) rc.libera = qc;
if (qa.rigidezLigacoes && fc.papel === "viga") {
var sc = nc === 0 ? Nb(jc, fc) : null, tc = nc + 2 === ic.length ? Nb(kc, fc) : null;
if (sc || tc) { rc.mola = {}; if (sc) rc.mola.i = { rz: sc.Sj }; if (tc) rc.mola.j = { rz: tc.Sj }; }
}
if (fc.tracao) { rc.tracao = true; rc.papel = "contravento"; }
cb.push(rc); lc.push(oc);
if (!mc.length) mc.push(ic[nc].no); mc.push(ic[nc + 1].no);
}
var uc = [], vc = [], wc = [];
var xc = fc.papel === "pilar";
ic.forEach(function (Gc, Hc) {
var Ic = $a[Gc.no], Jc = false, Kc = false;
if (Jb[Gc.no]) { Jc = true; Kc = true; }
var Lc = Ic.ends.map(function (Nc) { return Nc.ip; }).concat(Ic.passa).filter(function (Nc) { return Nc !== gc; });
var Mc = Lc.filter(function (Nc) { return Sb(Nc, Gc.no, gc); });
Mc.forEach(function (Nc) { var Oc = ua[Nc].X; if (Math.abs(t(Oc, fc.ey)) > 0.5) Jc = true; if (Math.abs(t(Oc, fc.ez)) > 0.5) Kc = true; });
if ((Hc === 0 || Hc === ic.length - 1) && !xc && Mc.length) { Jc = true; Kc = true; }
if (Jc) uc.push(Gc.s); if (Kc) vc.push(Gc.s);
if (xc && (Hc === 0 || Hc === ic.length - 1) && Lc.length && !Jb[Gc.no] && (!Jc || !Kc)) Ub.push(fc.mid + " (" + fc.nome + ", " + (Hc === 0 ? "pé" : "topo") + (Mc.length < Lc.length ? ": " + (Lc.length - Mc.length) + " peça(s) que chega(m) sem apoio além do nó — balanço" : "") + (!Jc && !Kc ? "; nenhum eixo travado" : "; um eixo sem peça ancorada na direção dele") + ")");
if (Kc && Hc > 0 && Hc < ic.length - 1) wc.push(p(Gc.s));
});
function yc(Gc) {
var Hc = Gc.slice().sort(function (Kc, Lc) { return Kc - Lc; }), Ic = 0;
if (!Hc.length) return 2 * fc.L;
for (var Jc = 1; Jc < Hc.length; Jc++) Ic = Math.max(Ic, Hc[Jc] - Hc[Jc - 1]);
if (Hc[0] > 1e-6) Ic = Math.max(Ic, 2 * Hc[0]);
if (Hc[Hc.length - 1] < fc.L - 1e-6) Ic = Math.max(Ic, 2 * (fc.L - Hc[Hc.length - 1]));
return Ic;
}
var zc = jc.tipo === "livre" || kc.tipo === "livre";
var Ac = { Lx: yc(uc), Ly: yc(vc) }; Ac.Lz = Ac.Ly;
if (fc.calc && fc.calc.umaAba) Ac.umaAba = true;
var Bc = t(fc.ey, z) >= 0 ? "mais" : "menos", Cc = { mais: [], menos: [] };
if (fc.papel === "pilar") { Cc.mais = wc.slice(); Cc.menos = wc.slice(); }
else Cc[Bc] = wc.slice();
var Dc = fc.tracao ? "tirante" : (fc.papel === "diagonal" ? "contravento" : (fc.papel === "pilar" ? "pilar" : "viga"));
var Ec = fc.papel + "|" + fc.cat;
var Fc = { id: fc.mid, peca: fc.id, nome: fc.nome, papel: Dc, papelLivre: fc.papel, grupo: Ec, segs: lc, nos: mc, L: fc.L, secao: fc.sec, aco: fc.aco, ey: fc.ey ? fc.ey.slice() : null,
flambagem: Ac, travamentos: Cc, calc: fc.calc || null,
balanco: zc, pontas: { ini: jc, fim: kc }, apoiosVao: ic.filter(function (Gc, Hc) { if (Hc === 0 || Hc === ic.length - 1) return Bb[fc.id + ":" + (Hc === 0 ? "ini" : "fim")].tipo !== "livre"; var Ic = hb(Gc.no, gc); return !!Jb[Gc.no] || Ic.pilar > 0 || Ic.pilarPassa > 0; }).map(function (Gc) { return Gc.s; }),
ey: fc.ey, X: fc.X, a: fc.a, b: fc.b, frio: fc.sec.forma === "frio" };
if (zc) Fc.cb = 1;
db.push(Fc); Vb[gc] = { m: Fc, ty: uc, tz: vc };
(Tb[Ec] = Tb[Ec] || { chave: Ec, papel: fc.papel, perfil: fc.cat, membros: [], pecas: [] }).membros.push(Fc.id);
Tb[Ec].pecas.push(fc.id);
});
(function () {
var fc = {}, gc = {};
Object.keys(Vb).forEach(function (ic) {
var jc = +ic; if (ua[jc].papel !== "pilar") return;
var kc = null, lc = null; bb[jc].forEach(function (mc) { if (mc.ponta === "ini") kc = mc.no; if (mc.ponta === "fim") lc = mc.no; });
fc[jc] = [kc, lc]; [kc, lc].forEach(function (mc) { if (mc != null) (gc[mc] = gc[mc] || []).push(jc); });
});
var hc = {};
Object.keys(fc).forEach(function (ic) {
var jc = +ic; if (hc[jc]) return;
var kc = [], lc = [jc]; hc[jc] = 1;
while (lc.length) {
var mc = lc.shift(); kc.push(mc);
fc[mc].forEach(function (tc) { m(gc[tc]).forEach(function (uc) { if (!hc[uc] && Math.abs(t(ua[mc].X, ua[uc].X)) > 0.995) { hc[uc] = 1; lc.push(uc); } }); });
}
if (kc.length < 2) return;
var nc = ua[kc[0]].X[1] >= 0 ? ua[kc[0]].X : s(ua[kc[0]].X, -1), oc = null;
kc.forEach(function (tc) { [ua[tc].a, ua[tc].b].forEach(function (uc) { var vc = t(uc, nc); if (oc == null || vc < oc) oc = vc; }); });
var pc = {}, qc = 0;
kc.forEach(function (tc) { var uc = ua[tc], vc = t(uc.a, nc) - oc, wc = t(uc.b, nc) - oc; pc[tc] = { o: Math.min(vc, wc), dir: wc >= vc ? 1 : -1, L: uc.L }; qc = Math.max(qc, Math.max(vc, wc)); });
function rc(tc, uc) { var vc = pc[tc]; return vc.dir > 0 ? vc.o + uc : vc.o + (vc.L - uc); }
function sc(tc) {
var uc = tc.slice().sort(function (yc, zc) { return yc - zc; }), vc = [];
var wc = []; uc.forEach(function (yc) { if (!wc.length || Math.abs(yc - wc[wc.length - 1]) > 1e-4) wc.push(yc); }); uc = wc;
if (!uc.length) return [[0, qc, 2]];
if (uc[0] > 1e-6) vc.push([0, uc[0], 2]);
for (var xc = 1; xc < uc.length; xc++) vc.push([uc[xc - 1], uc[xc], 1]);
if (uc[uc.length - 1] < qc - 1e-6) vc.push([uc[uc.length - 1], qc, 2]);
return vc;
}
["ty", "tz"].forEach(function (tc, uc) {
var vc = []; kc.forEach(function (xc) { Vb[xc][tc].forEach(function (yc) { vc.push(rc(xc, yc)); }); });
var wc = sc(vc);
kc.forEach(function (xc) {
var yc = pc[xc], zc = yc.o, Ac = yc.o + yc.L, Bc = 0;
wc.forEach(function (Ec) { if (Math.min(Ec[1], Ac) - Math.max(Ec[0], zc) > 1e-6) Bc = Math.max(Bc, Ec[2] * (Ec[1] - Ec[0])); });
var Cc = Vb[xc].m.flambagem, Dc = uc === 0 ? "Lx" : "Ly";
if (Bc > 0 && Math.abs(Bc - Cc[Dc]) > 1e-9) { Cc[Dc] = p(Bc); if (Dc === "Ly") Cc.Lz = Cc.Ly; Vb[xc].m.emenda = true; }
});
});
});
})();
var Wb = [];
if (Cb.rotulada) Wb.push(Cb.rotulada + " ponta(s) rotulada(s)");
if (Cb.rigida) Wb.push(Cb.rigida + " rígida(s)");
if (Cb.continua) Wb.push(Cb.continua + " contínua(s)");
if (Cb.livre) Wb.push(Cb.livre + " livre(s) (balanço)");
if (Cb.apoio) Wb.push(Cb.apoio + " em apoio");
va.push({ tema: "Ligações", decisao: Wb.join(", ") + (Cb.desenhada ? " — " + Cb.desenhada + " pela ligação desenhada no modelo" : "") + (Cb.tipologia ? (Cb.desenhada ? "; " : " — ") + Cb.tipologia + " pela tipologia do pórtico paramétrico" : ""), motivo: "a ligação desenhada manda; sem ela: viga × pilar na direção X " + wb.X.txt + ", na direção Y " + wb.Y.txt + "; viga × viga " + xb.vigaViga + " (padrão rotulada — troque na tela), diagonal articulada, terça apoiada" });
var Xb = qa.padraoNovo ? " — PADRÃO DESDE A 1.2.149: base engastada e viga × pilar automática — confira" : "";
if (yb.X || yb.Y || yb.obl) va.push({ tema: "Ligações viga × pilar por direção", decisao: "sem ligação desenhada: vigas na direção X " + wb.X.txt + " (" + yb.X + " ponta(s)); vigas na direção Y " + wb.Y.txt + " (" + yb.Y + " ponta(s))" + (yb.obl ? "; vigas OBLÍQUAS na planta (mais de 15° do eixo, até " + o(zb, 1) + "°): " + Ab + " (" + yb.obl + " ponta(s)) — sem direção clara" : "") + Xb,
motivo: (ub ? (ub.plano ? "plano do pórtico identificado na direção " + ub.plano + ": " + ub.motivo + " — no galpão a ligação é rígida no plano do pórtico e rotulada na longitudinal (o X do contraventamento segura)" : "automático: " + ub.motivo + "; as duas direções ficam rotuladas (escolha na tela se o pórtico for rígido)") : "escolha da tela por direção (X e Y da planta)") + "; a viga até 15° do eixo segue o eixo, a mais oblíqua não tem direção clara (rotulada, salvo X e Y iguais); \"Ponta a ponta\" e a ligação desenhada mandam sobre a direção" });
var Yb = Object.keys(pa.ligacoes || {}).filter(function (fc) { return pa.ligacoes[fc].provisoria; }).length;
if (Yb) va.push({ tema: "Ligações a confirmar", decisao: Yb + " ligação(ões) lançada(s) com a viga, pré-dimensionada(s) só pelo peso próprio (A CONFIRMAR NO CÁLCULO): no nó delas vale a escolha da tela (viga × pilar " + xb.vigaPilar + ", viga × viga " + xb.vigaViga + ")", motivo: "a ligação de partida não é decisão de projeto — depois do cálculo ela é confirmada ou trocada com os esforços da análise (coerente com o nó)" });
if (Cb.emenda) wa.push(Cb.emenda / 2 + " emenda(s) colinear(es) de viga sem ligação desenhada foram tratadas como CONTÍNUAS: detalhe a emenda (cobrejunta) para valer o que o cálculo considerou.");
if (Eb.length) {
var Zb = Eb.filter(function (fc) { return fc.tipo === "engastada"; }).length;
va.push({ tema: "Apoios", decisao: Eb.length + " base(s) de pilar: " + (Eb.length - Zb) + " rotulada(s), " + Zb + " engastada(s)" + Xb, motivo: "a ponta de baixo do pilar que não encosta em nenhuma peça é a base; a condição é a escolhida na tela (padrão engastada — em galpão a maioria das bases é engastada: a fundação recebe momento e a placa pede o fck da fundação; rotulada por escolha)" });
}
var _b = ua.filter(function (fc) { return fc.papel === "diagonal"; }).length;
if (_b) va.push({ tema: "Diagonais", decisao: _b + " diagonal(is) articulada(s) nas pontas" + (ua.some(function (fc) { return fc.tracao; }) ? "; as de barra redonda só trabalham à TRAÇÃO (saem do modelo quando comprimidas)" : ""), motivo: "barra de contraventamento ligada por gusset/olhal; barra redonda não resiste à compressão" });
if (Ub.length) va.push({ tema: "Travamento dos pilares", decisao: Ub.length + " ponta(s) de pilar com peça chegando mas SEM travamento em algum eixo — nesse eixo o pilar é tratado em balanço (2 × o trecho): " + Ub.slice(0, 12).join("; ") + (Ub.length > 12 ? "…" : ""), motivo: "uma peça só trava o pilar se estiver apoiada além do nó (cadeia até um apoio: outro pilar com base, contraventamento) e só na direção dela — viga em balanço não trava; o pilar PENDULAR (base rotulada e topo rotulado) não leva a cadeia à base dele: só trava pelo que mais chega no topo dele (#49, 16/10/2026); sem certeza, não travado (a favor da segurança; 1.2.148)" });
va.push({ tema: "Flambagem", decisao: "K = 1 entre os pontos travados de cada eixo (peça ANCORADA que chega na direção do eixo, ou apoio); ponta livre ou sem peça ancorada naquela direção = 2 × o trecho; FLT: a viga que chega trava a mesa de cima (pilar: as duas)", motivo: "análise de 2ª ordem com imperfeições (NBR 8800, 4.9.7): o comprimento de flambagem é o destravado; o engenheiro não configura" });
var $b = { nos: _a, barras: cb, apoios: eb, casos: [] };
var ac = { livre: true };
var bc = {}; cb.forEach(function (fc) { var gc = _a.filter(function (jc) { return jc.id === fc.i; })[0], hc = _a.filter(function (jc) { return jc.id === fc.j; })[0]; if (gc && hc && Math.abs(gc.z - hc.z) < 1e-3) { var ic = Math.round(gc.z * 1000) / 1000; bc[ic] = (bc[ic] || 0) + 1; } });
ac.zs = Object.keys(bc).filter(function (fc) { return bc[fc] >= 2; }).map(Number).sort(function (fc, gc) { return fc - gc; });
var cc = [Infinity, Infinity, Infinity], dc = [-Infinity, -Infinity, -Infinity];
_a.forEach(function (fc) { [fc.x, fc.y, fc.z].forEach(function (gc, hc) { cc[hc] = Math.min(cc[hc], gc); dc[hc] = Math.max(dc[hc], gc); }); });
ac.mn = cc; ac.mx = dc; ac.vao = dc[0] - cc[0]; ac.Lt = dc[2] - cc[2]; ac.H = dc[1] - Math.min(0, cc[1]); ac.aguas = null;
if (qa.rigidezLigacoes) va.push({ tema: "Rigidez das ligações", decisao: Lb.length ? Lb.length + " ligação(ões) de momento como mola rotacional na ponta da viga: " + Lb.join("; ") : "nenhuma ponta de viga virou mola",
motivo: "EN 1993-1-8:2005, 5.1.2(4): Sj = Sj,ini/η (Tabela 5.2, η = 2) em torno do eixo forte; o eixo fraco e a torção ficam como estavam (rigidez não calculada)" + (Mb.length ? ". Ficaram RÍGIDAS: " + Mb.join("; ") : "") });
var ec = { ok: true, livre: true, modelo: $b, membros: db, grupos: Tb, secoes: {}, layout: ac, decisoes: va, avisos: wa, problemas: xa,
pecas: ua, noInfo: $a, apoiosNo: Jb, bases: Eb, condPontas: Bb, par: qa, linhasTerca: [], lido: pa, ligDirecao: wb };
ua.forEach(function (fc) { ec.secoes[fc.mid] = fc.sec; });
return ec;
}
function $(pa) {
var qa = h(), ra = [], sa = pa.modelo;
var ta = {}; sa.nos.forEach(function (La) { ta[La.id] = []; });
sa.barras.forEach(function (La) { ta[La.i].push(La.j); ta[La.j].push(La.i); });
var ua = [];
pa.membros.forEach(function (La) {
var Ma = La.pontas.ini.tipo, Na = La.pontas.fim.tipo, Oa = La.nos.length > 2;
var Pa = La.nos.some(function (Qa) { var Ra = pa.noInfo[Qa]; return Ra.ends.length + Ra.passa.length > 1; });
if (!Pa && Ma !== "apoio" && Na !== "apoio") ua.push(La);
else if (La.papelLivre === "diagonal" && (Ma === "livre" || Na === "livre") && !Oa) ua.push(La);
});
if (ua.length) ra.push({ tipo: "barra-solta", texto: ua.length + " peça(s) solta(s) — não encostam em nenhuma outra peça nem num apoio" + (ua.some(function (La) { return La.papelLivre === "diagonal"; }) ? " (diagonal com uma ponta no ar)" : "") + ": " + ua.map(function (La) { return La.id + " (" + La.nome + ")"; }).join("; ") + ".",
pecas: ua.map(function (La) { return La.peca; }), solucoes: [{ id: "ligar", texto: "Encoste a ponta da peça na outra (o encaixe 3D pega a ponta ou o meio da barra)" }, { id: "excluir", texto: "Calcule só as peças selecionadas, sem a solta" }] });
var va = {}, wa = [];
sa.nos.forEach(function (La) {
if (va[La.id]) return;
var Ma = [La.id], Na = []; va[La.id] = true;
while (Ma.length) { var Oa = Ma.shift(); Na.push(Oa); ta[Oa].forEach(function (Pa) { if (!va[Pa]) { va[Pa] = true; Ma.push(Pa); } }); }
wa.push(Na);
});
var xa = {}; sa.apoios.forEach(function (La) { xa[La.no] = true; });
wa.forEach(function (La) {
if (La.some(function (Na) { return xa[Na]; })) return;
var Ma = pa.membros.filter(function (Na) { return Na.nos.some(function (Oa) { return La.indexOf(Oa) >= 0; }); });
if (Ma.every(function (Na) { return ua.indexOf(Na) >= 0; })) return;
ra.push({ tipo: "sem-apoio", texto: "Conjunto de " + Ma.length + " peça(s) sem nenhum apoio (" + Ma.slice(0, 6).map(function (Na) { return Na.id; }).join(", ") + (Ma.length > 6 ? "…" : "") + "): ele flutua no modelo.", pecas: Ma.map(function (Na) { return Na.peca; }),
solucoes: [{ id: "base", texto: "Desça um pilar até a base, ou marque um apoio na ponta que se apoia numa parede/estrutura existente" }] });
});
if (ra.length || !qa) return { ok: !ra.length, problemas: ra };
var ya = {};
(function () {
var La = m(pa.pecas).filter(function (Ma) { return Ma && Ma.tracao; });
La.forEach(function (Ma) {
var Na = La.some(function (Qa) { if (Qa === Ma) return false; var Ra = R(Ma, Qa); return !!Ra && Ra.d < 0.05 + 0.5 * Math.max(Ma.h || 0, Qa.h || 0) && Ra.s > 0.05 * Ma.L && Ra.s < 0.95 * Ma.L && Ra.t > 0.05 * Qa.L && Ra.t < 0.95 * Qa.L; });
var Oa = pa.membros.filter(function (Qa) { return Qa.peca === Ma.id; })[0], Pa = !!Oa && m(Oa.nos).some(function (Qa) { var Ra = pa.noInfo[Qa]; return !!Ra && Ra.ends.map(function (Sa) { return Sa.ip; }).concat(m(Ra.passa)).some(function (Sa) { return pa.pecas[Sa] && pa.pecas[Sa].papel === "terca"; }); });
if (!Na && Pa) ya[Ma.id] = 1;
});
})();
var za = Y.semPar ? sa.barras.filter(function (La) { return !(La.tracao && ya[La.peca]); }) : sa.barras;
var Aa = { nos: sa.nos, apoios: sa.apoios, barras: za.map(function (La) { var Ma = {}; Object.keys(La).forEach(function (Na) { Ma[Na] = La[Na]; }); delete Ma.tracao; if (La.tracao) Ma.libera = { i: { ry: true, rz: true }, j: { ry: true, rz: true } }; return Ma; }),
casos: [{ id: "T", cargas: sa.nos.map(function (La) { return { tipo: "no", no: La.id, F: [1, 1, 1, 0, 0, 0] }; }) }] };
var Ba = qa.analisar(Aa, { combinacoes: [{ id: "T", fatores: { T: 1 } }], estacoes: 2, sanidade: false });
var Ca = v(r(pa.layout.mx, pa.layout.mn)) || 1, Da = null, Ea = 0;
if (Ba.ok && Ba.combinacoes.T && Ba.combinacoes.T.ok) {
Object.keys(Ba.combinacoes.T.desloc).forEach(function (La) { var Ma = Ba.combinacoes.T.desloc[La], Na = Math.sqrt(Ma[0] * Ma[0] + Ma[1] * Ma[1] + Ma[2] * Ma[2]); if (Na > Ea) { Ea = Na; Da = La; } });
}
var Fa = !Ba.ok || Ea > Y.fator * Ca;
if (Fa) {
var Ga = Da || (/nó ([^,]+),/.exec(String(Ba.motivo || "")) || [])[1] || null, Ha = Ga ? String(Ga).split("#")[0] : null;
var Ia = Ha ? pa.membros.filter(function (La) { return La.nos.indexOf(Ha) >= 0 || La.segs.some(function (Ma) { return String(Ga).indexOf(Ma + "#") === 0; }); }) : [];
var Ja = pa.membros.some(function (La) { return La.pontas.ini.tipo === "rigida" || La.pontas.fim.tipo === "rigida"; });
var Ka = [];
if (pa.bases.some(function (La) { return La.tipo !== "engastada"; })) Ka.push({ id: "engastar-bases", texto: "Engastar as bases dos pilares (a fundação passa a receber momento)" });
if (!Ja) Ka.push({ id: "ligacoes-rigidas", texto: "Ligações viga × pilar RÍGIDAS (chapa de topo — pórtico)" });
Ka.push({ id: "contraventar", texto: "Desenhar contraventamento (diagonais em X) nos planos que se movem" });
ra.push({ tipo: "mecanismo", texto: "A estrutura é um MECANISMO: ela se move sem resistir (faltam travamentos, apoios ou ligações rígidas)" + (Ha ? " — o movimento aparece no nó " + Ha + (Ia.length ? " (" + Ia.slice(0, 4).map(function (La) { return La.id + " " + La.nome; }).join("; ") + ")" : "") : "") + ". O cálculo não segue.",
no: Ha, pecas: Ia.map(function (La) { return La.peca; }), solucoes: Ka });
}
return { ok: !ra.length, problemas: ra, deslocTeste: Ea };
}
function aa(pa) { var qa = 0; for (var ra = 0; ra < pa.length; ra++) { var sa = pa[ra], ta = pa[(ra + 1) % pa.length]; qa += sa[0] * ta[1] - ta[0] * sa[1]; } return Math.abs(qa) / 2; }
function ba(pa, qa, ra) {
var sa = Infinity;
for (var ta = 0; ta < pa.length; ta++) {
var ua = pa[ta], va = pa[(ta + 1) % pa.length], wa = va[0] - ua[0], xa = va[1] - ua[1], ya = wa * wa + xa * xa;
var za = ya > 0 ? Math.max(0, Math.min(1, ((qa - ua[0]) * wa + (ra - ua[1]) * xa) / ya)) : 0;
sa = Math.min(sa, Math.sqrt(Math.pow(qa - ua[0] - za * wa, 2) + Math.pow(ra - ua[1] - za * xa, 2)));
}
return sa;
}
function ca(pa, qa, ra) { var sa = false; for (var ta = 0, ua = pa.length - 1; ta < pa.length; ua = ta++) { var va = pa[ta], wa = pa[ua]; if (((va[1] > ra) !== (wa[1] > ra)) && (qa < (wa[0] - va[0]) * (ra - va[1]) / (wa[1] - va[1]) + va[0])) sa = !sa; } return sa; }
function da(pa, qa, ra, sa, ta) {
var ua = [];
for (var va = 0; va < pa.length; va++) {
var wa = pa[va], xa = pa[(va + 1) % pa.length];
var ya = (wa[0] - qa[0]) * ra[0] + (wa[1] - qa[1]) * ra[1], za = (wa[0] - qa[0]) * sa[0] + (wa[1] - qa[1]) * sa[1];
var Aa = (xa[0] - qa[0]) * ra[0] + (xa[1] - qa[1]) * ra[1], Ba = (xa[0] - qa[0]) * sa[0] + (xa[1] - qa[1]) * sa[1];
if ((ya - ta) * (Aa - ta) < 0 || (Math.abs(ya - ta) < 1e-12 && Math.abs(Aa - ta) > 1e-12)) { var Ca = (ta - ya) / (Aa - ya); if (Ca >= 0 && Ca <= 1) ua.push(za + Ca * (Ba - za)); }
}
ua.sort(function (Fa, Ga) { return Fa - Ga; });
var Da = []; for (var Ea = 0; Ea + 1 < ua.length; Ea += 2) Da.push([ua[Ea], ua[Ea + 1]]);
return Da;
}
function ea(pa) {
var qa = pa.map(function (xa) { return [Math.round(xa[0] * 1e6) / 1e6, Math.round(xa[1] * 1e6) / 1e6]; }).sort(function (xa, ya) { return xa[0] - ya[0] || xa[1] - ya[1]; });
var ra = []; qa.forEach(function (xa) { if (!ra.length || ra[ra.length - 1][0] !== xa[0] || ra[ra.length - 1][1] !== xa[1]) ra.push(xa); }); qa = ra;
if (qa.length < 3) return qa;
function sa(xa, ya, za) { return (ya[0] - xa[0]) * (za[1] - xa[1]) - (ya[1] - xa[1]) * (za[0] - xa[0]); }
var ta = [], ua = [];
qa.forEach(function (xa) { while (ta.length >= 2 && sa(ta[ta.length - 2], ta[ta.length - 1], xa) <= 1e-12) ta.pop(); ta.push(xa); });
for (var va = qa.length - 1; va >= 0; va--) { var wa = qa[va]; while (ua.length >= 2 && sa(ua[ua.length - 2], ua[ua.length - 1], wa) <= 1e-12) ua.pop(); ua.push(wa); }
ua.pop(); ta.pop();
return ta.concat(ua);
}
function fa(pa) { return (pa.papelLivre === "viga" || pa.papelLivre === "terca") && Math.abs(pa.X[1]) < 0.2; }
function ga(pa, qa) {
qa = l(qa, 0.6);
var ra = [];
pa.membros.filter(fa).forEach(function (sa) {
var ta = (sa.a[1] + sa.b[1]) / 2, ua = ra.filter(function (va) { return Math.abs(va.cota - ta) <= qa; })[0];
if (!ua) { ua = { cota: ta, ms: [] }; ra.push(ua); }
ua.ms.push(sa); ua.cota = Math.max(ua.cota, ta);
});
return ra.sort(function (sa, ta) { return sa.cota - ta.cota; }).map(function (sa, ta) {
var ua = []; sa.ms.forEach(function (va) { ua.push([va.a[0], va.a[2]], [va.b[0], va.b[2]]); });
return { id: "nivel" + (ta + 1), nome: "Nível " + o(sa.cota, 2) + " m", cota: p(sa.cota), poligono: ea(ua), vigas: sa.ms.map(function (va) { return va.peca; }) };
}).filter(function (sa) { return sa.poligono.length >= 3 && aa(sa.poligono) > 0.01; });
}
function ha(pa, qa, ra) {
var sa = pa.membros.filter(function (wa) { return qa.indexOf(wa.peca) >= 0 && fa(wa); });
if (!sa.length) return null;
var ta = []; sa.forEach(function (wa) { ta.push([wa.a[0], wa.a[2]], [wa.b[0], wa.b[2]]); });
var ua = Math.max.apply(null, sa.map(function (wa) { return (wa.a[1] + wa.b[1]) / 2; }));
var va = ea(ta); if (va.length < 3 || aa(va) < 0.01) return null;
return { id: "sel" + Date.now().toString(36), nome: ra || "Área das vigas escolhidas", cota: p(ua), poligono: va, vigas: sa.map(function (wa) { return wa.peca; }) };
}
function ia(pa, qa, ra) {
var sa = m(qa.poligono).map(function (Ka) { return [l(Ka[0], 0), l(Ka[1], 0)]; }), ta = aa(sa);
var ua = { cargas: {}, resumo: { area: ta, vigas: [], direcao: null, aplicada: {}, esperada: {}, perdida: 0, avisos: [] } };
if (sa.length < 3 || !(ta > 1e-6)) { ua.resumo.avisos.push("Área \"" + (qa.nome || qa.id) + "\" sem polígono válido."); return ua; }
var va = m(qa.vigas).length ? pa.membros.filter(function (Ka) { return qa.vigas.indexOf(Ka.peca) >= 0 && fa(Ka); }) :
pa.membros.filter(function (Ka) {
if (!fa(Ka)) return false;
var La = (Ka.a[1] + Ka.b[1]) / 2; if (qa.cota != null && Math.abs(La - l(qa.cota, La)) > l(qa.tolCota, 0.6)) return false;
var Ma = [(Ka.a[0] + Ka.b[0]) / 2, (Ka.a[2] + Ka.b[2]) / 2];
return ca(sa, Ma[0], Ma[1]) || ba(sa, Ma[0], Ma[1]) <= 0.01;
});
if (!va.length) { ua.resumo.avisos.push("Área \"" + (qa.nome || qa.id) + "\": nenhuma viga horizontal dentro do contorno — a carga não entrou."); return ua; }
function wa(Ka) {
var La = [Ka.X[0], Ka.X[2]], Ma = Math.sqrt(La[0] * La[0] + La[1] * La[1]); La = [La[0] / Ma, La[1] / Ma];
if (Math.abs(La[0]) < 1e-5) La = [0, La[1] > 0 ? 1 : -1]; else if (Math.abs(La[1]) < 1e-5) La = [La[0] > 0 ? 1 : -1, 0];
if (La[0] < 0 || (La[0] === 0 && La[1] < 0)) La = [-La[0], -La[1]];
return La;
}
var xa = [];
va.forEach(function (Ka) { var La = wa(Ka), Ma = xa.filter(function (Na) { return Math.abs(Na.d[0] * La[1] - Na.d[1] * La[0]) < 0.035; })[0]; if (!Ma) { Ma = { d: La, ms: [] }; xa.push(Ma); } Ma.ms.push(Ka); });
function ya(Ka) {
var La = [-Ka.d[1], Ka.d[0]], Ma = Ka.ms.map(function (Oa) { return (Oa.a[0] + Oa.b[0]) / 2 * La[0] + (Oa.a[2] + Oa.b[2]) / 2 * La[1]; }), Na = [];
Ma.slice().sort(function (Oa, Pa) { return Oa - Pa; }).forEach(function (Oa) { if (!Na.length || Oa - Na[Na.length - 1] > 0.01) Na.push(Oa); });
return Na;
}
var za = null, Aa = qa.direcao;
if (Aa === "x" || Aa === "z") za = xa.filter(function (Ka) { return Aa === "x" ? Math.abs(Ka.d[0]) > 0.99 : Math.abs(Ka.d[1]) > 0.99; })[0] || null;
if (!za) {
var Ba = xa.map(function (Ka) { var La = ya(Ka), Ma = 0; for (var Na = 1; Na < La.length; Na++) Ma = Math.max(Ma, La[Na] - La[Na - 1]); return { g: Ka, n: La.length, vao: La.length > 1 ? Ma : Infinity }; });
Ba.sort(function (Ka, La) { return (Ka.vao - La.vao) || (La.n - Ka.n); });
za = Ba[0].g;
if (Aa === "x" || Aa === "z") ua.resumo.avisos.push("Área \"" + (qa.nome || qa.id) + "\": não há vigas na direção " + Aa + " — usada a direção das vigas mais próximas entre si.");
}
var Ca = za.d, Da = [-Ca[1], Ca[0]], Ea = ya(za);
ua.resumo.direcao = Ca; ua.resumo.vigas = za.ms.map(function (Ka) { return Ka.id; });
ua.resumo.vaoPlaca = Ea.length > 1 ? Math.max.apply(null, Ea.slice(1).map(function (Ka, La) { return Ka - Ea[La]; })) : null;
var Fa = [0, 0], Ga = Infinity, Ha = -Infinity;
sa.forEach(function (Ka) { var La = Ka[0] * Ca[0] + Ka[1] * Ca[1]; Ga = Math.min(Ga, La); Ha = Math.max(Ha, La); });
var Ia = 1e-7 * Math.max(1, Ha - Ga);
ra.forEach(function (Ka) { ua.cargas[Ka.caso] = ua.cargas[Ka.caso] || []; ua.resumo.aplicada[Ka.caso] = 0; ua.resumo.esperada[Ka.caso] = Ka.q != null ? Ka.q * ta : null; });
var Ja = 0;
za.ms.forEach(function (Ka) {
var La = (Ka.a[0] + Ka.b[0]) / 2 * Da[0] + (Ka.a[2] + Ka.b[2]) / 2 * Da[1], Ma = 0;
for (var Na = 0; Na < Ea.length; Na++) if (Math.abs(Ea[Na] - La) <= 0.0101) Ma = Na;
var Oa = Ma > 0 ? (Ea[Ma - 1] + Ea[Ma]) / 2 : -Infinity, Pa = Ma < Ea.length - 1 ? (Ea[Ma] + Ea[Ma + 1]) / 2 : Infinity;
var Qa = 0;
Ka.segs.forEach(function (Ra) {
var Sa = pa.modelo.barras.filter(function (gb) { return gb.id === Ra; })[0], Ta = pa.noInfo[Sa.i].P, Ua = pa.noInfo[Sa.j].P;
var Va = x(Ta, Ua), Wa = Math.sqrt(Math.pow(Ua[0] - Ta[0], 2) + Math.pow(Ua[2] - Ta[2], 2)); if (!(Wa > 1e-6)) return;
var Xa = Math.max(4, Math.ceil(Wa / 0.25)), Ya = [];
for (var Za = 0; Za <= Xa; Za++) {
var _a = Za / Xa, $a = Ta[0] + (Ua[0] - Ta[0]) * _a, ab = Ta[2] + (Ua[2] - Ta[2]) * _a, bb = $a * Ca[0] + ab * Ca[1];
bb = Math.min(Math.max(bb + Ia, Ga + Ia), Ha - Ia);
var cb = da(sa, Fa, Ca, Da, bb), db = 0, eb = [];
cb.forEach(function (gb) { var hb = Math.max(gb[0], Oa), ib = Math.min(gb[1], Pa); if (ib > hb) { db += ib - hb; eb.push([hb, ib]); } });
Ya.push({ f: _a, larg: db, cortes: eb, x: $a, z: ab });
}
ra.forEach(function (gb) {
function hb(mb) {
if (typeof gb.pressao !== "function") return gb.q * mb.larg;
var nb = 0; mb.cortes.forEach(function (ob) { for (var pb = 0; pb < 4; pb++) { var qb = ob[0] + (pb + 0.5) / 4 * (ob[1] - ob[0]), rb = mb.x + (qb - (mb.x * Da[0] + mb.z * Da[1])) * Da[0], sb = mb.z + (qb - (mb.x * Da[0] + mb.z * Da[1])) * Da[1]; nb += gb.pressao(rb, sb) * (ob[1] - ob[0]) / 4; } });
return nb;
}
for (var ib = 0; ib < Ya.length - 1; ib++) {
var jb = hb(Ya[ib]), kb = hb(Ya[ib + 1]);
if (Math.abs(jb) < 1e-12 && Math.abs(kb) < 1e-12) continue;
var lb = gb.direcao || [0, -1, 0];
ua.cargas[gb.caso].push({ tipo: "barra", barra: Ra, q: s(lb, jb), q2: s(lb, kb), a: Ya[ib].f, b: Ya[ib + 1].f, projetada: true, area: qa.id });
ua.resumo.aplicada[gb.caso] += (jb + kb) / 2 * Wa * (Ya[ib + 1].f - Ya[ib].f);
}
});
for (var fb = 0; fb < Ya.length - 1; fb++) Ja += (Ya[fb].larg + Ya[fb + 1].larg) / 2 * Wa * (Ya[fb + 1].f - Ya[fb].f);
Qa += Va;
});
});
ua.resumo.coberta = Ja; ua.resumo.perdida = Math.max(0, ta - Ja);
if (ua.resumo.perdida > 0.01 * ta + 1e-6) ua.resumo.avisos.push("Área \"" + (qa.nome || qa.id) + "\": " + o(ua.resumo.perdida, 2) + " m² de " + o(ta, 2) + " m² não ficam sobre nenhuma viga na direção da placa — a carga dessa parte NÃO entrou (estenda as vigas ou ajuste o contorno).");
return ua;
}
function ja(pa, qa) {
var ra = m(qa && qa.membros).filter(function (ua) { var va = m(qa.pecas).filter(function (wa) { return wa.id === ua.peca; })[0]; return va && /^Longarina/i.test(String(va.papelBim || "")); });
var sa = {}, ta = [];
ra.forEach(function (ua) {
if (sa[ua.peca]) return;
var va = [ua.X[0], ua.X[2]], wa = Math.sqrt(va[0] * va[0] + va[1] * va[1]); if (wa < 1e-6) return; va = [va[0] / wa, va[1] / wa];
var xa = null;
ra.forEach(function (Ga) {
if (Ga === ua || sa[Ga.peca] || Math.abs(t(ua.X, Ga.X)) < 0.99) return;
var Ha = [Ga.a[0] - ua.a[0], Ga.a[2] - ua.a[2]], Ia = Math.abs(Ha[0] * va[1] - Ha[1] * va[0]), Ja = Math.min(ua.a[1], ua.b[1]), Ka = Math.min(Ga.a[1], Ga.b[1]);
if (Ia < 0.4 || Ia > 3 || Math.abs(Ja - Ka) > 0.1) return;
if (!xa || Ia < xa.perp) xa = { B: Ga, perp: Ia };
});
if (!xa) return;
sa[ua.peca] = sa[xa.B.peca] = true;
var ya = wa * ua.L, za = [-va[1], va[0]], Aa = ua.a[0] * za[0] + ua.a[2] * za[1], Ba = xa.B.a[0] * za[0] + xa.B.a[2] * za[1], Ca = Math.min(ua.a[0] * va[0] + ua.a[2] * va[1], ua.b[0] * va[0] + ua.b[2] * va[1]);
var Da = 0, Ea = 0;
m(pa).forEach(function (Ga) {
if (!Ga || !Ga.metal || Ga.metal.kind !== "chapa" || !/^Degrau/i.test(String(Ga.metal.papel || ""))) return;
var Ha = l(Ga.cx, NaN), Ia = l(Ga.cz, NaN); if (!n(Ha) || !n(Ia)) return;
var Ja = Ha * za[0] + Ia * za[1], Ka = Ha * va[0] + Ia * va[1];
if (Ja < Math.min(Aa, Ba) - 0.05 || Ja > Math.max(Aa, Ba) + 0.05 || Ka < Ca - 0.5 || Ka > Ca + ya + 0.5) return;
Da += l(Ga.massa, 0); Ea++;
});
var Fa = xa.perp;
ta.push({ id: "esc" + (ta.length + 1), nome: "Escada " + (ta.length + 1) + " (" + ua.id + " e " + xa.B.id + ")", pecas: [ua.peca, xa.B.peca], largura: p(Fa), Lplanta: p(ya),
g: Ea ? Math.round(Da * 9.80665 / 1000 / (Fa * ya) * 1000) / 1000 : 0, nDegraus: Ea, kgDegraus: Math.round(Da * 10) / 10 });
});
return ta;
}
function ka(pa, qa) {
var ra = j(); if (!ra) return { ok: false, motivo: "Motor de vento (js/acovento.js) não carregado." };
var sa = pa.layout, ta = qa.caixa || null, ua = ta ? ta.x0 : sa.mn[0], va = ta ? ta.x1 : sa.mx[0], wa = ta ? ta.z0 : sa.mn[2], xa = ta ? ta.z1 : sa.mx[2], ya = va - ua, za = xa - wa;
if (!(ya > 0.5 && za > 0.5)) return { ok: false, motivo: "Vento: a estrutura não tem contorno em planta (largura e comprimento) para a NBR 6123." };
var Aa = pa.membros.filter(function (Na) { return Na.papelLivre === "pilar"; });
var Ba = l(qa.h, Aa.length ? Math.max.apply(null, Aa.map(function (Na) { return Math.max(Na.a[1], Na.b[1]); })) - Math.min(0, sa.mn[1]) : sa.H);
var Ca = {}, Da = 0;
["frente", "fundo", "esquerda", "direita"].forEach(function (Na) { var Oa = (qa.faces || {})[Na] || {}; if (Oa.fechada) Ca[Na] = { fechada: true, vedacao: Oa.vedacao || "telha", aberturas: m(Oa.aberturas) }; else { Ca[Na] = { fechada: false }; Da++; } });
var Ea = l(qa.inclinacaoGraus, 0);
var Fa = qa.cobertura === "duas-aguas";
var Ga = { local: { lat: qa.lat, lon: qa.lon, v0: qa.v0, descricao: qa.endereco }, s1: qa.s1 || { tipo: "plano" }, categoria: qa.categoria || "II", grupoS3: l(qa.grupoS3, 2), estanque: qa.estanque, semAberturasDominantes: qa.semAberturasDominantes === true,
geometria: { a: za, b: ya, h: Ba, hCumeeira: Ba + (Fa ? ya / 2 : ya) * Math.tan(Ea * Math.PI / 180), inclinacaoGraus: Ea, cobertura: Fa ? "duas-aguas" : "uma-agua", ladoAlto: Fa ? undefined : (qa.ladoAlto === "esquerda" ? "esquerda" : "direita"), aberta: Da === 4 }, faces: Ca };
var Ha = ra.calcular(Ga, { isopletas: k(), todasDirecoes: true });
if (!Ha || !Ha.ok) return { ok: false, motivo: Ha && Ha.erros ? Ha.erros.join("; ") : "falha no cálculo do vento", resultado: Ha };
var Ia = [], Ja = {};
Ha.casos.forEach(function (Na) { var Oa = "W" + Na.direcao; Ja[Oa] = (Ja[Oa] || 0) + 1; Ia.push({ id: Oa + String.fromCharCode(96 + Ja[Oa]), nome: Na.nome, direcao: Na.direcao, cpi: Na.cpi, origem: Na.id, c: Na }); });
function Ka(Na, Oa, Pa) { return Na >= Oa - 1e-6 && Na <= Pa + 1e-6; }
function La(Na, Oa, Pa) { var Qa = Na.pressao.paredes && Na.pressao.paredes[Oa]; if (!Qa) return 0; for (var Ra = 0; Ra < Qa.length; Ra++) if (Ka(Pa, Qa[Ra].s0, Qa[Ra].s1)) return l(Qa[Ra].p, 0); return 0; }
function Ma(Na, Oa, Pa) { var Qa = Na.pressao.cobertura || []; for (var Ra = 0; Ra < Qa.length; Ra++) { var Sa = Qa[Ra]; if (Ka(Oa, Sa.x0, Sa.x1) && Ka(Pa, Sa.z0, Sa.z1)) return (Sa.p0 != null && Sa.p1 != null && Sa.x1 > Sa.x0) ? Sa.p0 + (Sa.p1 - Sa.p0) * (Oa - Sa.x0) / (Sa.x1 - Sa.x0) : l(Sa.p, 0); } return 0; }
return { ok: true, resultado: Ha, casos: Ia, x0: ua, z0: wa, b: ya, a: za, h: Ba, pParede: La, pCob: Ma, faces: Ca, cobertura: Fa ? "duas-aguas" : "uma-agua",
tg: Fa ? Math.tan(Ea * Math.PI / 180) : 0, incGraus: Ea, ladoAlto: Fa ? null : (qa.ladoAlto === "esquerda" ? "esquerda" : "direita"), yBase: qa.yBase != null && isFinite(+qa.yBase) ? +qa.yBase : null, avisos: (ra.avisoS3 && qa.grupoS3 != null && ra.avisoS3(qa.grupoS3) ? [ra.avisoS3(qa.grupoS3)] : []).concat(m(Ha.avisos)).map(function (Na) { return "Vento: " + Na; }) };
}
function la(pa, qa) { var ra = o(pa, qa == null ? 2 : qa); return pa < 0 ? "−" + ra.replace("-", "") : ra; }
function ma(pa, qa) {
var ra = qa && qa.resultado && qa.resultado.zonas && qa.resultado.zonas.locais, sa = [];
if (!ra) return sa;
var ta = {}, ua = {}; m(pa.pecas).forEach(function (Qa, Ra) { ta[Qa.id] = Ra; }); pa.membros.forEach(function (Qa) { if (ta[Qa.peca] != null) ua[ta[Qa.peca]] = m(Qa.nos); });
var va = qa.resultado, wa = l(va.qLocal, 0), xa = pa.membros.filter(function (Qa) { return Qa.papelLivre === "terca"; });
var ya = qa.cobertura === "duas-aguas" ? l(qa.tg, 0) : Math.tan(l(qa.incGraus, 0) * Math.PI / 180);
var za = qa.yBase != null ? qa.yBase : Math.min(0, pa.layout.mn[1]), Aa = 1 / Math.sqrt(1 + ya * ya), Ba = ya * Aa, Ca = za + qa.h;
function Da(Qa) { return Qa === "esquerda" ? [-1, 0, 0] : Qa === "direita" ? [1, 0, 0] : Qa === "frente" ? [0, 0, -1] : [0, 0, 1]; }
function Ea(Qa) {
var Ra = (Qa.a[0] + Qa.b[0]) / 2 - qa.x0, Sa;
if (qa.cobertura === "duas-aguas") Sa = Ra <= qa.b / 2 ? -1 : 1;
else Sa = qa.ladoAlto === "esquerda" ? 1 : -1;
return [Sa * Ba, Aa, 0];
}
function Fa(Qa, Ra, Sa, Ta) { return Math.min(Math.max(Qa, Ra), Ta) - Math.max(Math.min(Qa, Ra), Sa) > 1e-6; }
function Ga(Qa) { return Math.abs(Qa.b[0] - Qa.a[0]) >= Math.abs(Qa.b[2] - Qa.a[2]); }
function Ha(Qa) { var Ra = null; [["esquerda", 0, qa.x0], ["direita", 0, qa.x0 + qa.b], ["frente", 2, qa.z0], ["fundo", 2, qa.z0 + qa.a]].forEach(function (Sa) { if (!Ra && qa.faces[Sa[0]] && qa.faces[Sa[0]].fechada && Math.abs(Qa.a[Sa[1]] - Sa[2]) < 0.3 && Math.abs(Qa.b[Sa[1]] - Sa[2]) < 0.3) Ra = Sa[0]; }); return Ra; }
function Ia(Qa) { return Math.min(Qa.a[1], Qa.b[1]) >= Ca - 0.3; }
var Ja = pa.membros.filter(function (Qa) { return (Qa.papelLivre === "terca" || Qa.papelLivre === "viga") && Math.abs(Qa.a[1] - Qa.b[1]) < 0.5 + 0.2 * Math.max(Math.abs(Qa.b[0] - Qa.a[0]), Math.abs(Qa.b[2] - Qa.a[2])); });
function Ka(Qa) {
var Ra = Ga(Qa), Sa = Ra ? 0 : 2, Ta = Ra ? 2 : 0, Ua = (Qa.a[Ta] + Qa.b[Ta]) / 2, Va = (Qa.a[1] + Qa.b[1]) / 2, Wa = Math.min(Qa.a[Sa], Qa.b[Sa]), Xa = Math.max(Qa.a[Sa], Qa.b[Sa]);
return Ja.some(function (Ya) {
if (Ya === Qa) return false;
var Za = Math.min(Ya.a[Sa], Ya.b[Sa]), _a = Math.max(Ya.a[Sa], Ya.b[Sa]), $a = Math.min(Ya.a[Ta], Ya.b[Ta]) - 0.3, ab = Math.max(Ya.a[Ta], Ya.b[Ta]) + 0.3;
if (Math.min(_a, Xa) - Math.max(Za, Wa) < 0.05 || Ua < $a || Ua > ab) return false;
var bb = Math.abs(Ya.b[Ta] - Ya.a[Ta]) > 1e-6 ? (Ua - Ya.a[Ta]) / (Ya.b[Ta] - Ya.a[Ta]) : 0.5, cb = Ya.a[1] + Math.max(0, Math.min(1, bb)) * (Ya.b[1] - Ya.a[1]);
return cb > Va + 0.3;
});
}
function La(Qa) { return Qa === "esquerda" || Qa === "direita" ? 2 : 0; }
function Ma(Qa) {
var Ra = (Qa.a[0] + Qa.b[0]) / 2 - qa.x0, Sa;
if (qa.cobertura === "duas-aguas") Sa = Math.max(0, Math.min(Ra, qa.b - Ra));
else Sa = qa.ladoAlto === "esquerda" ? Math.max(0, qa.b - Ra) : Math.max(0, Ra);
return Math.min(Qa.a[1], Qa.b[1]) >= Ca + ya * Sa - 0.6;
}
function Na(Qa, Ra) {
var Sa = 0;
qa.casos.forEach(function (Ta) {
var Ua = wa > 0 && Ta.c.q > 0 ? Math.max(1, wa / Ta.c.q) : 1;
for (var Va = 0; Va < 5; Va++) { var Wa = (Va + 0.5) / 5, Xa = Qa.a[0] + Wa * (Qa.b[0] - Qa.a[0]) - qa.x0, Ya = Qa.a[2] + Wa * (Qa.b[2] - Qa.a[2]) - qa.z0;
var Za = Ra ? qa.pParede(Ta.c, Ra, La(Ra) === 2 ? Ya : Xa) : qa.pCob(Ta.c, Xa, Ya); if (Za * Ua < Sa) Sa = Za * Ua; }
});
return Sa;
}
function Oa(Qa, Ra) {
var Sa = Ga(Qa), Ta = Sa ? 0 : 2, Ua = Ra ? 1 : (Sa ? 2 : 0), Va = (Qa.a[Ua] + Qa.b[Ua]) / 2, Wa = Math.min(Qa.a[Ta], Qa.b[Ta]), Xa = Math.max(Qa.a[Ta], Qa.b[Ta]);
var Ya = Ra ? za : (Ua === 0 ? qa.x0 : qa.z0), Za = Ra ? Ca + (qa.tg || 0) * (La(Ra) === 0 ? qa.b / 2 : 0) : (Ua === 0 ? qa.x0 + qa.b : qa.z0 + qa.a), _a = null, $a = null;
xa.forEach(function (db) {
if (db === Qa || Ga(db) !== Sa) return;
if (Ra ? Ha(db) !== Ra : (Ha(db) && !Ia(db))) return;
if (Math.min(Math.max(db.a[Ta], db.b[Ta]), Xa) - Math.max(Math.min(db.a[Ta], db.b[Ta]), Wa) < 0.05) return;
var eb = (db.a[Ua] + db.b[Ua]) / 2; if (Math.abs(eb - Va) < 0.05) return;
if (eb < Va && (_a === null || eb > _a)) _a = eb; if (eb > Va && ($a === null || eb < $a)) $a = eb;
});
var ab = _a === null ? (Ra ? (Va - Ya) / 2 : Va - Ya) : (Va - _a) / 2, bb = $a === null ? Za - Va : ($a - Va) / 2;
var cb = Math.max(0, ab) + Math.max(0, bb); return Ra ? cb : cb / Aa;
}
xa.forEach(function (Qa) {
var Ra = Qa.a[0] - qa.x0, Sa = Qa.b[0] - qa.x0, Ta = Qa.a[2] - qa.z0, Ua = Qa.b[2] - qa.z0, Va = Ha(Qa), Wa = [];
if (Va) {
var Xa = La(Va) === 2 ? Ta : Ra, Ya = La(Va) === 2 ? Ua : Sa, Za = null;
m((ra.paredes || {})[Va]).forEach(function (Db) { if (isFinite(Db.p) && Fa(Xa, Ya, Db.s0, Db.s1) && (!Za || Db.p < Za.p)) Za = { zona: "faixa de borda da parede " + Va, cpe: Db.cpe, p: Db.p }; });
if (Za) Wa.push({ tipo: "parede", face: Va, zona: Za.zona, cpe: Za.cpe, p: Za.p, dir: Da(Va) });
else if (X.zonaParede !== false) {
var _a = Na(Qa, Va);
if (_a < -1e-9) Wa.push({ tipo: "parede", face: Va, zona: "parede " + Va + " fora das faixas de borda, Ce da zona", cpe: null, p: _a, dir: Da(Va), soZona: true });
}
}
if ((!Va || Ia(Qa)) && !Ka(Qa) && (X.alturaTelhado === false || Ma(Qa))) {
var $a = null, ab = Math.min(Ra, Sa), bb = Math.max(Ra, Sa), cb = Math.min(Ta, Ua), db = Math.max(Ta, Ua);
m(ra.cobertura).forEach(function (Db) {
var Eb = (bb - ab < 1e-6 ? ab >= Db.x0 - 1e-6 && ab <= Db.x1 + 1e-6 : Fa(ab, bb, Db.x0, Db.x1)) && (db - cb < 1e-6 ? cb >= Db.z0 - 1e-6 && cb <= Db.z1 + 1e-6 : Fa(cb, db, Db.z0, Db.z1));
if (isFinite(Db.p) && Eb && (!$a || Db.p < $a.p)) $a = { zona: "cobertura, " + Db.zona, cpe: Db.cpe, p: Db.p };
});
if ($a) Wa.push({ tipo: "cobertura", face: null, zona: $a.zona, cpe: $a.cpe, p: $a.p, dir: Ea(Qa) });
}
if (!Wa.length) return;
var eb = 0;
Wa.forEach(function (Db) { Db.s = Oa(Qa, Db.face); Db.pZonaA = Na(Qa, Db.face); Db.pUso = Math.min(Db.p, Db.pZonaA); Db.governa = Db.soZona || Db.pUso < Db.p - 1e-9 ? "zona (classe A)" : "cpe médio"; eb += Math.abs(Db.pUso) * Db.s; });
var fb = Wa.slice().sort(function (Db, Eb) { return Db.p - Eb.p; })[0];
var gb = m(pa.pecas).map(function (Db) { return Db.id; }).indexOf(Qa.peca), hb = m(Qa.nos);
var ib = hb.filter(function (Db, Eb) {
if (Eb === 0 || Eb === hb.length - 1) return true; var Fb = pa.noInfo[Db]; if (!Fb) return false;
return m(Fb.ends).map(function (Gb) { return Gb.ip; }).concat(m(Fb.passa)).some(function (Gb) { if (Gb === gb || !pa.pecas[Gb]) return false; var Hb = pa.pecas[Gb].papel; return Hb === "viga" || Hb === "pilar"; });
});
function jb(Db) { var Eb = pa.pecas[Db]; return Eb && (Eb.tracao || (Eb.sec && Eb.sec.forma === "circ")) && Eb.papel !== "pilar"; }
function kb(Db) { var Eb = pa.noInfo[Db]; return Eb ? Eb.ends.map(function (Fb) { return Fb.ip; }).concat(m(Eb.passa)) : []; }
function lb(Db) { return (ua[Db] || []).some(function (Eb) { return kb(Eb).some(function (Fb) { return Fb !== Db && pa.pecas[Fb] && pa.pecas[Fb].papel === "pilar"; }); }); }
function mb(Db) {
if (pa.apoiosNo && pa.apoiosNo[Db]) return "apoio";
var Eb = null; kb(Db).forEach(function (Fb) { var Gb = pa.pecas[Fb]; if (Eb || !Gb || jb(Fb)) return;
if (Gb.papel === "pilar") Eb = "o pilar (" + Gb.mid + ")";
else if (Gb.papel === "diagonal") Eb = "o contraventamento (" + Gb.mid + ")";
else if (Gb.papel === "viga" && lb(Fb)) Eb = "o pórtico (" + Gb.mid + ")"; });
return Eb;
}
function nb(Db) { return pa.noInfo[Db] ? pa.noInfo[Db].P : null; }
function ob(Db, Eb) {
var Fb = {}, Gb = [Db], Hb = [], Ib = [], Jb = [], Kb = false, Lb = null, Mb = [], Nb = null, Ob = nb(Db), Pb = X.sentido !== false;
function Qb(Sb) { return !Eb || !Sb ? 1 : Z([Sb[0] - Ob[0], Sb[1] - Ob[1], Sb[2] - Ob[2]], Eb); }
Fb[Db] = 1;
while (Gb.length) {
var Rb = Gb.shift(); Jb.push(Rb);
kb(Rb).forEach(function (Sb) {
var Tb = pa.pecas[Sb]; if (!jb(Sb) || Sb === gb || Math.abs(Z(Tb.X, Qa.X)) >= 0.5) return;
if (Nb && Pb && Math.abs(Z(Tb.X, Nb)) < 0.95) return;
if (Hb.indexOf(Tb.mid) < 0) {
Hb.push(Tb.mid); if (!Nb) Nb = Tb.X;
var Ub = ua[Sb] || [], Vb = nb(Ub[0]), Wb = nb(Ub[Ub.length - 1]);
if (!Pb || !Eb || (Vb && Wb && Qb([(Vb[0] + Wb[0]) / 2, (Vb[1] + Wb[1]) / 2, (Vb[2] + Wb[2]) / 2]) > 1e-6)) Ib.push(Tb.mid);
}
(ua[Sb] || []).forEach(function (Xb) { if (!Fb[Xb]) { Fb[Xb] = 1; Gb.push(Xb); } });
});
}
Jb.forEach(function (Sb) {
var Tb = nb(Sb); if (Pb && Eb && Qb(Tb) < -1e-6) return;
if (Sb !== Db) { var Ub = mb(Sb); if (Ub) { Kb = true; Lb = Lb || Ub; } }
var Vb = [];
kb(Sb).forEach(function (Wb) {
var Xb = pa.pecas[Wb]; if (!jb(Wb) || Wb === gb || Hb.indexOf(Xb.mid) >= 0) return;
var Yb = (ua[Wb] || []).filter(function (ec) { return ec !== Sb; }), Zb = null, _b = null;
Yb.forEach(function (ec) { if (!Zb) { Zb = mb(ec); _b = ec; } });
if (!Zb) return;
var $b = nb(_b), ac = $b && Tb ? [$b[0] - Tb[0], $b[1] - Tb[1], $b[2] - Tb[2]] : null, bc = ac ? Math.sqrt(Z(ac, ac)) : 0, cc = bc > 0 ? [ac[0] / bc, ac[1] / bc, ac[2] / bc] : null;
var dc = cc && Eb ? Z(cc, Eb) : (cc && Nb ? Math.abs(Z(cc, Nb)) : 1);
if (Pb && Eb && !(dc > 0.2)) return;
Vb.push({ mid: Xb.mid, cos: Math.abs(dc), onde: Zb });
});
Vb.forEach(function (Wb) { Kb = true; Lb = Lb || ("a corrente diagonal " + Wb.mid + " (tracionada) até " + Wb.onde); Mb.push({ mid: Wb.mid, cos: Wb.cos, n: Vb.length }); });
});
return { ancorada: Kb, onde: Lb, barras: Hb, barrasTr: Ib, diagonais: Mb };
}
var pb = [0, 0, 0]; Wa.forEach(function (Db) { var Eb = Db.dir, Fb = Math.abs(l(Db.pUso, 0)) * l(Db.s, 0); if (Eb && Eb.length === 3) { pb[0] += Fb * Eb[0]; pb[1] += Fb * Eb[1]; pb[2] += Fb * Eb[2]; } });
var qb = Qa.ey || [0, 1, 0], rb = [Qa.X[1] * qb[2] - Qa.X[2] * qb[1], Qa.X[2] * qb[0] - Qa.X[0] * qb[2], Qa.X[0] * qb[1] - Qa.X[1] * qb[0]], sb = Z(pb, rb);
var tb = Math.abs(sb) > 1e-9 ? [-Math.sign(sb) * rb[0], -Math.sign(sb) * rb[1], -Math.sign(sb) * rb[2]] : null;
var ub = [];
hb.forEach(function (Db, Eb) {
if (Eb === 0 || Eb === hb.length - 1) return;
var Fb = kb(Db).some(function (Jb) { var Kb = pa.pecas[Jb]; return Jb !== gb && jb(Jb) && Kb && Math.abs(Z(Kb.X, Qa.X)) < 0.5; });
if (!Fb) return;
var Gb = pa.noInfo[Db].P, Hb = Z([Gb[0] - Qa.a[0], Gb[1] - Qa.a[1], Gb[2] - Qa.a[2]], Qa.X), Ib = ob(Db, tb);
ub.push({ no: Db, s: Hb, ancorada: Ib.ancorada, onde: Ib.onde, barras: Ib.barras, barrasTr: Ib.barrasTr, diagonais: Ib.diagonais });
});
var vb = ib.map(function (Db) { var Eb = pa.noInfo[Db].P; return Z([Eb[0] - Qa.a[0], Eb[1] - Qa.a[1], Eb[2] - Qa.a[2]], Qa.X); });
ub.forEach(function (Db) { if (Db.ancorada) vb.push(Db.s); });
vb.sort(function (Db, Eb) { return Db - Eb; });
var wb = 0; for (var xb = 1; xb < vb.length; xb++) wb = Math.max(wb, vb[xb] - vb[xb - 1]);
var yb = ub.filter(function (Db) { return Db.ancorada; }).length;
var zb = 0; for (var Ab = 1; Ab < ib.length; Ab++) { var Bb = pa.noInfo[ib[Ab - 1]].P, Cb = pa.noInfo[ib[Ab]].P; zb = Math.max(zb, Math.sqrt(Math.pow(Cb[0] - Bb[0], 2) + Math.pow(Cb[1] - Bb[1], 2) + Math.pow(Cb[2] - Bb[2], 2))); }
sa.push({ peca: String(Qa.peca), mid: Qa.id, zona: Wa.map(function (Db) { return Db.zona; }).join(" + "), cpe: fb.cpe, p: fb.p, papeis: Wa,
wLinha: eb, pUso: Math.min.apply(null, Wa.map(function (Db) { return Db.pUso; })), s: Wa.reduce(function (Db, Eb) { return Db + Eb.s; }, 0),
governa: Wa.map(function (Db) { return Db.governa; }).join(" + "), Ls: zb > 0 ? zb : Qa.L, continua: ib.length > 2,
Lz: X.correntes && yb && wb > 0 ? Math.min(wb, zb > 0 ? zb : Qa.L) : (zb > 0 ? zb : Qa.L), correntes: ub, correntesAncoradas: X.correntes ? yb : 0 });
});
var Pa = {}; return sa.filter(function (Qa) { if (Pa[Qa.peca]) return false; Pa[Qa.peca] = true; return true; });
}
function na(pa, qa) {
qa = qa || {};
var ra = pa.modelo, sa = [], ta = pa.decisoes, ua = pa.avisos, va = { areas: [], pontuais: [], acrescimo: l(qa.acrescimoLigacoes, 0.05), usos: [], vento: null };
var wa = 1 + va.acrescimo;
sa.push({ id: "G", tipo: "G", categoria: "G-metalica", nome: "Permanente — peso próprio da estrutura de aço", cargas: [{ tipo: "pesoProprio", fator: wa }] });
ta.push({ tema: "Peso próprio", decisao: "perfis × 78,5 kN/m³ × " + o(wa, 2) + " (acréscimo de " + o(va.acrescimo * 100, 0) + " % de chapas, parafusos e soldas das ligações)", motivo: "NBR 6120:2019, Tabela 1 (aço); o acréscimo é premissa de projeto (o mesmo do galpão), editável" });
var xa = {}, ya = {}, za = 0;
function Aa(Na) { var Oa = H[Na] || H["G-geral"], Pa = Na in H ? Na : "G-geral"; if (!xa[Pa]) { xa[Pa] = { id: Oa.id, tipo: "G", categoria: Pa, nome: Oa.nome, cargas: [] }; sa.push(xa[Pa]); } return xa[Pa]; }
function Ba(Na, Oa) {
var Pa = Na.psi + "|" + Na.id;
if (!ya[Pa]) { za++; ya[Pa] = { id: za === 1 ? "Q" : "Q" + za, tipo: "Q", categoria: Na.psi, nome: "Sobrecarga de uso — " + Oa, cargas: [] }; sa.push(ya[Pa]); }
return ya[Pa];
}
m(qa.areas).forEach(function (Na) {
var Oa = [], Pa = { id: Na.id, nome: Na.nome || Na.id, area: aa(m(Na.poligono)), g: l(Na.g, 0), gCategoria: Na.gCategoria || "G-geral", gTexto: Na.gTexto || "", uso: null, cobertura: !!Na.cobertura };
if (Pa.g > 0) Oa.push({ caso: Aa(Pa.gCategoria).id, q: Pa.g });
if (Na.uso) {
var Qa = F(Na);
if (!Qa.ok) { pa.problemas.push({ tipo: "carga", texto: "Área \"" + Pa.nome + "\": " + Qa.motivo, solucoes: [] }); }
else {
Pa.uso = { id: Qa.uso.id, q: Qa.q, texto: Qa.texto, referencia: Qa.referencia, psi: Qa.psi, psiTexto: Qa.psiTexto, avisos: Qa.avisos };
Qa.avisos.forEach(function (Sa) { var Ta = "Área \"" + Pa.nome + "\": " + Sa; if (ua.indexOf(Ta) < 0) ua.push(Ta); });
if (Qa.q > 0) Oa.push({ caso: Ba(Qa.uso, Qa.uso.local.toLowerCase()).id, q: Qa.q });
}
}
if (!Oa.length) { va.areas.push(Pa); return; }
var Ra = ia(pa, Na, Oa);
Object.keys(Ra.cargas).forEach(function (Sa) { var Ta = sa.filter(function (Ua) { return Ua.id === Sa; })[0]; Ra.cargas[Sa].forEach(function (Ua) { Ta.cargas.push(Ua); }); });
Pa.distribuicao = Ra.resumo; Ra.resumo.avisos.forEach(function (Sa) { ua.push(Sa); });
va.areas.push(Pa);
});
va.escadas = [];
m(qa.escadas).forEach(function (Na) {
var Oa = l(Na.largura, 0), Pa = l(Na.g, 0), Qa = pa.membros.filter(function (Ua) { return m(Na.pecas).indexOf(Ua.peca) >= 0; });
if (!(Oa > 0) || Qa.length < 1) { ua.push("Escada \"" + (Na.nome || Na.id) + "\": longarinas ou largura não encontradas — a carga dela NÃO entrou."); return; }
var Ra = { id: Na.id, nome: Na.nome || Na.id, largura: Oa, g: Pa, uso: null, longarinas: Qa.map(function (Ua) { return Ua.id; }) };
var Sa = [];
if (Pa > 0) Sa.push({ caso: Aa(Na.gCategoria || "G-industrializado").id, w: Pa * Oa / 2 });
if (Na.uso) { var Ta = F(Na); if (!Ta.ok) pa.problemas.push({ tipo: "carga", texto: "Escada \"" + Ra.nome + "\": " + Ta.motivo, solucoes: [] }); else { Ra.uso = { id: Ta.uso.id, q: Ta.q, texto: Ta.texto, referencia: Ta.referencia }; if (Ta.q > 0) Sa.push({ caso: Ba(Ta.uso, Ta.uso.local.toLowerCase() + " (escada)").id, w: Ta.q * Oa / 2 }); } }
Sa.forEach(function (Ua) { var Va = sa.filter(function (Wa) { return Wa.id === Ua.caso; })[0]; Qa.forEach(function (Wa) { Wa.segs.forEach(function (Xa) { Va.cargas.push({ tipo: "barra", barra: Xa, q: [0, -Ua.w, 0], q2: [0, -Ua.w, 0], a: 0, b: 1, projetada: true, escada: Na.id }); }); }); });
va.escadas.push(Ra);
});
if (va.escadas.length) ta.push({ tema: "Escadas", decisao: va.escadas.map(function (Na) { return Na.nome + ": largura " + o(Na.largura, 2) + " m, degraus " + o(Na.g, 3) + " kN/m²" + (Na.uso ? ", uso " + o(Na.uso.q, 2) + " kN/m² (" + Na.uso.referencia + ")" : ""); }).join("; "),
motivo: "cada longarina leva (g + q)·largura/2 por metro em planta (carga vertical projetada); o peso dos degraus é o das chapas do modelo; o pé apoia no piso" });
if (va.areas.length) ta.push({ tema: "Cargas de área", decisao: va.areas.map(function (Na) { return Na.nome + ": " + (Na.g ? "g = " + o(Na.g, 2) + " kN/m²" : "sem revestimento") + (Na.uso ? ", q = " + o(Na.uso.q, 2) + " kN/m²" : "") + (Na.distribuicao && Na.distribuicao.vaoPlaca ? " — placa armada na direção " + (Math.abs(Na.distribuicao.direcao[0]) > 0.99 ? "z" : Math.abs(Na.distribuicao.direcao[1]) > 0.99 ? "x" : "inclinada") + " (vão " + o(Na.distribuicao.vaoPlaca, 2) + " m)" : ""); }).join("; "),
motivo: "cada viga paralela à direção da placa leva a faixa até a metade da distância às vizinhas (recortada pelo contorno), estação a estação; a direção é a das vigas mais próximas entre si (a placa vence o menor vão)" });
m(qa.pontuais).forEach(function (Na, Oa) {
if (!Na.no) { ua.push("Carga pontual " + (Oa + 1) + ": a peça " + Na.peca + " não está no modelo — não entrou."); return; }
var Pa = [l((Na.F || [])[0], 0), l((Na.F || [])[1], 0), l((Na.F || [])[2], 0), 0, 0, 0];
var Qa = Na.casoDef && Na.casoDef.id ? Na.casoDef : null;
var Ra = Qa ? (ya["def:" + Qa.id] || (ya["def:" + Qa.id] = (function () { var Sa = { id: String(Qa.id), tipo: "Q", categoria: Qa.categoria || "Q-uso-b", nome: String(Qa.nome || Qa.id), cargas: [] }; if (Qa.exclusivo) Sa.exclusivo = String(Qa.exclusivo); sa.push(Sa); return Sa; })()))
: Na.caso === "Q" ? (ya["pontual"] || (ya["pontual"] = (function () { za++; var Sa = { id: za === 1 ? "Q" : "Q" + za, tipo: "Q", categoria: "Q-uso-b", nome: "Cargas variáveis pontuais (equipamentos)", cargas: [] }; sa.push(Sa); return Sa; })())) : Aa("G-geral");
Ra.cargas.push({ tipo: "no", no: Na.no, F: Pa });
va.pontuais.push({ nome: Na.nome || "Carga " + (Oa + 1), peca: Na.peca, no: Na.no, s: Na.s, F: Pa.slice(0, 3), caso: Ra.id });
});
if (va.pontuais.length) {
var Ca = va.pontuais.filter(function (Na) { return !/^Q/.test(Na.caso); }), Da = va.pontuais.filter(function (Na) { return /^Q/.test(Na.caso); });
function lst(Na) { return Na.map(function (Oa) { return Oa.nome + " (" + o(Math.sqrt(Oa.F[0] * Oa.F[0] + Oa.F[1] * Oa.F[1] + Oa.F[2] * Oa.F[2]), 2) + " kN)"; }).join("; "); }
if (Ca.length) ta.push({ tema: "Cargas pontuais", decisao: "PERMANENTE de equipamento (γg = 1,50; caso " + Ca[0].caso + "): " + lst(Ca),
motivo: "peso de equipamento fixo: NBR 8800:2008, Tabela 1 (\"elementos construtivos em geral e equipamentos\", γg = 1,50 — o mesmo γq = 1,50 de uma variável, então a combinação última não muda; a NBR 8800:2024 passou os equipamentos para a coluna das estruturas de aço, γg = 1,25 — o OrçaPRO mantém 1,50, a favor da segurança, enquanto as combinações seguem a edição de 2008); nas de serviço entra INTEIRA (a quase permanente não a reduz), a favor da segurança. Se a carga puder faltar ou se mover (talha, carga de uso), lance-a como VARIÁVEL: assim ela não alivia o vento de sucção nem o levantamento" });
if (Da.length) ta.push({ tema: "Cargas pontuais", decisao: "VARIÁVEL (" + Da[0].caso + ", categoria Q-uso-b): " + lst(Da), motivo: "carga que pode faltar ou mudar de lugar: entra só quando desfavorável, com os ψ da NBR 8800:2008, Tabela 2" });
}
if (qa.vento) {
var Ea = ka(pa, qa.vento);
if (!Ea.ok) pa.problemas.push({ tipo: "vento", texto: "Vento: " + Ea.motivo, solucoes: [] });
else {
va.vento = { resultado: Ea.resultado, casos: Ea.casos.map(function (Na) { return { id: Na.id, nome: Na.nome, direcao: Na.direcao, cpi: Na.cpi, origem: Na.origem }; }), perdas: [] };
Ea.avisos.forEach(function (Na) { ua.push(Na); });
var Fa = m(qa.areas).filter(function (Na) { return Na.cobertura; }), Ga = 0, Ha = {};
Ea.casos.forEach(function (Na) {
var Oa = [];
[["esquerda", 0, Ea.x0, [1, 0, 0]], ["direita", 0, Ea.x0 + Ea.b, [-1, 0, 0]], ["frente", 2, Ea.z0, [0, 0, 1]], ["fundo", 2, Ea.z0 + Ea.a, [0, 0, -1]]].forEach(function (Za) {
var _a = Za[0]; if (!Ea.faces[_a].fechada) return;
var $a = Za[1], ab = Za[2], bb = $a === 0 ? 2 : 0, cb = $a === 0 ? Ea.z0 : Ea.x0, db = $a === 0 ? Ea.a : Ea.b;
var eb = pa.membros.filter(function (lb) { return lb.papelLivre === "pilar" && Math.abs(lb.a[$a] - ab) < 0.3 && Math.abs(lb.b[$a] - ab) < 0.3; });
if (!eb.length) { var fb = "Vento: a face " + _a + " está fechada mas não tem pilar na linha — o vento dessa face não tem caminho no modelo e NÃO entrou."; if (ua.indexOf(fb) < 0) ua.push(fb); return; }
var gb = []; eb.forEach(function (lb) { var mb = (lb.a[bb] + lb.b[bb]) / 2 - cb; if (!gb.some(function (nb) { return Math.abs(nb.s - mb) < 0.05; })) gb.push({ s: mb, ms: [lb] }); else gb.filter(function (nb) { return Math.abs(nb.s - mb) < 0.05; })[0].ms.push(lb); });
gb.sort(function (lb, mb) { return lb.s - mb.s; });
function hb(lb, mb, nb) {
lb.forEach(function (ob) {
ob.segs.forEach(function (pb) {
var qb = ra.barras.filter(function (xb) { return xb.id === pb; })[0], rb = pa.noInfo[qb.i].P[1], sb = pa.noInfo[qb.j].P[1], tb = Math.min(rb, sb), ub = Math.max(rb, sb);
if (tb >= nb - 1e-6 || ub - tb < 1e-6) return;
var vb = Math.max(0, Math.min(1, (Math.min(ub, nb) - rb) / (sb - rb))), wb = Math.max(0, Math.min(1, (tb - rb) / (sb - rb)));
Oa.push({ tipo: "barra", barra: pb, q: s(Za[3], mb), a: Math.min(vb, wb), b: Math.max(vb, wb) });
});
});
}
var ib = Ea.cobertura === "duas-aguas", jb = ib && (_a === "frente" || _a === "fundo");
var kb = ib && Ea.yBase != null ? Ea.yBase : Math.min(0, pa.layout.mn[1]);
gb.forEach(function (lb, mb) {
var nb = mb ? (gb[mb - 1].s + lb.s) / 2 : 0, ob = mb < gb.length - 1 ? (lb.s + gb[mb + 1].s) / 2 : db, pb = 0;
if (jb) {
var qb = -Infinity, rb = null, sb = 16, tb = (ob - nb) / sb, ub = 0;
lb.ms.forEach(function (Cb) { [[Cb.a[1], Cb.nos[0]], [Cb.b[1], Cb.nos[Cb.nos.length - 1]]].forEach(function (Db) { if (Db[0] > qb) { qb = Db[0]; rb = Db[1]; } }); });
for (var vb = 0; vb < sb; vb++) {
var wb = nb + (vb + 0.5) * tb, xb = Ea.pParede(Na.c, _a, wb) * tb, yb = kb + Ea.h + Ea.tg * Math.min(wb, db - wb);
if (Math.abs(xb) < 1e-12) continue;
hb(lb.ms, xb, Math.min(yb, qb));
if (yb > qb + 1e-6) ub += xb * (yb - Math.max(qb, kb));
}
if (Math.abs(ub) > 1e-9 && rb) { var zb = s(Za[3], ub); Oa.push({ tipo: "no", no: rb, F: [zb[0], zb[1], zb[2], 0, 0, 0], oitao: true }); }
return;
}
for (var Ab = 0; Ab < 8; Ab++) pb += Ea.pParede(Na.c, _a, nb + (Ab + 0.5) / 8 * (ob - nb));
var Bb = pb / 8 * (ob - nb);
hb(lb.ms, Bb, ib ? kb + Ea.h : Ea.h + Math.min(0, pa.layout.mn[1]));
});
});
Fa.forEach(function (Za) {
var _a = Array.isArray(Za.normal) ? w(y(Za.normal)) : null; if (_a && _a[1] < 0) _a = s(_a, -1);
var $a = _a ? 1 / Math.max(0.2, _a[1]) : 1;
var ab = ia(pa, Za, [{ caso: Na.id, pressao: function (bb, cb) { return $a * Ea.pCob(Na.c, bb - Ea.x0, cb - Ea.z0); }, direcao: _a ? s(_a, -1) : undefined }]);
m(ab.cargas[Na.id]).forEach(function (bb) { Oa.push(bb); });
});
if (!Fa.length) { var Pa = "Vento: nenhuma área marcada como COBERTURA — a pressão na cobertura não entrou (marque a área do telhado)."; if (ua.indexOf(Pa) < 0) ua.push(Pa); }
var Qa = Na.c && Na.c.atrito;
if (Qa && l(Qa.porArea, 0) > 0) {
var Ra = /^[−-]/.test(String(Qa.sentido || "")) ? -1 : 1, Sa = Qa.eixo === "x" ? [Ra, 0, 0] : [0, 0, Ra];
var Ta = Qa.inicio != null && Qa.fim != null, Ua = Qa.eixo === "x" ? Ea.x0 : Ea.z0;
function noTrecho(Za, _a) { if (!Ta) return true; var $a = (Qa.eixo === "x" ? Za : _a) - Ua; return $a >= l(Qa.inicio, 0) - 1e-6 && $a <= l(Qa.fim, 0) + 1e-6; }
var Va = [], Wa = 0;
Fa.forEach(function (Za) { var _a = ia(pa, Za, [{ caso: Na.id, pressao: function ($a, ab) { return noTrecho($a, ab) ? l(Qa.porArea, 0) : 0; }, direcao: Sa }]); Wa += l(_a.resumo.aplicada[Na.id], 0); m(_a.cargas[Na.id]).forEach(function ($a) { Va.push($a); }); });
var Xa = Ta && l(Qa.telhado, 0) > 0 && Wa > 1e-9 ? l(Qa.telhado, 0) / Wa : 1;
Va.forEach(function (Za) { if (Xa !== 1) { Za.q = s(Za.q, Xa); if (Za.q2) Za.q2 = s(Za.q2, Xa); } Oa.push(Za); });
if (Ta && l(Qa.paredes, 0) > 0) {
var Ya = Qa.eixo === "z" ? [["esquerda", 0, Ea.x0], ["direita", 0, Ea.x0 + Ea.b]] : [["frente", 2, Ea.z0], ["fundo", 2, Ea.z0 + Ea.a]];
Ya.forEach(function (Za) {
if (!Ea.faces[Za[0]] || !Ea.faces[Za[0]].fechada) return;
var _a = Za[1], $a = _a === 0 ? 2 : 0, ab = pa.membros.filter(function (db) { return db.papelLivre === "pilar" && Math.abs(db.a[_a] - Za[2]) < 0.3 && Math.abs(db.b[_a] - Za[2]) < 0.3; });
var bb = []; ab.forEach(function (db) { var eb = (db.a[$a] + db.b[$a]) / 2 - Ua; if (!bb.some(function (fb) { return Math.abs(fb.s - eb) < 0.05; })) bb.push({ s: eb, ms: [db] }); else bb.filter(function (fb) { return Math.abs(fb.s - eb) < 0.05; })[0].ms.push(db); });
bb.sort(function (db, eb) { return db.s - eb.s; });
var cb = Qa.eixo === "z" ? Ea.a : Ea.b;
bb.forEach(function (db, eb) {
var fb = eb ? (bb[eb - 1].s + db.s) / 2 : 0, gb = eb < bb.length - 1 ? (db.s + bb[eb + 1].s) / 2 : cb, hb = Math.max(0, Math.min(gb, l(Qa.fim, cb)) - Math.max(fb, l(Qa.inicio, 0)));
if (!(hb > 0)) return;
db.ms.forEach(function (ib) { ib.segs.forEach(function (jb) { Oa.push({ tipo: "barra", barra: jb, q: s(Sa, l(Qa.porArea, 0) * hb / db.ms.length), a: 0, b: 1, atrito: true }); }); });
});
});
}
Ga++; Ha[Ta ? "6.4" : "8.2.5"] = Qa;
}
sa.push({ id: Na.id, tipo: "W", nome: Na.nome || Na.id, direcao: Na.direcao, cargas: Oa });
});
if (Ga) {
var Ia = Ha["6.4"], Ja = Ha["8.2.5"];
ta.push({ tema: "Vento — atrito", decisao: Ga + " caso(s) de vento com a força de ATRITO" + (Ia ? " (NBR 6123, 6.4: Cf = " + o(Ia.cf, 2) + " × q, só no trecho de " + o(Ia.inicio, 1) + " a " + o(Ia.fim, 1) + " m na direção do vento — depois de 4h/4l1 da face de barlavento —, na cobertura e nas paredes paralelas fechadas, nos pilares delas)" : "") + (Ja ? " (NBR 6123, 8.2.5: cobertura isolada, 0,05·q por m² na cobertura toda)" : ""),
motivo: Ia ? "F' = Cf·q·l1·(l2 − 4h) + Cf·q·2h·(l2 − 4h) — 6.4.2 e 6.4.3; a cobertura recebe a 1ª parcela pelas vigas da área de cobertura e as paredes a 2ª pelos pilares da face" : "cobertura isolada com vento paralelo à geratriz (8.2.5)" });
}
var Ka = ma(pa, Ea), La = Ka.filter(function (Na) { return m(Na.papeis).some(function (Oa) { return !Oa.soZona; }); });
if (Ka.length) va.vento.cpeMedioNaoAplicado = Ka;
if (La.length) {
var Ma = "Vento: " + La.length + " terça(s)/travessa(s) desenhada(s) nas faixas de borda/canto da NBR 6123:2023 (6.1.1; Tabela 6 nota 4, Tabelas 7/8 e figuras) — o cpe MÉDIO dessas faixas vale para a estrutura secundária e NÃO foi aplicado a estas peças nesta estrutura (o vento delas está pelo cpe da zona): " +
La.map(function (Na) { return Na.peca + " (" + Na.zona + ", cpe médio " + la(Na.cpe) + ", p = " + la(Na.p, 3) + " kN/m²)"; }).join("; ") + ". Verifique estas peças à parte com essa pressão.";
if (ua.indexOf(Ma) < 0) ua.push(Ma);
va.vento.cpeMedioNaoAplicado = Ka;
}
ta.push({ tema: "Vento", decisao: Ea.casos.length + " casos de vento da NBR 6123 na caixa " + o(Ea.b, 2) + " × " + o(Ea.a, 2) + " m, h = " + o(Ea.h, 2) + " m" + (Ea.cobertura === "duas-aguas" ? "; cobertura em DUAS ÁGUAS (Tabela 5), a pressão de cada água na normal dela" : ""), motivo: "paredes fechadas → pilares da face por faixa de influência; cobertura → vigas das áreas de cobertura por faixas (como o galpão: telha → terça → viga)" });
}
}
ra.casos = sa;
return { casos: sa, resumo: va };
}
var oa = { OPC_TRAV: W, OPC_COR: X, OPC_EST: Y, escadas: ja, USOS: D, PERMANENTES: G, CAT_G: H, usoDe: E, usoCarga: F, ler: P, montar: _, estabilidade: $, cargas: na,
distribuirArea: ia, areasPorNivel: ga, areaDasVigas: ha, areaPoligono: aa, ventoLivre: ka, horizontal: fa,
TOL: A, _int: { segSeg: R, projSeg: Q, casco: ea, cortesReta: da, papelDe: I, tipoLig: N } };
a.AcoModeloLivre = oa;
if (typeof module !== "undefined" && module.exports) module.exports = oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
