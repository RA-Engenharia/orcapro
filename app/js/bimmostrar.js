/*RA:305cae716908b3c062a1b7ea3a74bb43:85f20035644941574ee69d4fd54aa009*/
(function (a) {
"use strict";
var b = 0.25;
var c = 6;
var d = 1600, e = 2800;
var f = [
{ id: "telhado", tecla: "T", rotulo: "Telhado", faz: "Abre o telhado em camadas", det: "Telha, estrutura, laje e forro sobem separados e a casa fica aberta. Soltou, desce tudo devagar." },
{ id: "hidro", tecla: "H", rotulo: "Hidráulica", disc: "hidrossanitario", faz: "Mostra os tubos dentro da parede", det: "Chegue perto de uma parede: só ela fica transparente. Andando, a transparência passa para a parede seguinte." },
{ id: "eletrica", tecla: "E", rotulo: "Elétrica", disc: "eletrica", faz: "Mostra a elétrica dentro da parede", det: "Eletrodutos, caixas e quadros da parede que está à frente." },
{ id: "aco", tecla: "A", rotulo: "Aço e estrutura", disc: "estrutura", faz: "Mostra a estrutura dentro da parede", det: "Pilares, vigas, perfis e armação da parede que está à frente." },
{ id: "obra", tecla: "O", rotulo: "Obra", roda: "construir", faz: "Monta a casa na ordem da obra", det: "Gire a roda: fundação, estrutura, alvenaria, cobertura, até os móveis. Para trás, desmonta. Soltou, a casa volta inteira." },
{ id: "acab", tecla: "M", rotulo: "Material", roda: "trocar", faz: "Troca o acabamento da parede ou do piso", det: "Aponte e gire a roda. Aperte a roda para mudar de família (tintas, pedras, madeira). É só para ver: não altera o projeto, e sair do modo desfaz." },
{ id: "corte", tecla: "C", rotulo: "Corte", roda: "mover o corte", faz: "Corta a casa onde você olha", det: "Gire a roda: o corte entra na casa. Olhando de cima, corta na horizontal." },
{ id: "isolar", tecla: "I", rotulo: "Isolar", segue: true, faz: "Mostra só a peça apontada", det: "O resto some. Dá para rodear a peça enquanto isso. Soltou, tudo volta." },
{ id: "ficha", tecla: "F", rotulo: "Ficha", segue: true, faz: "Mostra medida, material e custo", det: "Passe o mouse pelas peças. O que não tem fonte aparece como pendente." },
{ id: "sol", tecla: "S", rotulo: "Sol", roda: "mudar a hora", faz: "Move o sol e as sombras", det: "Gire a roda: cada passo são 15 minutos, do nascer ao pôr do sol." }
];
function g(aa) { aa = String(aa || "").toUpperCase(); for (var ba = 0; ba < f.length; ba++) if (f[ba].tecla === aa) return f[ba]; return null; }
function h(aa) { for (var ba = 0; ba < f.length; ba++) if (f[ba].id === aa) return f[ba]; return null; }
function i(aa) { return aa === "telhado" || aa === "obra" || aa === "isolar" ? "casa" : (h(aa).disc ? "raio" : aa); }
function j() {
var aa = {}, ba = 0;
function ca(ja, ka) {
var la = i(ja), ma = aa[la];
if (ma && ma.id === ja && ma.preso) { ma.saindo = true; return; }
if (ma && ma.id === ja) return;
aa[la] = { id: ja, t0: ka, preso: false, n: ++ba };
}
function da(ja, ka) {
var la = i(ja), ma = aa[la]; if (!ma || ma.id !== ja) return;
if (ma.preso) { if (ma.saindo) aa[la] = null; return; }
if (ka - ma.t0 < b) ma.preso = true; else aa[la] = null;
}
function ea(ja, ka) { var la = i(ja), ma = aa[la]; aa[la] = ma && ma.id === ja ? null : { id: ja, t0: ka, preso: true, n: ++ba }; }
function fa() { Object.keys(aa).forEach(function (ja) { if (aa[ja] && !aa[ja].preso) aa[ja] = null; else if (aa[ja]) aa[ja].saindo = false; }); }
function ga() { aa = {}; }
function ha(ja) { var ka = aa[i(ja)]; return !!(ka && ka.id === ja); }
function ia() { var ja = null; Object.keys(aa).forEach(function (ka) { var la = aa[ka]; if (la && h(la.id).roda && (!ja || la.n > ja.n)) ja = la; }); return ja ? h(ja.id) : null; }
return { desce: ca, sobe: da, alternar: ea, largar: fa, limpar: ga, ligado: ha, daRoda: ia, telhado: function () { return ha("telhado"); }, raio: function () { return aa.raio ? aa.raio.id : null; } };
}
var k = ["forro", "laje", "estrutura", "telha"];
var l = { forro: "forro", laje: "laje", estrutura: "estrutura", telha: "telha" };
function m(aa, ba, ca) { return Math.min(aa.max[0], ba.max[0]) - Math.max(aa.min[0], ba.min[0]) > -ca && Math.min(aa.max[2], ba.max[2]) - Math.max(aa.min[2], ba.min[2]) > -ca; }
function n(aa) { return Math.max(0, aa.max[0] - aa.min[0]) * Math.max(0, aa.max[2] - aa.min[2]); }
function o(aa, ba) { return Math.max(0, Math.min(aa.max[0], ba.max[0]) - Math.max(aa.min[0], ba.min[0])) * Math.max(0, Math.min(aa.max[2], ba.max[2]) - Math.max(aa.min[2], ba.min[2])); }
function p(aa) { return aa.cat === "coberturas" || (aa.cat !== "paredes" && /\b(telha|cumeeira|rufo|calha|cobertura)/i.test(aa.nome || "") && aa.cat !== "lajes" && aa.cat !== "vigas" && aa.cat !== "pilares"); }
function q(aa) { return aa.cat === "forros" || (aa.cat === "outros" && /^forro\b/i.test(aa.nome || "")); }
function r(aa) { return aa.cat === "perfis" || /\b(tesoura|treli[cç]a|ter[cç]a|caibro|ripa|madeiramento)/i.test(aa.nome || ""); }
function s(aa) {
var ba = 1e9, ca = {}, da; aa.forEach(function (ua) { ba = Math.min(ba, ua.cx.min[1]); });
var ea = aa.filter(function (ua) {
if (p(ua)) return true;
if (ua.cat !== "lajes" || ua.cx.max[1] - ua.cx.min[1] < 0.45 || n(ua.cx) < 4 || ua.cx.min[1] < ba + 1.9) return false;
return !aa.some(function (va) { return va !== ua && (va.cat === "lajes" || va.cat === "coberturas") && va.cx.min[1] > ua.cx.max[1] - 0.3 && o(va.cx, ua.cx) > n(ua.cx) * 0.5; });
});
ea.forEach(function (ua) { ca[ua.uid] = "telha"; });
var fa = ea.filter(function (ua) { return !/\b(rufo|calha|cumeeira)/i.test(ua.nome || ""); }).map(function (ua) { return { cx: ua.cx, y: ua.cx.min[1] }; }), ga = fa.slice();
var ha = aa.filter(function (ua) { return ua.cat === "paredes" && ua.cx.max[1] - ua.cx.min[1] > 1.6; }), ia = -1e9;
var ja = aa.filter(function (ua) {
if (ua.cat !== "lajes" || ca[ua.uid] || ua.cx.min[1] < ba + 1.9) return false;
if (ha.some(function (wa) { return Math.abs(wa.cx.min[1] - ua.cx.max[1]) < 0.35 && o(wa.cx, ua.cx) > n(wa.cx) * 0.3; })) return false;
var va = 0; ga.forEach(function (wa) { if (wa.cx.max[1] > ua.cx.max[1]) va += o(wa.cx, ua.cx); }); return va < n(ua.cx) * 0.5;
});
var ka = 0, la = 0, ma = 0; ga.forEach(function (ua) { var va = n(ua.cx); ka += va; la += va * ua.y; }); if (ka > 0) ia = la / ka;
ja.forEach(function (ua) { var va = n(ua.cx); if (va > ma) { ma = va; if (va > ka) ia = ua.cx.max[1]; } });
ja.forEach(function (ua) { if (ua.cx.max[1] > ia - 1.6) fa.push({ cx: ua.cx, y: ua.cx.max[1] }); });
if (!fa.length) return { camada: {}, tem: [] };
var na = 1e9; fa.forEach(function (ua) { na = Math.min(na, ua.y); });
ea.forEach(function (ua) { if (ua.cx.min[1] < na - 0.8) delete ca[ua.uid]; });
function oa(ua) {
var va = null, wa = n(ua), xa = 0, ya, za;
for (ya = 0; ya < fa.length; ya++) { za = fa[ya]; if (!m(ua, za.cx, 0.05) || ua.max[1] < za.y - 4) continue; xa += o(ua, za.cx); if (va == null || za.y < va) va = za.y; }
return wa > 0.05 && xa < wa * 0.2 ? null : va;
}
var pa = [];
for (da = 0; da < aa.length; da++) {
var qa = aa[da]; if (ca[qa.uid]) continue;
var ra = oa(qa.cx), sa = qa.cx.min[1]; if (ra == null) continue;
if (q(qa)) {
if (sa > ra - 1.5 && qa.cx.max[1] - sa < 0.8 && Math.min(qa.cx.max[0] - qa.cx.min[0], qa.cx.max[2] - qa.cx.min[2]) > 0.3) { ca[qa.uid] = "forro"; pa.push(qa); } }
else if (qa.cat === "lajes") { if (sa > ra - 1.5) { ca[qa.uid] = "laje"; pa.push(qa); } }
else if (r(qa)) { if (sa > ra - 1.2) ca[qa.uid] = "estrutura"; }
else if (qa.cat === "vigas") { if (sa > ra - 0.3) ca[qa.uid] = "estrutura"; }
else if (qa.cat === "paredes") { if (sa > ra - 0.9) ca[qa.uid] = "laje"; }
else if (qa.cat !== "portas" && qa.cat !== "janelas" && qa.cat !== "pilares" && qa.cat !== "terreno" && sa > ra - 0.25) ca[qa.uid] = "laje";
}
aa.forEach(function (ua) {
if (ca[ua.uid] || !/^(luminarias|difusores|caixaseletricas|dutos|conexoesduto)$/.test(ua.cat)) return;
for (var va = 0; va < pa.length; va++) { var wa = pa[va]; if (m(ua.cx, wa.cx, 0) && ua.cx.max[1] > wa.cx.min[1] - 0.12 && ua.cx.min[1] > wa.cx.min[1] - 1.3) { ca[ua.uid] = ca[wa.uid]; return; } }
});
aa.forEach(function (ua) {
if (ca[ua.uid] || /^(paredes|pilares|portas|janelas|terreno)$/.test(ua.cat)) return;
for (var va = 0; va < pa.length; va++) { var wa = pa[va]; if (wa.cat === "lajes" && o(ua.cx, wa.cx) > n(ua.cx) * 0.5 && Math.abs(ua.cx.min[1] - wa.cx.max[1]) < 0.15) { ca[ua.uid] = "laje"; return; } }
});
var ta = {}; for (da in ca) ta[ca[da]] = 1;
return { camada: ca, tem: k.filter(function (ua) { return ta[ua]; }) };
}
function t(aa, ba) {
var ca = Math.max(2.2, Math.min(7, (+ba || 12) * 0.2)), da = Math.max(0.8, Math.min(2, (+ba || 12) * 0.08)), ea = {};
aa.forEach(function (fa, ga) { ea[fa] = ca + da * ga; });
return ea;
}
function u(aa) { aa = aa < 0 ? 0 : (aa > 1 ? 1 : aa); return aa * aa * (3 - 2 * aa); }
function v(aa, ba) {
for (var ca = 0; ca < aa.length; ca++) { var da = aa[ca]; if (da.d > (ba || c)) return null; if (da.cat === "paredes") return da.uid; }
return null;
}
function w(aa, ba) {
var ca = []; for (var da = 0; da < aa.length; da++) { var ea = aa[da]; if (ea.uid === ba) return ca; if (ea.disc === "arquitetura" && ea.cat !== "paredes" && ca.indexOf(ea.uid) < 0) ca.push(ea.uid); }
return [];
}
function x(aa) {
var ba = null, ca = 0; aa = aa == null ? 0.6 : aa;
return { ver: function (da, ea) { if (da != null) { ba = da; ca = ea; } else if (ba != null && ea - ca > aa) ba = null; return ba; }, limpar: function () { ba = null; } };
}
function y(aa, ba, ca) {
if (!ba) return aa.rotulo + ": chegue perto de uma parede e olhe para ela";
if (!ca) return aa.rotulo + ": nada desta disciplina nesta parede";
return aa.rotulo + ": " + ca + (ca === 1 ? " peça" : " peças") + " nesta parede";
}
function z(aa) {
if (!aa.length) return "Não achei telhado nem laje de cobertura neste modelo";
var ba = aa.slice().reverse().map(function (da) { return l[da]; }), ca = ba.pop(); return "Telhado aberto: " + (ba.length ? ba.join(", ") + " e " + ca : ca);
}
function A(aa, ba, ca, da) {
da = da == null ? 0.03 : da;
var ea = ba.dir || [1, 0], fa = Math.sqrt(ea[0] * ea[0] + ea[1] * ea[1]) || 1, ga = ea[0] / fa, ha = ea[1] / fa, ia = ba.cxDir || _(ba.cx, ga, ha);
return aa.filter(function (ja) {
if (ja.uid === ba.uid || (ca && ja.disc !== ca)) return false;
var ka = _(ja.cx, ga, ha);
for (var la = 0; la < 3; la++) if (ka.max[la] < ia.min[la] - da || ka.min[la] > ia.max[la] + da) return false;
return true;
});
}
function B(aa, ba) { var ca = ba.dir || [1, 0], da = Math.sqrt(ca[0] * ca[0] + ca[1] * ca[1]) || 1; return _(aa.cx, ca[0] / da, ca[1] / da); }
function C(aa, ba) {
var ca = ba.cxDir || B(ba, ba);
return aa.filter(function (da) {
if (da.uid === ba.uid || (da.cat !== "paredes" && da.cat !== "forros")) return false;
var ea = B(da, ba), fa = Math.min(ea.max[0], ca.max[0]) - Math.max(ea.min[0], ca.min[0]), ga = Math.min(ea.max[1], ca.max[1]) - Math.max(ea.min[1], ca.min[1]), ha = Math.max(ea.min[2], ca.min[2]) - Math.min(ea.max[2], ca.max[2]);
if (ea.max[2] - ea.min[2] > 0.45 || Math.max(ea.max[2], ca.max[2]) - Math.min(ea.min[2], ca.min[2]) > 0.6 || ha > 0.03) return false;
return fa > 0.6 * Math.min(ea.max[0] - ea.min[0], ca.max[0] - ca.min[0]) && ga > 0.6 * Math.min(ea.max[1] - ea.min[1], ca.max[1] - ca.min[1]);
});
}
function D(aa, ba) {
var ca = ba.cxDir || B(ba, ba), da = B(aa, ba), ea; for (ea = 0; ea < 3; ea++) if (da.min[ea] < ca.min[ea] - 0.12 || da.max[ea] > ca.max[ea] + 0.12) return false;
return true;
}
var E = [["fundacao", "Fundação"], ["estrutura", "Estrutura"], ["alvenaria", "Alvenaria"], ["cobertura", "Cobertura"], ["instalacoes", "Instalações"], ["revestimento", "Forro e revestimento"], ["esquadrias", "Esquadrias"], ["loucas", "Louças, metais e luminárias"], ["mobiliario", "Móveis e complementos"], ["jardim", "Jardim"]];
var F = { fundacoes: "fundacao", pilares: "estrutura", vigas: "estrutura", lajes: "estrutura", perfis: "estrutura", armacao: "estrutura", escadas: "estrutura", paredes: "alvenaria", coberturas: "cobertura",
tubos: "instalacoes", conexoes: "instalacoes", registros: "instalacoes", caixas: "instalacoes", reservatorios: "instalacoes", eletrodutos: "instalacoes", fiacao: "instalacoes", caixaseletricas: "instalacoes", quadros: "instalacoes", dutos: "instalacoes", conexoesduto: "instalacoes",
forros: "revestimento", portas: "esquadrias", janelas: "esquadrias", aparelhos: "loucas", luminarias: "loucas", pontos: "loucas", difusores: "loucas", equipclima: "loucas", mobiliario: "mobiliario", outros: "mobiliario" };
function G(aa, ba) {
var ca = aa.nome || "";
if (/^(terreno|terra|solo|aterro|talude)(\s|$)/i.test(ca) && aa.cat !== "paredes") return null;
if (/^forro(\s|$)/i.test(ca)) return "revestimento"; if (/^brise(\s|$)/i.test(ca)) return "esquadrias";
if (/(^|\s)([aá]rvore|palmeira|arbusto|gramado|grama|planta|jardim|canteiro|folhagem|moreia|forra[cç][aã]o)/i.test(ca) && (aa.cat === "terreno" || aa.cat === "outros" || aa.cat === "mobiliario")) return "jardim";
if (aa.cat === "terreno") return null;
if (/guarda-?corpo|corrim[aã]o/i.test(ca)) return "esquadrias";
if (/\b(funda[cç][aã]o|sapata|baldrame|estaca|radier|tubul[aã]o)/i.test(ca)) return "fundacao";
if (ba === "telha" || (ba === "estrutura" && aa.cat !== "vigas")) return "cobertura";
if (aa.cat === "lajes" && aa.cx.max[1] - aa.cx.min[1] < 0.07) return "revestimento";
return F[aa.cat] || "mobiliario";
}
function H(aa, ba) {
var ca = {}, da = [], ea = [], fa = [], ga = [0];
aa.forEach(function (ha) { var ia = G(ha, (ba || {})[ha.uid]); if (!ia) { da.push(ha.uid); return; } (ca[ia] = ca[ia] || []).push(ha); });
E.forEach(function (ha) {
var ia = ca[ha[0]]; if (!ia) return;
ia.sort(function (ma, na) { return (Math.round(ma.cx.min[1] / 0.4) - Math.round(na.cx.min[1] / 0.4)) || (ma.cx.min[0] - na.cx.min[0]) || (ma.cx.min[2] - na.cx.min[2]) || (ma.uid < na.uid ? -1 : 1); });
var ja = ea.length, ka = Math.max(1, Math.min(4, Math.ceil(Math.sqrt(ia.length) / 2))), la;
ia.forEach(function (ma) { ea.push(ma.uid); });
for (la = 1; la <= ka; la++) ga.push(ja + Math.round(ia.length * la / ka));
fa.push({ id: ha[0], nome: ha[1], ini: ja, fim: ea.length });
});
return { ordem: ea, etapas: fa, passos: ga, sempre: da };
}
function I(aa, ba) {
var ca = aa.passos.length - 1; ba = Math.max(Math.min(1, ca), Math.min(ca, ba)); var da = aa.passos[ba] || 0, ea = {}, fa = null, ga;
aa.sempre.forEach(function (ha) { ea[ha] = 1; }); for (ga = 0; ga < da; ga++) ea[aa.ordem[ga]] = 1;
for (ga = 0; ga < aa.etapas.length; ga++) if (da > aa.etapas[ga].ini) fa = ga;
return { k: ba, n: da, etapa: fa == null ? null : aa.etapas[fa].id, i: fa, pronta: ba === ca, tem: ea };
}
function J(aa, ba) {
if (!aa.etapas.length) return "Não achei peças para montar neste modelo";
return ba.pronta ? "Obra pronta" : "Obra: " + aa.etapas[ba.i].nome.toLowerCase() + " · etapa " + (ba.i + 1) + " de " + aa.etapas.length;
}
function K(aa, ba) {
var ca = Math.abs(aa[0]), da = Math.abs(aa[2]), ea = Math.abs(aa[1]) > 0.72 ? 1 : (ca > da ? 0 : 2), fa = aa[ea] < 0 ? -1 : 1, ga = ba.max[ea] - ba.min[ea];
return { eixo: ea, s: fa, ini: fa > 0 ? ba.min[ea] : -ba.max[ea], tam: ga, passo: ga > 40 ? 0.5 : (ga > 16 ? 0.25 : 0.2), m: Math.max(0, Math.min(ga, ea === 1 ? ga * 0.45 : ga * 0.3)) };
}
function L(aa, ba) { aa.m = Math.max(0, Math.min(aa.tam - 0.05, Math.round((aa.m + ba * aa.passo) * 1000) / 1000)); return aa; }
function M(aa) { var ba = [0, 0, 0]; ba[aa.eixo] = aa.s; return { normal: ba, d: -(aa.ini + aa.m) }; }
function N(aa) { return (Math.round(aa * 100) / 100).toFixed(2).replace(".", ","); }
function O(aa) { return aa.eixo === 1 && aa.s < 0 ? "Corte horizontal, " + N(aa.tam - aa.m) + " m acima da base" : "Corte a " + N(aa.m) + " m " + (aa.eixo === 1 ? "da base" : "da fachada"); }
function P(aa, ba, ca) {
var da = ca === "piso", ea = [], fa = (aa && aa.CATALOGO) || [];
function ga(ka, la) { return { id: ka.id || ka.idVis, rotulo: la || ka.rotulo || ka.material, cor: ka.cor, slug: ka.slug || "", rug: ka.rug, met: ka.met || 0, op: ka.op || 0 }; }
function ha(ka, la) { if (la.length) ea.push({ rotulo: ka, itens: la }); }
ha(da ? "Pisos" : "Fachada e parede", fa.filter(function (ka) { return /^ac-/.test(ka.id) && (da ? ka.grupo === "piso" : ka.grupo === "fachada" || ka.grupo === "metal"); }).map(function (ka) { return ga(ka); }));
if (ba && ba.GRUPOS) ba.GRUPOS.forEach(function (ka) {
if (ka.id === "padrao" || (da && !/^(ceramicos|pedras|madeira)$/.test(ka.id))) return;
var la = {}; ha(ka.rotulo, ba.grupoItens(ka.id).filter(function (ma) { if (!ma.idVis || ma.volume || (ma.op && ma.op < 1)) return false; if (ka.id !== "tintas") return true; if (la[ma.cor]) return false; return (la[ma.cor] = 1); }).map(function (ma) { return ga(ma, ma.material); }));
});
var ia = {}, ja = []; fa.forEach(function (ka) { if (/^(ac|pc)-/.test(ka.id) || ka.grupo === "agua" || ka.volume || (da ? /^(fachada|metal)$/.test(ka.grupo) : ka.grupo === "piso")) return; var la = ka.familia || "Mais acabamentos"; if (!ia[la]) { ia[la] = []; ja.push(la); } ia[la].push(ga(ka)); });
ja.forEach(function (ka) { ha(ka, ia[ka]); });
return ea;
}
function Q(aa, ba, ca) { var da = aa[ba.fam].itens.length + 1; ba.i = ((ba.i + 1 + ca) % da + da) % da - 1; return ba; }
function R(aa, ba) { ba.fam = (ba.fam + 1) % aa.length; ba.i = 0; return ba; }
function S(aa, ba) { if (aa === "paredes" && Math.abs(ba) < 0.5) return "parede"; if (/^(lajes|forros|terreno|outros)$/.test(aa) && ba > (aa === "terreno" ? 0.7 : 0.97)) return "piso"; return null; }
function T(aa, ba, ca) { var da = aa[ba.fam], ea = da.itens[ba.i]; return (ca === "piso" ? "Piso: " : "Parede: ") + (ea ? ea.rotulo : "como está no projeto") + " · " + da.rotulo; }
function U(aa) { var ba = null, ca = null, da; for (da = 0; da < 1440; da += 5) if (aa(da) > 0.5) { if (ba == null) ba = da; ca = da; } return ba == null ? null : { nasce: ba, poe: ca }; }
function V(aa, ba, ca) { return Math.max(ca.nasce, Math.min(ca.poe, Math.round(aa / 15) * 15 + ba * 15)); }
function W(aa) { var ba = Math.floor(aa / 60), ca = Math.round(aa % 60); return (ba < 10 ? "0" : "") + ba + ":" + (ca < 10 ? "0" : "") + ca; }
function X(aa) { return "R$ " + aa.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function Y(aa) {
var ba = [], ca = aa.qto || {}, da = aa.cx;
if (ca.comprimento > 0) ba.push(["Comprimento", N(ca.comprimento) + " m"]); if (ca.area > 0) ba.push(["Área", N(ca.area) + " m²"]); if (ca.volume > 0) ba.push(["Volume", (ca.volume < 0.1 ? String(Math.round(ca.volume * 10000) / 10000).replace(".", ",") : N(ca.volume)) + " m³"]);
if (da) { var ea = [da.max[0] - da.min[0], da.max[2] - da.min[2]].sort(function (ga, ha) { return ha - ga; }); ba.push(["Espaço que ocupa", N(ea[0]) + " × " + N(ea[1]) + " × " + N(da.max[1] - da.min[1]) + " m"]); }
var fa = (aa.materiais || []).filter(Boolean); ba.push(fa.length ? ["Material", fa.slice(0, 3).join(", ")] : ["Material", "pendente", 1]);
ba.push(aa.custo > 0 ? ["Custo", X(aa.custo)] : ["Custo", "pendente" + (aa.motivo ? ": " + aa.motivo : ""), 1]);
if (aa.custo > 0 && aa.fonte) ba.push(["Fonte", aa.fonte]);
return { titulo: aa.nome || "Peça", sub: aa.cat || "", linhas: ba };
}
function Z(aa, ba, ca) {
var da = ca === 1 ? ba * 33 : (ca === 2 ? ba * 400 : ba); if (!da) return 0;
if (Math.abs(da) >= 50) { aa.r = 0; return da < 0 ? 1 : -1; }
if (aa.r * da < 0) aa.r = 0; aa.r = (aa.r || 0) + da; if (Math.abs(aa.r) < 50) return 0;
var ea = aa.r < 0 ? 1 : -1; aa.r = 0; return ea;
}
function _(aa, ba, ca) {
var da = 1e9, ea = -1e9, fa = 1e9, ga = -1e9;
[aa.min[0], aa.max[0]].forEach(function (ha) { [aa.min[2], aa.max[2]].forEach(function (ia) { var ja = ha * ba + ia * ca, ka = -ha * ca + ia * ba; da = Math.min(da, ja); ea = Math.max(ea, ja); fa = Math.min(fa, ka); ga = Math.max(ga, ka); }); });
return { min: [da, aa.min[1], fa], max: [ea, aa.max[1], ga] };
}
var $ = { COMANDOS: f, TOQUE: b, ALCANCE: c, DUR_SOBE: d, DUR_DESCE: e, ORDEM: k, NOME: l, daTecla: g, porId: h, criar: j,
camadas: s, alturas: t, suave: u, paredePerto: v, naFrente: w, memoria: x, frase: y, fraseTelhado: z, dentro: A, irmas: C, contida: D,
ETAPAS: E, etapaDe: G, planoObra: H, obraEm: I, fraseObra: J, corteDe: K, corteMover: L, cortePlano: M, fraseCorte: O,
familias: P, acabRoda: Q, acabFamilia: R, ondeAcab: S, fraseAcab: T, dia: U, horaMais: V, hm: W, ficha: Y, dente: Z };
a.BimMostrar = $;
if (typeof module !== "undefined" && module.exports) module.exports = $;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
