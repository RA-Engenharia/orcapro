/*RA:546097cd85bac2006dfa573a9637147a:d6c5a46a21adfb37c568a38c23a654c4*/
(function (a) {
"use strict";
function b(da, ea) { if (a[da]) return a[da]; if (typeof require === "function") { try { return require(ea); } catch (fa) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidBocas", "./hidbocas.js"); }
function e() { return b("HidPortas", "./biminstportas.js"); }
function f() { return b("HidComponentes", "./biminstcomponentes.js"); }
function g() { return b("HidCatalogo", "./hidcatalogo.js"); }
function h(da) { return Array.isArray(da) ? da : []; }
function i(da, ea) { var fa = Number(da); return isFinite(fa) ? fa : ea; }
function j(da) { return Math.round(da * 10000) / 10000; }
function k(da) { return da == null ? "" : String(da); }
function l(da) { return JSON.parse(JSON.stringify(da)); }
function m(da, ea) { return Math.sqrt(Math.pow(da.x - ea.x, 2) + Math.pow(da.y - ea.y, 2) + Math.pow(da.z - ea.z, 2)); }
function n(da) { var ea = Math.sqrt(da.x * da.x + da.y * da.y + da.z * da.z) || 1; return { x: da.x / ea, y: da.y / ea, z: da.z / ea }; }
var o = 0.021;
function p(da) { return (da && da.instalacoes) || { trechos: [], pecas: [] }; }
function q(da, ea) { return h(p(da).trechos).filter(function (fa) { return String(fa.id) === String(ea); })[0] || null; }
function r(da, ea) { return da.length === 1 ? da[0] : { op: "lote", id: "sel" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "selecao", pedido: ea, ops: da }; }
function s(da) { return da && da.op === "lote" ? h(da.ops) : (da ? [da] : []); }
function t(da, ea) {
var fa = c(); if (!fa || !da) return da;
var ga = fa.novoEstado(), ha = p(da);
h(ha.trechos).forEach(function (ja) { ga.trechos[ja.id] = l(ja); ga.ordemT.push(ja.id); });
h(ha.pecas).forEach(function (ja) { ga.pecas[ja.id] = l(ja); ga.ordemP.push(ja.id); });
h(ha.acessorios).forEach(function (ja) { ga.acessorios[ja.id] = l(ja); ga.ordemAc.push(ja.id); });
if (ha.nomesSistema) ga.nomesSis = l(ha.nomesSistema);
if (ha.nomesPrumada) ga.nomesPrum = l(ha.nomesPrumada);
if (ha.nomesPrumadaIds) ga.nomesPrumIds = l(ha.nomesPrumadaIds);
h(ea).forEach(function (ja) { s(ja).forEach(function (ka) { fa.aplicarOp(ga, l(ka)); }); });
var ia = {}; Object.keys(da).forEach(function (ja) { ia[ja] = da[ja]; });
ia.instalacoes = fa.fechar(ga);
return ia;
}
function u(da, ea) {
var fa = p(da), ga = h(fa.trechos).filter(function (ia) {
if (!ia.p1 || !ia.p2) return false;
if (m(ia.p1, ea) <= 0.6 || m(ia.p2, ea) <= 0.6) return true;
var ja = ia.p2.x - ia.p1.x, ka = ia.p2.y - ia.p1.y, la = ia.p2.z - ia.p1.z, ma = ja * ja + ka * ka + la * la; if (!(ma > 0)) return false;
var na = Math.max(0, Math.min(1, ((ea.x - ia.p1.x) * ja + (ea.y - ia.p1.y) * ka + (ea.z - ia.p1.z) * la) / ma));
return m({ x: ia.p1.x + ja * na, y: ia.p1.y + ka * na, z: ia.p1.z + la * na }, ea) <= 0.05;
});
var ha = {}; Object.keys(da || {}).forEach(function (ia) { ha[ia] = da[ia]; });
ha.instalacoes = { trechos: ga, pecas: h(fa.pecas).filter(function (ia) { return Math.hypot(ia.x - ea.x, ia.z - ea.z) <= 1.5; }) };
return ha;
}
function v(da, ea) { var fa = f(); return fa && da ? fa.noEm(da, ea, 0.05) : null; }
function w(da, ea) { var fa = c(); try { return fa.rede(da, ea || null); } catch (ga) { return null; } }
function x(da, ea) {
var fa = d(), ga = c(); if (!fa || !ea) return [];
var ha = []; try { ha = fa.bocas(da, ea); } catch (la) { ha = []; }
var ia = (ga && ga.PECAS[ea.peca]) || {}, ja = k(ia.nome || "peça").toLowerCase(), ka = 0;
return ha.map(function (la) {
var ma = la.papel === "entrada"; if (ma) ka++;
return { tipo: "peca", id: ea.id, peca: ea.peca, boca: la.id, x: la.x, y: la.y, z: la.z, dir: la.dir, sistema: ea.sistema, dn: la.dn, fluxo: ma ? "entrada" : "saida",
livre: !la.ocupada, nome: (ma ? "Entrada " + ka : "Saída") + " DN " + la.dn + " da " + ja, aConferir: la.aConferir };
});
}
function y(da, ea) {
var fa = [];
h(ea && ea.ramos).forEach(function (ga) {
var ha = q(da, ga); if (!ha) return;
if (m(ha.p1, ea) <= o) fa.push({ trecho: ha.id, lado: "p1", dir: n({ x: ha.p2.x - ha.p1.x, y: ha.p2.y - ha.p1.y, z: ha.p2.z - ha.p1.z }), t: ha });
else if (m(ha.p2, ea) <= o) fa.push({ trecho: ha.id, lado: "p2", dir: n({ x: ha.p1.x - ha.p2.x, y: ha.p1.y - ha.p2.y, z: ha.p1.z - ha.p2.z }), t: ha });
else { var ia = n({ x: ha.p2.x - ha.p1.x, y: ha.p2.y - ha.p1.y, z: ha.p2.z - ha.p1.z }); fa.push({ trecho: ha.id, lado: "passa", dir: ia, t: ha }); fa.push({ trecho: ha.id, lado: "passa", dir: { x: -ia.x, y: -ia.y, z: -ia.z }, t: ha }); }
});
return fa;
}
function z(da, ea, fa) {
var ga = fa.x - ea.x, ha = fa.y - ea.y, ia = fa.z - ea.z, ja = ga * ga + ha * ha + ia * ia, ka = ja > 0 ? Math.max(0, Math.min(1, ((da.x - ea.x) * ga + (da.y - ea.y) * ha + (da.z - ea.z) * ia) / ja)) : 0;
return m(da, { x: ea.x + ga * ka, y: ea.y + ha * ka, z: ea.z + ia * ka });
}
function A(da, ea) { var fa = da.x * ea.x + da.y * ea.y + da.z * ea.z; return Math.acos(Math.max(-1, Math.min(1, fa))) * 180 / Math.PI; }
var B = { joelho90: ["joelho90", "joelho_90"], joelho45: ["joelho45", "joelho_45"], curva90: ["curva_90", "curva"], curva45: ["curva"], te: ["te"], juncao: ["juncao"], juncao_dupla: ["juncao"], cruzeta: ["cruzeta_soldavel"], luva: ["luva", "luva_simples", "luva_simp"], reducao: ["reducao", "bucha_red", "luva_red"], te_inspecao: ["te_inspecao"], cap: ["cap"], uniao: ["uniao", "uniao_soldavel"], curva_pe_coluna: ["curva"] };
var C = { pvc_soldavel: /soldavel|agua-fria/i, pvc_esgoto: /esgoto/i, pvc_serie_r: /serie-r|reforcad/i, cpvc: /cpvc|aquatherm|quente/i, ppr: /ppr/i };
function D(da, ea, fa) {
var ga = g(); if (!ga || !ga.itens) return null;
var ha = B[da] || [da], ia = C[ea], ja = k(fa);
var ka = []; ha.forEach(function (ma) { ka = ka.concat(h(ga.itens({ tipo: ma }))); });
var la = ka.filter(function (ma) {
var na = k(ma.descricao).toUpperCase(), oa = k(ma.fonte && ma.fonte.json);
if (ia && !ia.test(oa)) return false;
if (da === "curva_pe_coluna" && !/PE COLUNA|P[EÉ] DE COLUNA/.test(na)) return false;
if (da === "curva45" && !/45/.test(na)) return false;
if (da === "curva90" && !/90/.test(na)) return false;
if (da === "juncao_dupla" && !/DUP/.test(na)) return false;
if (da === "juncao") { var pa = na.match(/(\d{2,3})\s*X\s*(\d{2,3})/); if (/DUP|INVERT|\bRED\b/.test(na) || (pa && pa[1] !== pa[2])) return false; }
if (da === "cruzeta") return k(ma.dn) === ja;
var qa = na.match(/(?:DN\s*)?(\d{2,3})\s*(?:MM)?/g) || [];
return qa.some(function (ra) { return (ra.match(/\d+/) || [""])[0] === ja; }) && (/MM|DN/.test(na));
})[0];
return la ? { fabricante: la.fabricante || k(la.id).split("-").slice(0, 2).join(" "), codigo: la.codigo, descricao: la.descricao, fonte: (la.fonte && (la.fonte.arquivo || la.fonte.json)) || "" } : null;
}
function E(da, ea, fa) {
var ga = c(), ha = e(); if (!ga || !fa) return null;
var ia = ga.nomeConexao ? ga.nomeConexao(fa.tipo, fa.material) : fa.tipo, ja = fa.dn2 ? fa.dn + "x" + fa.dn2 : k(fa.dn);
var ka = ha && ha.info(fa.tipo) ? ha.portasDe(fa.tipo, fa.material, ja) : [];
var la = y(da, fa), ma = null;
if (la.length === 2) ma = Math.round(180 - A(la[0].dir, la[1].dir));
else if (la.length === 3) { var na = F(la); if (na) ma = Math.round(Math.min(A(la[na.c].dir, la[na.a].dir), A(la[na.c].dir, la[na.b].dir))); }
var oa = D(fa.tipo, fa.material, fa.dn);
return { tipo: fa.tipo, nome: ia, familia: ia.split(" ")[0], material: fa.material, materialNome: ((ga.MATERIAIS[fa.material] || {}).nome) || fa.material, forcada: !!fa.forcada,
bocas: ka.filter(function (pa) { return pa.papel !== "tampa"; }).map(function (pa) { return { id: pa.id, papel: pa.papel, dn: pa.dn, junta: pa.junta }; }),
angulo: ma, fabricante: oa ? oa.fabricante : null, codigo: oa ? oa.codigo : null, descricao: oa ? oa.descricao : null, fonte: oa ? oa.fonte : "não consta no catálogo de fabricante carregado" };
}
function F(da) {
if (da.length !== 3) return null;
var ea = 999, fa = null;
for (var ga = 0; ga < 3; ga++) for (var ha = ga + 1; ha < 3; ha++) { var ia = 180 - A(da[ga].dir, da[ha].dir); if (ia < ea) { ea = ia; fa = [ga, ha]; } }
return { a: fa[0], b: fa[1], c: 3 - fa[0] - fa[1], desvio: ea };
}
var G = 0.15;
function H(da, ea) {
var fa = y(da, ea);
if (fa.length !== 2 || fa.some(function (ya) { return ya.lado === "passa"; })) return { ok: false, motivo: "o 2 × 45° vale num canto de dois tubos" };
if (fa.some(function (ya) { return Math.abs(ya.dir.y) > 0.2; })) return { ok: false, motivo: "o 2 × 45° é para o desvio em planta (um dos tubos é vertical)" };
var ga = 180 - A(fa[0].dir, fa[1].dir); if (Math.abs(ga - 90) > 10) return { ok: false, motivo: "o canto não é de 90° (" + Math.round(ga) + "°)" };
var ha = G, ia = [], ja = [];
for (var ka = 0; ka < 2; ka++) {
var la = fa[ka], ma = la.t, na = m(ma.p1, ma.p2); if (na < ha + 0.1) return { ok: false, motivo: "o tubo " + ma.id + " é curto para o 2 × 45° (" + Math.round(na * 100) + " cm)" };
var oa = ha / na, pa = la.lado === "p1" ? ma.p1 : ma.p2, qa = la.lado === "p1" ? ma.p2 : ma.p1;
var ra = { x: j(pa.x + (qa.x - pa.x) * oa), y: j(pa.y + (qa.y - pa.y) * oa), z: j(pa.z + (qa.z - pa.z) * oa) };
var sa = c().opDoTrecho(ma); sa[la.lado] = ra; delete sa[la.lado === "p1" ? "pecaIni" : "pecaFim"]; ia.push(sa); ja.push({ q: ra, r: la });
}
var ta = ja[0].r.t, ua;
if (Math.abs(ja[0].q.y - ja[1].q.y) > 1e-6) ua = ja[0].q.y > ja[1].q.y ? ja[0] : ja[1];
else ua = ja[0].r.lado === "p2" ? ja[0] : ja[1];
var va = ua === ja[0] ? ja[1] : ja[0];
var wa = "x45" + k(ta.id) + "_" + Date.now().toString(36).slice(-4), xa = c().opDoTrecho(ta);
xa.id = wa; xa.p1 = ua.q; xa.p2 = va.q; delete xa.pecaIni; delete xa.pecaFim; ia.push(xa);
return { ok: true, ops: ia, novo: wa };
}
var I = 0.01, J = 0.12;
function K(da, ea, fa) {
var ga = b("HidGeo", "./biminstgeo.js"), ha = null, ia = null, ja = null;
try { ha = ga.cotasConexao(da, "juncao", ea, fa < ea ? fa : 0, fa); ia = ga.cotasConexao(da, "joelho45", fa); ja = ga.cotasConexao(da, "luva", fa); } catch (ma) { ha = null; }
var ka = ha ? i(ha.zb, 0) || i(ha.L, 0) * 0.6 : 0;
if (!ka) ka = 0.75 * ea + 0.9 * fa;
var la = ka - i(ja && ja.pb, 0) + i(ia && (ia.zp || ia.z), 0.7 * fa);
return Math.ceil(la / 1000 * Math.SQRT1_2 / I) * I;
}
function L(da, ea, fa) {
var ga = c(), ha = y(da, fa), ia = F(ha);
if (!fa || !/^(esgoto|pluvial)$/.test(k(fa.sistema))) return { ok: false, motivo: "a junção de 45° é do esgoto e do pluvial" };
if (!ia) return { ok: false, motivo: "o nó não tem a linha e um ramal" };
if (ia.desvio > 12) return { ok: false, motivo: "os dois tubos da linha não estão alinhados" };
var ja = ha[ia.c], ka = [ha[ia.a], ha[ia.b]];
if (ja.lado === "passa") return { ok: false, motivo: "o ramal passa direto pelo nó" };
function la(Ra) { return Ra.lado === "p1" || (Ra.lado === "passa" && (Ra.t.p2.x - Ra.t.p1.x) * Ra.dir.x + (Ra.t.p2.y - Ra.t.p1.y) * Ra.dir.y + (Ra.t.p2.z - Ra.t.p1.z) * Ra.dir.z > 0); }
var ma = ka.filter(la), na = ja.t[ja.lado], oa = ja.lado === "p1" ? "p2" : "p1";
if (ja.lado === "p1" || ma.length !== 1) return { ok: false, motivo: "o escoamento sai pelo ramal: a junção precisa que a saída siga em linha reta. Inverta o ramal ou refaça a saída no alinhamento" };
ma = ma[0]; var pa = ka[0] === ma ? ka[1] : ka[0], qa = Math.max(i(ma.t.dn, 0), i(pa.t.dn, 0)), ra = i(ja.t.dn, 0), sa = ma.dir, ta = ja.dir;
var ua = A(sa, ta); if (ua < 70 || ua > 110) return { ok: false, motivo: "o ramal chega a " + Math.round(Math.min(ua, 180 - ua)) + "° da linha" };
var va = ma.lado === "passa" ? ma.t.p2 : (ma.lado === "p1" ? ma.t.p2 : ma.t.p1), wa = m(na, va), xa = m(na, ja.t[oa]), ya = V(da, ja.t[oa], ja.t.id);
if (ya) try { ya = !ga.conectoresDoEstado(da, ea || null).some(function (Ra) { return m(Ra, ja.t[oa]) <= 0.03; }); } catch (Ra) {}
var za = u(da, fa), Aa = w(za, ea), Ba = Aa ? h(Aa.avisos).map(function (Ra) { return k(Ra.texto); }) : [], Ca = K(fa.material, qa, ra), Da = "", Ea, Fa;
for (Ea = Ca; Ea <= Ca + J + 1e-9; Ea = Math.round((Ea + I) * 1000) / 1000) {
if (wa < Ea + 0.03) return { ok: false, motivo: Da || "a linha depois do tê tem " + Math.round(wa * 100) + " cm e a junção com o joelho de 45° precisa de " + Math.ceil((Ea + 0.05) * 100) + " cm. Afaste a peça seguinte" };
var Ga = { x: j(na.x + sa.x * Ea), y: Math.round((na.y + sa.y * Ea) * 1e6) / 1e6, z: j(na.z + sa.z * Ea) }, Ha = { x: j(na.x + ta.x * Ea), y: Math.round((na.y + ta.y * Ea) * 1e6) / 1e6, z: j(na.z + ta.z * Ea) }, Ia = [], Ja = ga.opDoTrecho(ja.t), Ka = null;
if (Aa && h(Aa.conexoes).some(function (Ra) { return Ra.juntaDe == null && m(Ra, fa) > 0.03 && z(Ra, na, Ga) < 0.03; })) return { ok: false, motivo: "há outra conexão na linha a menos de " + Math.ceil(Ea * 100) + " cm depois do tê. Afaste uma da outra" };
delete Ja.pecaFim;
if (!ya && xa < Ea + 0.05) return { ok: false, motivo: "o ramal " + ja.t.id + " tem " + Math.round(xa * 100) + " cm e precisa de " + Math.ceil((Ea + 0.05) * 100) + " cm" };
if (ya && xa < Ea + 0.05) {
var La = Math.max(xa, Ea * Math.SQRT2 + 0.06);
Ja.p2 = Ga; Ja.p1 = { x: j(Ga.x + (ta.x - sa.x) * Math.SQRT1_2 * La), y: Math.round((Ga.y + (ta.y - sa.y) * Math.SQRT1_2 * La) * 1e6) / 1e6, z: j(Ga.z + (ta.z - sa.z) * Math.SQRT1_2 * La) };
Q(Ja, "p1", ga, O(ja.t));
} else {
Ka = ga.opDoTrecho(ja.t); delete Ka.pecaIni; delete Ka.pecaFim; delete Ka.continua; delete Ka.tomada;
Ka.id = R(da, ja.t); Ka.p1 = Ha; Ka.p2 = Ga; Q(Ka, "p1", ga, O(ja.t)); Ha = Ka.p1; Ja.p2 = { x: Ha.x, y: Ha.y, z: Ha.z };
if (!P(Ja, ga, ja.t)) return { ok: false, motivo: "o ramal " + ja.t.id + " ficaria com menos que a declividade mínima do DN " + ja.t.dn };
}
ka.forEach(function (Ra) { if (Ra.lado === "passa") return; var Sa = ga.opDoTrecho(Ra.t); Sa[Ra.lado] = { x: Ga.x, y: Ga.y, z: Ga.z }; delete Sa[Ra.lado === "p1" ? "pecaIni" : "pecaFim"]; Ia.push(Sa); });
if (Ia.some(function (Ra) { return !P(Ra, ga, q(da, Ra.id)); })) return { ok: false, motivo: "a linha ficaria com menos que a declividade mínima" };
Ia.push(Ja); if (Ka) Ia.push(Ka);
var Ma = t(za, Ia), Na = w(Ma, ea), Oa = Na ? v(Na, Ga) : null, Pa = Na && Ka ? v(Na, Ha) : null;
if (!Oa || !/^juncao/.test(k(Oa.tipo))) return { ok: false, motivo: "a rede não monta a junção aqui" + (Oa ? " (daria " + k(Oa.nome || Oa.tipo).toLowerCase() + ")" : "") };
if (Ka && (!Pa || !/45/.test(k(Pa.tipo)))) return { ok: false, motivo: "o ramal não faz o joelho de 45°" };
var Qa = M(Na, Ga).concat(M(Na, Ha)).filter(function (Ra) { return Ba.indexOf(Ra) < 0; });
if (!Qa.length) return { ok: true, ops: Ia, no: { x: Ga.x, y: Ga.y, z: Ga.z }, tipo: Oa.tipo, nome: Oa.nome, d: Ea, desvio: !!Ka };
Da = Qa[0];
}
return { ok: false, motivo: Da || "não coube" };
}
function M(da, ea) { return h(da.avisos).filter(function (fa) { return m(fa, ea) <= 0.35; }).map(function (fa) { return k(fa.texto); }); }
function N(da, ea) { return ea.declMinDn ? i(ea.declMinDn(da.sistema, da.dn), 0) : 0; }
function O(da) { var ea = Math.hypot(da.p2.x - da.p1.x, da.p2.z - da.p1.z); return ea < 0.02 ? null : (da.p1.y - da.p2.y) / ea * 100; }
function P(da, ea, fa) { var ga = O(da), ha = fa ? O(fa) : null, ia = N(da, ea); return ga == null || ga >= (ha != null ? Math.min(ha, ia) : ia) - 0.02; }
function Q(da, ea, fa, ga) { var ha = N(da, fa), ia = Math.hypot(da.p2.x - da.p1.x, da.p2.z - da.p1.z), ja = da.p2.y + ia * (ga != null ? Math.min(ga, ha) : ha) / 100; if (da[ea].y < ja) da[ea] = { x: da[ea].x, y: Math.ceil(ja * 1e6) / 1e6, z: da[ea].z }; }
function R(da, ea) { var fa = {}, ga = c(); h(p(da).trechos).forEach(function (ia) { fa[ia.id] = 1; }); if (ga.idLivre) return ga.idLivre(da, ea.id, { sufixo: "-y", usados: fa }); var ha = 1; while (fa[ea.id + "-y" + ha]) ha++; return ea.id + "-y" + ha; }
function S(da) {
var ea = e(), fa = c(); if (!ea || !fa) return [];
var ga = ea.info(da.tipo) ? ea.ligaTubo(da.tipo, false) : h(da.ramos).length, ha = ea.deflexao(da.tipo);
return ea.tipos().filter(function (ia) {
var ja = ea.info(ia); if (!ja || ja.naoDeduzir) return false;
if (ea.ligaTubo(ia, false) !== ga) return false;
if (ga === 2) { var ka = ea.deflexao(ia); return ha != null && ka != null && Math.abs(ka - ha) < 1 && ha > 1; }
return ga === 3;
});
}
function T(da, ea, fa) {
var ga = c(), ha = f(); if (!ga || !ha || !fa) return [];
var ia = u(da, fa), ja = [], ka = y(da, fa), la = F(ka), ma = null;
if (la) { var na = Math.abs(ka[la.c].dir.x * ka[la.a].dir.x + ka[la.c].dir.y * ka[la.a].dir.y + ka[la.c].dir.z * ka[la.a].dir.z); ma = Math.acos(Math.min(1, na)) * 180 / Math.PI; }
S(fa).forEach(function (ra) {
var sa = ga.nomeConexao(ra, fa.material);
if (ra === fa.tipo) { ja.push({ tipo: ra, nome: sa, atual: true, ok: true }); return; }
var ta = ha.opsForcar(ia, fa, ra); if (!ta.ok) return;
if (ma != null && (/^juncao/.test(ra) ? !(ma >= 25 && ma <= 65) : ma < 70)) {
if (ra === "te" || ra === "juncao") ja.push({ tipo: ra, nome: sa, atual: false, ok: false, motivo: (ra === "juncao" ? "A junção vale com o ramal chegando entre 25° e 65° do tubo principal" : "O tê vale com o ramal chegando entre 70° e 90° do tubo principal") + "; aqui ele chega a " + Math.round(ma) + "°." });
return;
}
var ua = w(t(ia, [ta.op]), ea), va = v(ua, fa);
if (va && va.tipo === ra) ja.push({ tipo: ra, nome: sa, atual: false, ok: true });
});
if (/^(joelho90|curva90)/.test(fa.tipo)) {
var oa = H(da, fa);
ja.push({ tipo: "duplo45", nome: "2 × " + ga.nomeConexao("joelho45", fa.material) + " (com tubo a 45°)", atual: false, ok: oa.ok, motivo: oa.ok ? "" : oa.motivo });
}
if (/^(te|te_reducao|juncao_reducao)$/.test(fa.tipo) && /^(esgoto|pluvial)$/.test(k(fa.sistema)) && ma != null && ma >= 70) {
var pa = L(da, ea, fa), qa = la && i(ka[la.c].t.dn, 0) < i(fa.dn, 0) - 0.5 ? "juncao_reducao" : "juncao";
ja = ja.filter(function (ra) { return ra.tipo !== "juncao" || ra.ok; });
ja.push({ tipo: "y", peca: pa.ok ? pa.tipo : qa, nome: ga.nomeConexao(pa.ok ? pa.tipo : qa, fa.material) + " (Y, com o ramal a 45°)", atual: false, ok: pa.ok, motivo: pa.ok ? "" : pa.motivo });
}
if (fa.forcada) ja.push({ tipo: "auto", nome: "Voltar ao automático", atual: false, ok: true });
return ja;
}
function U(da, ea, fa, ga) {
var ha = c(), ia = f(); if (!ha || !ia || !fa) return { ok: false, motivo: "O motor de conexões ainda não carregou." };
if (ga === fa.tipo && !fa.forcada) return { ok: false, motivo: "Esta já é a conexão do nó." };
if (ga === "auto") return ia.opsAutomatico(da, fa);
if (ga === "duplo45") {
var ja = H(da, fa); if (!ja.ok) return { ok: false, motivo: ja.motivo };
return { ok: true, op: r(ja.ops, "Trocar o 90° por 2 × 45°"), novo: ja.novo };
}
if (ga === "y") {
var ka = L(da, ea, fa); if (!ka.ok) return { ok: false, motivo: "O tê não vira Y aqui: " + ka.motivo + "." };
return { ok: true, op: r(ka.ops, "Trocar o tê por junção de 45°"), P: ka.no, tipoDepois: ka.tipo };
}
var la = ia.opsForcar(da, fa, ga); if (!la.ok) return la;
var ma = u(da, fa), na = w(t(ma, [ia.opsForcar(ma, fa, ga).op]), ea), oa = v(na, fa);
if (!oa || oa.tipo !== ga) {
var pa = na ? h(na.avisos).filter(function (qa) { return /conexão escolhida não aplicada/.test(qa.texto); }).map(function (qa) { return qa.texto; })[0] : "";
return { ok: false, motivo: pa || (ha.nomeConexao(ga, fa.material) + " não serve neste nó.") };
}
return { ok: true, op: la.op };
}
function V(da, ea, fa) {
var ga = p(da);
if (h(ga.trechos).some(function (ha) { return String(ha.id) !== String(fa) && (m(ha.p1, ea) <= o || m(ha.p2, ea) <= o); })) return false;
if (h(ga.pecas).some(function (ha) { return Math.hypot(ha.x - ea.x, ha.z - ea.z) <= i(ha.hub && ha.hub.r, 0.1) + 0.01 && ea.y <= ha.y + 0.05 && ea.y >= ha.y - 1; })) return false;
return true;
}
function W(da, ea, fa) {
if (!fa || !/^(te|juncao)/.test(k(fa.tipo))) return { ok: false, motivo: "Inverter o ramal vale no tê e na junção." };
var ga = y(da, fa), ha = F(ga); if (!ha) return { ok: false, motivo: "O nó não tem três ramos." };
var ia = ga[ha.c], ja = ia.t; if (ia.lado === "passa") return { ok: false, motivo: "O ramal passa direto pelo nó." };
var ka = ga[ha.a].dir, la = ka.x, ma = ka.z, na = Math.hypot(la, ma); if (na < 1e-6) return { ok: false, motivo: "A linha principal é vertical: gire o ramal pela peça." };
la /= na; ma /= na;
var oa = ia.lado === "p1" ? ja.p2 : ja.p1, pa = oa.x - fa.x, qa = oa.z - fa.z, ra = pa * la + qa * ma;
var sa = j(fa.x + 2 * ra * la - pa), ta = j(fa.z + 2 * ra * ma - qa);
if (Math.hypot(sa - oa.x, ta - oa.z) < 0.005) return { ok: false, motivo: "O ramal está no eixo da linha: nada a inverter." };
if (!V(da, oa, ja.id)) return { ok: false, motivo: "A outra ponta do ramal " + ja.id + " está ligada: inverter desligaria a rede. Solte a ponta ou refaça o ramal." };
var ua = { x: sa, y: oa.y, z: ta }, va = h(p(da).trechos).filter(function (Aa) { return String(Aa.id) !== String(ja.id) && z(ua, Aa.p1, Aa.p2) <= i(Aa.dn, 50) / 2000 + i(ja.dn, 50) / 2000 + 0.01; })[0];
if (va) return { ok: false, motivo: "Do outro lado o ramal cairia sobre o tubo " + va.id + ": não invertido." };
var wa = h(p(da).pecas).filter(function (Aa) { return Math.hypot(Aa.x - sa, Aa.z - ta) <= i(Aa.hub && Aa.hub.r, 0.15) + 0.02 && oa.y <= Aa.y + 0.05 && oa.y >= Aa.y - 1; })[0];
if (wa) return { ok: false, motivo: "Do outro lado o ramal cairia sobre a peça " + wa.id + ": não invertido." };
var xa = c().opDoTrecho(ja); xa[ia.lado === "p1" ? "p2" : "p1"] = ua;
var ya = w(t(u(da, fa), [xa]), ea), za = v(ya, fa);
if (!za) return { ok: false, motivo: "Depois de inverter o nó some — não aplicado." };
return { ok: true, op: xa, tipoDepois: za.tipo };
}
function X(da) { var ea = b("BimInstColocar", "./biminstcolocar.js"); return ea && ea.passoGiroPeca ? ea.passoGiroPeca(da) : (/^(caixa_sifonada|ralo_)/.test(k(da)) ? 45 : 90); }
function Y(da) { var ea = Math.PI * 2; da = da % ea; if (da > Math.PI) da -= ea; if (da <= -Math.PI) da += ea; return Math.round(da * 1e6) / 1e6; }
function Z(da, ea, fa) {
var ga = c(), ha = h(p(da).pecas).filter(function (Fa) { return String(Fa.id) === String(ea); })[0];
if (!ha) return { ok: false, motivo: "Selecione uma caixa ou ralo." };
var ia = fa * Math.PI / 180, ja = Y(i(ha.rotY, 0) + ia), ka = [{ op: "instAlterar", id: ha.id, rotY: ja, saidaGirada: true }];
var la = x(da, ha).filter(function (Fa) { return !Fa.livre; }), ma = Math.cos(ia), na = Math.sin(ia), oa = 0;
h(p(da).trechos).forEach(function (Fa) {
var Ga = null;
["p1", "p2"].forEach(function (Ha) {
var Ia = Fa[Ha]; if (!la.some(function (La) { return m(La, Ia) <= i(La.dn, 50) / 2000 + 0.005; })) return;
var Ja = Ia.x - ha.x, Ka = Ia.z - ha.z;
Ga = Ga || ga.opDoTrecho(Fa); Ga[Ha] = { x: j(ha.x + Ja * ma + Ka * na), y: Ia.y, z: j(ha.z - Ja * na + Ka * ma) };
});
if (Ga) { ka.push(Ga); oa++; }
});
if (!x(da, ha).length) {
var pa = i(ha.hub && ha.hub.r, 0.15), qa = h(p(da).trechos).filter(function (Fa) { return [Fa.p1, Fa.p2].some(function (Ga) { return Math.hypot(Ga.x - ha.x, Ga.z - ha.z) <= pa + 0.01; }); });
if (qa.length) return { ok: false, motivo: "Esta peça não tem bocas de catálogo: girando, os " + qa.length + " tubo(s) ligados ficariam soltos. Solte-os antes ou refaça a ligação." };
}
var ra = c(), sa = 0;
try { var ta = b("HidBocas", "./hidbocas.js").catalogo(ha.peca, ha.dn); sa = ta ? i(ta.diam, 100) / 2000 : 0.05; } catch (Fa) { sa = 0.05; }
for (var ua = 1; ua < ka.length; ua++) {
var va = ka[ua], wa = Math.hypot(va.p2.x - va.p1.x, va.p2.z - va.p1.z), xa = Math.abs(va.p2.y - va.p1.y);
var ya = ra.SISTEMAS[va.sistema] && ra.SISTEMAS[va.sistema].gravidade;
if (ya && wa > 1e-6 && xa > 1e-6) { var za = ra.declMinDn ? i(ra.declMinDn(va.sistema, va.dn), 0) : 0; if (xa / wa * 100 + 1e-6 < za) return { ok: false, motivo: "Girando, o tubo " + va.id + " ficaria com " + (Math.round(xa / wa * 10000) / 100) + "% (mínimo " + za + "% para DN " + va.dn + "): não girado. Refaça a ligação depois de girar." }; }
if (wa > 0.03) {
var Aa = va.p2.x - va.p1.x, Ba = va.p2.z - va.p1.z, Ca = Math.max(0, Math.min(1, ((ha.x - va.p1.x) * Aa + (ha.z - va.p1.z) * Ba) / (wa * wa)));
var Da = Math.hypot(va.p1.x - ha.x, va.p1.z - ha.z) < Math.hypot(va.p2.x - ha.x, va.p2.z - ha.z) ? 0 : 1, Ea = 0.02 / wa;
Ca = Da === 1 ? Math.min(Ca, 1 - Ea) : Math.max(Ca, Ea);
if (Math.hypot(va.p1.x + Aa * Ca - ha.x, va.p1.z + Ba * Ca - ha.z) < sa - 0.005) return { ok: false, motivo: "Girando, o tubo " + va.id + " atravessaria o corpo da peça: não girado. Refaça a ligação depois de girar." };
}
}
return { ok: true, op: r(ka, "Girar a peça"), rotY: ja, tubos: oa };
}
function _(da, ea) { return Z(da, ea, 180); }
var $ = { boca: 0, conector: 0, ponta: 1, meio: 2, eixo: 3 };
function aa(da, ea, fa) {
fa = fa || {}; var ga = c(), ha = [], ia = p(da), ja = fa.sistema || null, ka = fa.sistemas || null;
if (!ga) return ha;
function la(ma) { return ja ? ma !== ja : !!(ka && ka.indexOf(ma) < 0); }
try {
ga.conectoresDoEstado(da, ea).forEach(function (ma) {
if (la(ma.sistema)) return;
ha.push({ sistema: ma.sistema, tipo: "conector", nome: "ponto " + k(ma.nome || "do aparelho"), P: { x: ma.x, y: ma.y, z: ma.z }, alvo: { tipo: "aparelho", x: ma.x, y: ma.y, z: ma.z, dn: ma.dn, nome: ma.nome, famInst: ma.famInst, parede: ma.parede || null } });
});
} catch (ma) {}
h(ia.pecas).forEach(function (ma) {
if (la(ma.sistema)) return;
x(da, ma).forEach(function (na) {
ha.push({ sistema: ma.sistema, tipo: "boca", nome: na.nome + (na.livre ? "" : " (ocupada)"), P: { x: na.x, y: na.y, z: na.z }, livre: na.livre, alvo: { tipo: "peca", x: na.x, y: na.y, z: na.z, peca: ma.peca, id: ma.id, hub: ma.hub || null, boca: na.boca, dn: na.dn } });
});
});
h(ia.trechos).forEach(function (ma) {
if (la(ma.sistema)) return;
[["p1", "inicial"], ["p2", "final"]].forEach(function (pa) { var qa = ma[pa[0]]; ha.push({ sistema: ma.sistema, tipo: "ponta", nome: "ponta " + pa[1] + " do tubo " + ma.id + " (DN " + ma.dn + ")", P: { x: qa.x, y: qa.y, z: qa.z }, alvo: { tipo: "ponta", x: qa.x, y: qa.y, z: qa.z, dn: ma.dn, trecho: ma.id } }); });
var na = { x: j((ma.p1.x + ma.p2.x) / 2), y: j((ma.p1.y + ma.p2.y) / 2), z: j((ma.p1.z + ma.p2.z) / 2) }, oa = Math.abs(ma.p1.x - ma.p2.x) < 1e-6 && Math.abs(ma.p1.z - ma.p2.z) < 1e-6;
ha.push({ sistema: ma.sistema, tipo: "meio", nome: "meio do tubo " + ma.id + " (DN " + ma.dn + ")", P: na, trecho: ma.id, alvo: oa ? { tipo: "vertical", x: ma.p1.x, y: na.y, z: ma.p1.z, dn: ma.dn, trecho: ma.id } : { tipo: "meio", x: na.x, y: na.y, z: na.z, dn: ma.dn, trecho: ma.id } });
});
return ha;
}
function ba(da, ea, fa, ga, ha) {
ha = ha || {}; if (!fa || !ga) return null;
var ia = i(ha.tol, 12), ja = ha.lista || aa(da, ea, ha), ka = null;
ja.forEach(function (la) {
var ma = fa(la.P); if (!ma) return;
var na = Math.hypot(ma.x - ga.x, ma.y - ga.y); if (na > ia) return;
var oa = na + $[la.tipo] * 3 + (ha.prefere && la.sistema !== ha.prefere ? 3 : 0);
if (!ka || oa < ka.nota) ka = { sistema: la.sistema, tipo: la.tipo, nome: la.nome, P: la.P, alvo: la.alvo, livre: la.livre, nota: oa, d: na };
});
if (!ka) {
h(p(da).trechos).forEach(function (la) {
if (ha.sistema ? la.sistema !== ha.sistema : (ha.sistemas && ha.sistemas.indexOf(la.sistema) < 0)) return;
var ma = fa(la.p1), na = fa(la.p2); if (!ma || !na) return;
var oa = na.x - ma.x, pa = na.y - ma.y, qa = oa * oa + pa * pa; if (qa < 4) return;
var ra = ((ga.x - ma.x) * oa + (ga.y - ma.y) * pa) / qa; if (ra <= 0.03 || ra >= 0.97) return;
var sa = Math.hypot(ma.x + ra * oa - ga.x, ma.y + ra * pa - ga.y); if (sa > ia * 0.6 || (ka && sa >= ka.d)) return;
var ta = { x: j(la.p1.x + (la.p2.x - la.p1.x) * ra), y: j(la.p1.y + (la.p2.y - la.p1.y) * ra), z: j(la.p1.z + (la.p2.z - la.p1.z) * ra) };
var ua = Math.abs(la.p1.x - la.p2.x) < 1e-6 && Math.abs(la.p1.z - la.p2.z) < 1e-6;
ka = { sistema: la.sistema, tipo: "eixo", nome: "eixo do tubo " + la.id + " (DN " + la.dn + ")", P: ta, d: sa, alvo: ua ? { tipo: "vertical", x: la.p1.x, y: ta.y, z: la.p1.z, dn: la.dn, trecho: la.id } : { tipo: "meio", x: ta.x, y: ta.y, z: ta.z, dn: la.dn, trecho: la.id } };
});
}
if (ka) delete ka.nota;
return ka;
}
var ca = { VERSAO: 1, simular: t, bocasPeca: x, propsConexao: E, itemCatalogo: D, compativeis: T, trocar: U,
plano2x45: H, planoY: L, inverterRamal: W, girarPeca: Z, inverterPeca: _, passoGiro: X, encaixes: aa, encaixeTela: ba,
_ramosDoNo: y };
a.HidSelecao = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
