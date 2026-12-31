/*RA:f38f4626a6b9612a351cbbd8f6b917c9:39b19b595e18ffb01459db8559185013*/
(function (a) {
"use strict";
var b = 70;
var c = 0.05;
var d = 0.005;
var e = 0.9;
var f = 60;
var g = 2000;
var h = 20000;
var i = { total_impresso: 35, etapas: 20, linhas: 15, completos: 10, sequencia: 10, sobras: 10 };
var j = ["SINAPI", "SICRO", "SIURB", "CPOS", "SCO", "SETOP", "SEINFRA", "ORSE", "SUDECAP", "EMOP", "DER", "DNIT",
"AGETOP", "SBC", "CAERN", "TCPO", "FDE", "COMPESA", "CASAN", "CAGECE", "SABESP", "COPASA", "FIPE"];
var k = { "À": "A", "Á": "A", "Â": "A", "Ã": "A", "Ä": "A", "È": "E", "É": "E", "Ê": "E", "Ë": "E", "Ì": "I", "Í": "I", "Î": "I", "Ï": "I",
"Ò": "O", "Ó": "O", "Ô": "O", "Õ": "O", "Ö": "O", "Ù": "U", "Ú": "U", "Û": "U", "Ü": "U", "Ç": "C", "Ñ": "N" };
function l(ea) {
return String(ea == null ? "" : ea).toUpperCase().replace(/[ÀÁÂÃÄÈÉÊËÌÍÎÏÒÓÔÕÖÙÚÛÜÇÑ]/g, function (fa) { return k[fa] || fa; })
.replace(/[^A-Z0-9%$\/]+/g, " ").replace(/\s+/g, " ").trim();
}
function m(ea) { return String(ea == null ? "" : ea).replace(/\s+/g, " ").trim(); }
function n(ea) { return /^-?(?:\d{1,3}(?:\.\d{3})+|\d+),\d+$/.test(ea); }
function o(ea) {
if (ea == null) return null;
var fa = String(ea).replace(/R\$/g, "").replace(/\s+/g, "");
if (!fa) return null;
if (/^-?(?:\d{1,3}(?:\.\d{3})+|\d+),\d+$/.test(fa)) return parseFloat(fa.replace(/\./g, "").replace(",", "."));
if (/^-?\d+$/.test(fa)) return parseFloat(fa);
if (/^-?\d+\.\d{1,2}$/.test(fa)) return parseFloat(fa);
return null;
}
function p(ea) {
var fa = ea < 0, ga = Math.abs(Math.round(ea * 100)), ha = String(ga);
while (ha.length < 3) ha = "0" + ha;
var ia = ha.slice(0, -2), ja = ha.slice(-2), ka = "";
while (ia.length > 3) { ka = "." + ia.slice(-3) + ka; ia = ia.slice(0, -3); }
return (fa ? "-" : "") + "R$ " + ia + ka + "," + ja;
}
function q(ea) { return Math.round(ea * 100) / 100; }
function r(ea) { if (!ea.length) return 0; var fa = ea.slice().sort(function (ha, ia) { return ha - ia; }); var ga = fa.length >> 1; return fa.length % 2 ? fa[ga] : (fa[ga - 1] + fa[ga]) / 2; }
function s(ea, fa) {
var ga = [], ha, ia = fa[0], ja = fa[1], ka = fa[2], la = fa[3], ma = fa[4], na = fa[5];
function oa(Ia, Ja) { return [ia * Ia + ka * Ja + ma, ja * Ia + la * Ja + na]; }
for (ha = 0; ha < ea.length && ga.length < h; ha++) {
var pa = ea[ha], qa = pa && pa.str;
if (!qa || !/\S/.test(qa) || !pa.transform) continue;
var ra = pa.transform, sa = ra[0], ta = ra[1], ua = ra[4], va = ra[5];
var wa = Math.sqrt(ra[2] * ra[2] + ra[3] * ra[3]) || Math.abs(pa.height) || 8;
var xa = Math.sqrt(sa * sa + ta * ta) || 1, ya = Math.abs(pa.width || 0);
var za = sa / xa, Aa = ta / xa;
var Ba = oa(ua, va), Ca = oa(ua + za * ya, va + Aa * ya);
var Da = qa.length, Ea, Fa = 0;
for (Ea = 0; Ea <= Da; Ea++) {
if (Ea === Da || /\s/.test(qa.charAt(Ea))) {
if (Ea > Fa) {
var Ga = Fa / Da, Ha = Ea / Da;
ga.push({ t: qa.slice(Fa, Ea), ax: Ba[0] + (Ca[0] - Ba[0]) * Ga, ay: Ba[1] + (Ca[1] - Ba[1]) * Ga,
bx: Ba[0] + (Ca[0] - Ba[0]) * Ha, by: Ba[1] + (Ca[1] - Ba[1]) * Ha, h: wa });
}
Fa = Ea + 1;
}
}
}
return ga;
}
function t(ea) {
var fa = 0, ga = 0, ha;
for (ha = 0; ha < ea.length; ha++) {
var ia = Math.abs(ea[ha].bx - ea[ha].ax), ja = Math.abs(ea[ha].by - ea[ha].ay);
if (ea[ha].t.length < 2) continue;
if (ja > ia * 1.5) fa++; else if (ia > ja * 1.5) ga++;
}
if (fa <= ga * 2 || fa < 8) return { ps: ea, giro: 0 };
var ka = 0, la = 0;
for (ha = 0; ha < ea.length; ha++) { var ma = ea[ha].by - ea[ha].ay; if (ma < 0) ka++; else if (ma > 0) la++; }
var na = [];
for (ha = 0; ha < ea.length; ha++) {
var oa = ea[ha], pa;
if (ka >= la) pa = { t: oa.t, ax: -oa.ay, ay: oa.ax, bx: -oa.by, by: oa.bx, h: oa.h };
else pa = { t: oa.t, ax: oa.ay, ay: -oa.ax, bx: oa.by, by: -oa.bx, h: oa.h };
na.push(pa);
}
return { ps: na, giro: ka >= la ? 270 : 90 };
}
function u(ea) {
var fa = [], ga;
for (ga = 0; ga < ea.length; ga++) {
var ha = ea[ga], ia = Math.min(ha.ax, ha.bx), ja = Math.max(ha.ax, ha.bx);
if (!isFinite(ia) || !isFinite(ja) || !isFinite(ha.ay)) continue;
fa.push({ t: ha.t, x0: ia, x1: ja, y: ha.ay, h: ha.h || 8 });
}
return fa;
}
function v(ea, fa) {
var ga = ea.slice().sort(function (la, ma) { return la.y - ma.y || la.x0 - ma.x0; }), ha = [], ia;
for (ia = 0; ia < ga.length; ia++) {
var ja = ga[ia], ka = ha.length ? ha[ha.length - 1] : null;
if (ka && Math.abs(ja.y - ka.y) <= fa) { ka.ws.push(ja); ka.soma += ja.y; ka.y = ka.soma / ka.ws.length; }
else ha.push({ y: ja.y, soma: ja.y, ws: [ja] });
}
ha.forEach(function (la) { la.ws.sort(function (ma, na) { return ma.x0 - na.x0; }); delete la.soma; });
return ha;
}
function w(ea) { return ea.ws.map(function (fa) { return fa.t; }).join(" "); }
var x = /^(ITEM|N|NO|NUM|NUMERO|IT|SEQ|ITEM N|N ITEM|NO ITEM|NUMERO ITEM|ITEM NO|ITEM NUM|ITEM NUMERO)$/;
function y(ea) {
if (/\b(SEM|S|EXCETO)\b\s*(?:\/\s*)?BDI|\bS\/\s*BDI|S\/BDI/.test(ea) || /(^| )(SEM|S\/?) (O )?BDI/.test(ea)) return "sem";
if (/\b(COM|C)\b\s*(?:\/\s*)?BDI|\bC\/\s*BDI|C\/BDI/.test(ea) || /(^| )(COM|C\/?) (O )?BDI/.test(ea)) return "com";
return null;
}
function z(ea) {
if (!ea) return { campo: null };
if (x.test(ea)) return { campo: "item" };
if (/^(BDI|BDI PERCENTUAL|PERCENTUAL BDI|PERCENTUAL DE BDI|TAXA BDI|TAXA DE BDI|BDI %|% BDI|BDI \d)$/.test(ea)) return { campo: "bdiPct" };
if (/\bBDI\b.*\$/.test(ea) && !/TOTAL|UNIT/.test(ea)) return { campo: "bdiValor" };
if (/^(PESO|% PESO|PESO %|INCIDENCIA|% INCID|PERCENTUAIS?|%)( |$)/.test(ea) && !/TOTAL|UNIT/.test(ea)) return { campo: "peso" };
if (/\b(TOTAL|PARCIAL)\b/.test(ea)) return { campo: "total", rotulo: y(ea) };
if (/UNIT|\bPU\b|\bP U\b/.test(ea)) return { campo: "preco", rotulo: y(ea) };
if (/^(COD|CODIGO|COD REF|REF|CODIGO REF|CODIGO DO SERVICO|COD SERVICO)( |$)/.test(ea)) return { campo: "codigo" };
if (/\b(FONTE|BASE|BANCO|ORIGEM)\b/.test(ea)) return { campo: "fonte" };
if (/^(UN|UND|UNID|UNIDADE|UNID MEDIDA|UNIDADE DE MEDIDA|U M|UM|MEDIDA|UNID DE MEDIDA)( |$)/.test(ea) || /^UNID\b/.test(ea)) return { campo: "unidade" };
if (/\bQUANT|\bQTD|\bQTDE\b|\bQTE\b/.test(ea)) return { campo: "quantidade" };
if (/DESCRI|DISCRIMINA|ESPECIFICA|\bSERVICO|\bOBJETO\b|DENOMINA/.test(ea)) return { campo: "descricao" };
return { campo: null };
}
function A(ea, fa) {
var ga = ea.filter(function (ta) { return /[A-Za-zÀ-ÿ]/.test(ta.t) && !/^R\$$/.test(ta.t); });
var ha = v(ga, Math.max(1.5, fa * 0.3)), ia = [], ja = Math.max(4.5, fa * 0.9);
ha.forEach(function (ta, ua) {
var va = null;
ta.ws.forEach(function (wa) {
if (va && wa.x0 - va.x1 <= ja) { va.ws.push(wa); va.x1 = Math.max(va.x1, wa.x1); }
else { va = { ws: [wa], x0: wa.x0, x1: wa.x1, linha: ua }; ia.push(va); }
});
});
var ka = ia.map(function (ta, ua) { return ua; });
function la(ta) { while (ka[ta] !== ta) { ka[ta] = ka[ka[ta]]; ta = ka[ta]; } return ta; }
var ma, na;
for (ma = 0; ma < ia.length; ma++) for (na = ma + 1; na < ia.length; na++) {
var oa = Math.abs(ia[ma].linha - ia[na].linha);
if (oa < 1 || oa > 2) continue;
var pa = Math.min(ia[ma].x1, ia[na].x1) - Math.max(ia[ma].x0, ia[na].x0);
var qa = Math.min(ia[ma].x1 - ia[ma].x0, ia[na].x1 - ia[na].x0);
if (pa > 0 && pa >= qa * 0.5) ka[la(na)] = la(ma);
}
var ra = {};
ia.forEach(function (ta, ua) { var va = la(ua); (ra[va] = ra[va] || []).push(ta); });
var sa = [];
Object.keys(ra).forEach(function (ta) {
var ua = ra[ta], va = [];
ua.forEach(function (Ca) { va = va.concat(Ca.ws); });
va.sort(function (Ca, Da) { return Ca.y - Da.y || Ca.x0 - Da.x0; });
var wa = v(va, Math.max(1.5, fa * 0.3)), xa = wa.map(w).join(" ");
var ya = Math.min.apply(null, va.map(function (Ca) { return Ca.x0; })), za = Math.max.apply(null, va.map(function (Ca) { return Ca.x1; }));
var Aa = l(xa), Ba = z(Aa);
sa.push({ texto: m(xa), n: Aa, x0: ya, x1: za, c: (ya + za) / 2, campo: Ba.campo, rotulo: Ba.rotulo || null });
});
sa.sort(function (ta, ua) { return ta.x0 - ua.x0; });
return sa;
}
function B(ea) {
return ea.ws.every(function (fa) { return !/\d/.test(fa.t) || /^\(?%\)?$/.test(fa.t) || /^\(?R\$\)?$/.test(fa.t) || /^N[º°o]?$/i.test(fa.t) || /^BDI$/i.test(fa.t); });
}
function C(ea) {
return ea.ws.length <= 4 && ea.ws.every(function (fa) { return /^R\$$/.test(fa.t) || /^-?[\d.]+,\d+%?$/.test(fa.t) || /^[\d.,]+%$/.test(fa.t); });
}
function D(ea, fa) {
var ga, ha, ia = Math.max(9, fa * 2.2);
for (ga = 0; ga < ea.length; ga++) {
var ja = ea[ga], ka = null;
for (ha = 0; ha < ja.ws.length; ha++) if (x.test(l(ja.ws[ha].t))) { ka = ja.ws[ha]; break; }
if (!ka) continue;
var la = ga, ma = ga, na = [];
while (la > 0 && ea[la].y - ea[la - 1].y <= ia && B(ea[la - 1])) la--;
while (ma < ea.length - 1 && ea[ma + 1].y - ea[ma].y <= ia) {
var oa = ea[ma + 1];
if (oa.ws[0] && F.test(oa.ws[0].t) && oa.ws[0].x0 < ka.x1 + 3) break;
if (B(oa)) { ma++; continue; }
if (C(oa)) { na.push(oa); ma++; continue; }
break;
}
var pa = [], qa = ja.y, ra;
for (ra = la; ra <= ma; ra++) { pa = pa.concat(ea[ra].ws); if (ea[ra].y > qa) qa = ea[ra].y; }
var sa = A(pa, fa).filter(function (va) { return va.campo; });
var ta = {};
sa.forEach(function (va) { if (!ta[va.campo]) ta[va.campo] = va; });
var ua = ta.preco || ta.total;
if (ta.descricao && ta.quantidade && ua && sa.length >= 4) {
return { titulos: sa, campos: ta, yBase: ja.y, yFim: qa + Math.max(2, fa * 0.35), banda: pa };
}
}
return null;
}
function E(ea) { return ea.titulos.map(function (fa) { return fa.campo || "-"; }).join(","); }
var F = /^\d+(?:\.\d+)*\.?$/;
var G = /^(TOTAIS?|TOTAL|VALOR TOTAL|SOMA|SOMATORIO)( DO| DA| DE| DOS| DAS)? ?(GERAL|ORCAMENTO|OBRA|PLANILHA|CONTRATO|GLOBAL|ITENS|BDI)\b|^TOTAL GERAL|^TOTAL (COM|SEM) BDI|^TOTAL R\$|^PRECO TOTAL GERAL|^VALOR GLOBAL/;
var H = /(^|\b)(PAG|PAGINA|PAGE|FOLHA)\b\s*\d|\b\d+\s*(\/|DE)\s*\d+\s*$|WWW\.|HTTP|@|EMITIDO|IMPRESSO|GERADO EM|ASSINADO|CEP \d|^\d{2}\/\d{2}\/\d{4}$/;
function I(ea) {
var fa = [];
ea.ws.forEach(function (ga) { if (n(ga.t.replace(/^R\$/, "")) && /,\d{2}$/.test(ga.t)) fa.push(o(ga.t)); });
return fa;
}
function J(ea, fa, ga) {
var ha = ea.length, ia = fa.length, ja, ka, la, ma = 1e12, na = 16;
var oa = [], pa;
for (pa = 0; pa < ha; pa++) oa.push(-1);
if (!ha || !ia) return oa;
var qa = 4 * ga, ra = 3 * ga;
function sa(Ba, Ca, Da) {
var Ea = fa[Ba];
if (Da === Ca) return ra;
var Fa = ea[Ca], Ga = ea[Da - 1], Ha = Ea - Fa, Ia = Ga - Ea, Ja = Math.abs(Ha - Ia);
if (Ea < Fa) Ja += 2 * (Fa - Ea);
if (Ea > Ga) Ja += 2 * (Ea - Ga);
if (Math.abs(Ha) > 120 || Math.abs(Ia) > 120) Ja += ma / 100;
return Ja;
}
var ta = [], ua = [];
for (ja = 0; ja <= ia; ja++) { ta.push([]); ua.push([]); for (ka = 0; ka <= ha; ka++) { ta[ja].push(ma); ua[ja].push(-1); } }
for (ka = 0; ka <= ha; ka++) ta[0][ka] = qa * ka;
for (ja = 0; ja < ia; ja++) {
for (ka = 0; ka <= ha; ka++) {
if (ta[ja][ka] >= ma) continue;
for (la = ka; la <= Math.min(ha, ka + na); la++) {
var va = ta[ja][ka] + sa(ja, ka, la);
if (va < ta[ja + 1][la]) { ta[ja + 1][la] = va; ua[ja + 1][la] = ka; }
}
}
}
var wa = ma, xa = ha;
for (ka = 0; ka <= ha; ka++) { var ya = ta[ia][ka] + qa * (ha - ka); if (ya < wa) { wa = ya; xa = ka; } }
var za = xa;
for (ja = ia; ja >= 1; ja--) {
var Aa = ua[ja][za];
if (Aa < 0) break;
for (pa = Aa; pa < za; pa++) oa[pa] = ja - 1;
za = Aa;
}
return oa;
}
function K(ea, fa) {
var ga = fa.replace(/^R\$/, "");
if (ea === "quantidade" || ea === "preco" || ea === "total" || ea === "bdiValor") return ga === "" || /^-?[\d.,]+%?$/.test(ga) || /^[-–—]$/.test(ga);
if (ea === "unidade") return fa.length <= 7 && !/[,;()]/.test(fa);
return true;
}
function L(ea, fa, ga, ha) {
var ia = ea.palavras, ja = ea.hmed, ka = ea.linhas;
var la = fa ? fa.yFim : -1e9;
var ma = fa ? fa.titulos : ga.titulos;
var na = {};
ma.forEach(function (cb) { if (cb.campo && !na[cb.campo]) na[cb.campo] = cb; });
var oa = na.descricao;
if (!oa) return { fechou: false, anc: 0 };
var pa = ma.filter(function (cb) { return cb.c < oa.c && (cb.campo === "item" || cb.campo === "codigo" || cb.campo === "fonte"); });
var qa = ma.filter(function (cb) { return cb.c > oa.c && cb.x0 > oa.x0; });
var ra = qa.length ? qa[0] : null;
var sa = ea.altura, ta = sa - Math.max(28, sa * 0.06);
var ua = [];
ka.forEach(function (cb) {
if (cb.y <= la) return;
ua.push(cb);
});
ua = ua.filter(function (cb) {
var db = l(w(cb));
if (/\bITEM\b/.test(db) && /DESCRI|DISCRIMINA/.test(db) && /QUANT|QTD/.test(db)) return false;
return true;
});
var va = ra ? ra.x0 - 2 : 1e9;
var wa = pa.length ? Math.max.apply(null, pa.map(function (cb) { return cb.x1; })) : oa.x0 - 20;
var xa = [];
ua.forEach(function (cb) {
var db = true, eb = 1e9;
cb.ws.forEach(function (fb) {
if (fb.x0 >= va - 6) db = false;
if (fb.x0 < wa - 1 && (fb.x0 < oa.x0 - 40 || F.test(fb.t))) db = false;
if (fb.x0 < eb) eb = fb.x0;
});
if (db && cb.ws.length && cb.y < ta) xa.push({ L: cb, x0: eb, x1: cb.ws[cb.ws.length - 1].x1 });
});
var ya = null, za = null;
if (xa.length >= 3) {
var Aa = {};
xa.forEach(function (cb) { var db = Math.round(cb.x0); Aa[db] = (Aa[db] || 0) + 1; });
var Ba = null;
Object.keys(Aa).forEach(function (cb) { if (Ba === null || Aa[cb] > Aa[Ba] || (Aa[cb] === Aa[Ba] && +cb < +Ba)) Ba = cb; });
if (Aa[Ba] >= 3) {
ya = +Ba;
var Ca = xa.filter(function (cb) { return Math.abs(cb.x0 - ya) <= 1.5; }).map(function (cb) { return cb.x1; });
za = Math.max.apply(null, Ca);
}
}
if (ya === null) {
ya = pa.length ? Math.min(oa.x0, wa + 1.5) : oa.x0 - 2;
if (ga.descLeft != null && !fa) ya = ga.descLeft;
}
var Da;
if (ra) {
if (za != null && za + 2 < ra.x0) Da = (za + ra.x0) / 2;
else Da = ra.x0 - 2;
} else Da = 1e9;
ga.descLeft = ya;
function Ea(cb) {
if (cb.x0 < ya - 2) {
if (!pa.length) return null;
var db = null, eb = 1e9, fb = (cb.x0 + cb.x1) / 2;
pa.forEach(function (jb) { var kb = Math.abs(fb - jb.c); if (kb < eb) { eb = kb; db = jb; } });
return db.campo;
}
if (cb.x0 < Da) return "descricao";
var gb = null, hb = 1e9, ib = (cb.x0 + cb.x1) / 2;
qa.forEach(function (jb) { var kb = Math.abs(ib - jb.c); if (kb < hb) { hb = kb; gb = jb; } });
if (!gb) return null;
if (!K(gb.campo, cb.t)) return "descricao";
return "col:" + ma.indexOf(gb);
}
var Fa = [], Ga = null, Ha;
for (Ha = 0; Ha < ua.length; Ha++) {
var Ia = ua[Ha];
var Ja = l(w(Ia));
if (Ia.y > ta && H.test(w(Ia)) && !Ia.ws.some(function (cb) { return F.test(cb.t) && Ea(cb) === "item"; })) { Ia.descartada = "rodape"; continue; }
var Ka = Ia.ws[0] ? l(Ia.ws[0].t) : "";
var La = Ia.ws.some(function (cb) { return F.test(cb.t) && Ea(cb) === "item"; });
if (Ga) {
if (!La && /^(TOTAL|TOTAIS|VALOR TOTAL|SOMA)\b/.test(Ja)) { Ga.todos.push({ v: I(Ia), n: Ja }); }
Ia.descartada = "depois do total";
continue;
}
if (!La && (G.test(Ja) || (/^(TOTAL|VALOR)$/.test(Ka) && /GERAL|ORCAMENTO|OBRA/.test(Ja)))) {
Ga = { linha: Ia, valores: I(Ia), n: Ja, todos: [{ v: I(Ia), n: Ja }] };
Ia.descartada = "total";
continue;
}
if (!La && (Ka === "TOTAL" || Ka === "SUBTOTAL" || Ka === "SUB")) {
if (/^TOTAL (SEM|COM|DO|DA) ?(BDI|ORCAMENTO)?/.test(Ja) && Ia.y > (Fa.length ? Fa[Fa.length - 1].w.y : -1)) {
Ga = { linha: Ia, valores: I(Ia), n: Ja, todos: [{ v: I(Ia), n: Ja }] };
Ia.descartada = "total";
continue;
}
Ia.descartada = "subtotal"; continue;
}
Ia.ws.forEach(function (cb) {
if (F.test(cb.t) && Ea(cb) === "item") Fa.push({ w: cb, L: Ia, idx: Ha });
});
}
var Ma = ua.filter(function (cb) { return !cb.descartada; });
Ma = ua.filter(function (cb) { return !cb.descartada; });
var Na = [];
var Oa = Fa.length ? Fa[0].w.y : 1e9;
Ma.forEach(function (cb) {
if (cb.y >= Oa - 1) return;
var db = I(cb);
var eb = cb.ws.every(function (fb) { return /^R\$$/.test(fb.t) || n(fb.t) || /^[\d.,]+%$/.test(fb.t); });
if (db.length === 1 && eb) Na.push(db[0]);
});
var Pa = [];
if (fa) {
fa.banda.forEach(function (cb) { if (n(cb.t) && /,\d{2}$/.test(cb.t) && cb.t.indexOf(".") > -1) Pa.push(o(cb.t)); });
}
ha.soltos = (ha.soltos || []).concat(Na);
ha.topo = (ha.topo || []).concat(Pa);
if (!Fa.length) return { fechou: !!Ga, anc: 0, marcador: Ga, ancoras: Fa };
Fa.sort(function (cb, db) { return cb.w.y - db.w.y; });
var Qa = [], Ra;
for (Ra = 0; Ra < Fa.length - 1; Ra++) Qa.push(Fa[Ra + 1].w.y - Fa[Ra].w.y);
var Sa = r(Qa) || 14;
var Ta = Fa.map(function () { return {}; });
var Ua = [];
var Va = [];
Ma.forEach(function (cb) {
var db = [], eb = [];
cb.ws.forEach(function (fb) {
var gb = Ea(fb);
if (gb === "descricao") db.push(fb); else eb.push({ w: fb, campo: gb });
});
if (db.length) Ua.push({ y: Wa(db.map(function (fb) { return fb.y; })), ws: db, L: cb });
eb.forEach(function (fb) {
if (!fb.campo) { Va.push({ w: fb.w, L: cb, motivo: "fora das colunas" }); return; }
var gb = -1, hb = 1e9;
Fa.forEach(function (kb, lb) { var mb = Math.abs(kb.w.y - fb.w.y); if (mb < hb) { hb = mb; gb = lb; } });
var ib = Math.min(9, Math.max(4.5, 0.55 * Xa(Fa, gb)));
if (gb < 0 || hb > ib) { Va.push({ w: fb.w, L: cb, motivo: "sem item" }); return; }
var jb = Ta[gb];
(jb[fb.campo] = jb[fb.campo] || []).push(fb.w);
});
});
function Wa(cb) { return r(cb); }
function Xa(cb, db) {
var eb = 1e9;
if (db > 0) eb = Math.min(eb, cb[db].w.y - cb[db - 1].w.y);
if (db < cb.length - 1) eb = Math.min(eb, cb[db + 1].w.y - cb[db].w.y);
return eb === 1e9 ? 30 : eb;
}
var Ya = Fa.map(function (cb, db) {
var eb = [cb.w.y];
Object.keys(Ta[db]).forEach(function (fb) { Ta[db][fb].forEach(function (gb) { eb.push(gb.y); }); });
return r(eb);
});
Ua.sort(function (cb, db) { return cb.y - db.y; });
var Za = [];
for (Ra = 1; Ra < Ua.length; Ra++) { var _a = Ua[Ra].y - Ua[Ra - 1].y; if (_a > 1) Za.push(_a); }
var $a = r(Za.filter(function (cb) { return cb < 20; })) || (ja * 1.25) || 9;
var ab = J(Ua.map(function (cb) { return cb.y; }), Ya, $a);
Ua.forEach(function (cb, db) {
if (ab[db] >= 0) return;
cb.ws.forEach(function (eb) { Va.push({ w: eb, L: cb.L, motivo: "sem item" }); });
});
var bb = Fa.map(function (cb, db) {
var eb = Ta[db], fb = {}, gb = [];
Object.keys(eb).forEach(function (ib) {
var jb = eb[ib].slice().sort(function (kb, lb) { return kb.y - lb.y || kb.x0 - lb.x0; });
fb[ib] = jb.map(function (kb) { return kb.t; }).join(" ");
fb[ib + "#ws"] = jb;
});
var hb = [];
Ua.forEach(function (ib, jb) { if (ab[jb] === db) hb.push(ib.ws.map(function (kb) { return kb.t; }).join(" ")); });
return { ancora: cb, i: db, cel: fb, descricao: m(hb.join(" ")), nLinhasDesc: hb.length, pagina: ea.numero,
linhaNum: cb.idx + 1, y: cb.w.y, colunaDe: function (ib) { return ib; } };
});
return { fechou: !!Ga, marcador: Ga, linhasLidas: bb, sobras: Va, titulos: ma, anc: Fa.length, corpoY0: Ma.length ? Ma[0].y : 0,
ancorasY: [Fa[0].w.y, Fa[Fa.length - 1].w.y] };
}
function M(ea, fa) { return ea.cel[fa] != null ? ea.cel[fa] : ""; }
function N(ea) {
var fa = m(ea);
var ga = /^(.+?)\s*-\s*([^\W\d_][^\W\d_ ]*(?: [^\W\d_][^\W\d_]*){0,2})\s*-?\s*(\d{2}\/\d{4})\s*$/.exec(fa);
if (!ga) return { codigo: fa, fonte: null };
return { codigo: ga[1].replace(/^[\s-]+|[\s-]+$/g, ""), fonte: ga[2] };
}
function O(ea) {
var fa = l(ea), ga;
if (!fa) return null;
for (ga = 0; ga < j.length; ga++) if (new RegExp("(^| )" + j[ga] + "( |$)").test(fa)) return j[ga];
if (/PROPRI|COTAC|COMPOSIC|ANALISE DE PRECO|MERCADO/.test(fa)) return "PROPRIA";
return null;
}
function P(ea) {
var fa = l(ea);
if (!fa) return null;
var ga = O(ea);
if (ga === "PROPRIA") return "PROPRIA";
return m(ea).toUpperCase();
}
function Q(ea) {
var fa = { unidade: null, quantidade: null, preco: [], total: [], bdiValor: null }, ga;
ea.forEach(function (ja, ka) {
var la = "col:" + ka;
if (ja.campo === "unidade" && !fa.unidade) fa.unidade = la;
else if (ja.campo === "quantidade" && !fa.quantidade) fa.quantidade = la;
else if (ja.campo === "preco") fa.preco.push({ chave: la, rotulo: ja.rotulo });
else if (ja.campo === "total") fa.total.push({ chave: la, rotulo: ja.rotulo });
else if (ja.campo === "bdiValor" && !fa.bdiValor) fa.bdiValor = la;
});
function ha(ja) {
var ka = null, la = null;
ja.forEach(function (na) { if (na.rotulo === "com" && !ka) ka = na.chave; else if (na.rotulo === "sem" && !la) la = na.chave; });
var ma = ja.filter(function (na) { return na.chave !== ka && na.chave !== la; });
if (ja.length >= 2) {
ma.forEach(function (na, oa) {
if (ka && !la) la = na.chave;
else if (la && !ka) ka = na.chave;
else if (!ka && !la) { if (oa === 0) la = na.chave; else if (!ka) ka = na.chave; }
});
}
return { com: ka, sem: la };
}
fa.pPreco = ha(fa.preco); fa.pTotal = ha(fa.total);
if (ia(fa.preco) && !fa.pPreco.com && !fa.pPreco.sem) fa.pPreco.sem = fa.preco[0].chave;
if (ia(fa.total) && !fa.pTotal.com && !fa.pTotal.sem) fa.pTotal.com = fa.total[0].chave;
return fa;
function ia(ja) { return ja.length === 1; }
}
function R(ea) {
if (ea == null || ea === "") return null;
var fa = String(ea).replace(/R\$/g, " ").split(/\s+/).filter(Boolean);
if (!fa.length) return null;
if (fa.every(function (ga) { return /^[\d.,]+$/.test(ga); })) return o(fa.join(""));
return o(fa.join(" ").replace(/\s+/g, ""));
}
function S(ea, fa) {
var ga = M(ea, "item"), ha = M(ea, "codigo"), ia = M(ea, "fonte");
var ja = { item: m(ga).replace(/\.$/, ""), codigo: null, fonte: null, descricao: ea.descricao, unidade: null, quantidade: null,
precoUnit: null, precoUnitSemBdi: null, total: null, totalSemBdi: null, pagina: ea.pagina, linha: ea.linhaNum, avisos: [] };
if (ha) {
if (!ia) { var ka = N(ha); ja.codigo = ka.codigo || null; if (ka.fonte) ja.fonte = P(ka.fonte); }
else ja.codigo = m(ha);
}
if (ia) ja.fonte = P(ia);
ja.fonteBase = ja.fonte ? (O(ja.fonte) || null) : null;
if (fa.unidade) ja.unidade = m(M(ea, fa.unidade)) || null;
var la = fa.quantidade ? M(ea, fa.quantidade) : "";
if (la) ja.quantidade = R(la);
ja.qtdTexto = la || null;
var ma = fa.pPreco.com ? R(M(ea, fa.pPreco.com)) : null;
var na = fa.pPreco.sem ? R(M(ea, fa.pPreco.sem)) : null;
var oa = fa.pTotal.com ? R(M(ea, fa.pTotal.com)) : null;
var pa = fa.pTotal.sem ? R(M(ea, fa.pTotal.sem)) : null;
var qa = fa.bdiValor ? R(M(ea, fa.bdiValor)) : null;
if (ma == null && na != null && qa != null && ja.quantidade != null) {
var ra = oa != null ? oa : pa;
if (ra != null) {
if (Math.abs((na + qa) * ja.quantidade - ra) <= 0.005 * Math.abs(ja.quantidade) + 0.011) ma = q(na + qa);
else if (Math.abs(na * ja.quantidade + qa - ra) <= 0.011) ma = q(ja.quantidade ? (na * ja.quantidade + qa) / ja.quantidade : na + qa);
}
}
ja.precoUnit = ma != null ? ma : na;
ja.precoUnitSemBdi = na != null ? na : (fa.pPreco.com ? null : ma);
ja.total = oa != null ? oa : pa;
ja.totalSemBdi = pa;
return ja;
}
function T(ea) { return String(ea).replace(/(\.0+)+$/, ""); }
function U(ea) { return String(ea).split(".").filter(Boolean).length; }
function V(ea) { return String(ea).split(".").filter(Boolean).map(function (fa) { return parseInt(fa, 10); }); }
function W(ea, fa) {
var ga = [], ha = [], ia = [], ja = { titulos: null, descLeft: null }, ka = { soltos: [], topo: [] }, la = null;
var ma = [], na = [], oa = [], pa = [], qa = 0, ra = false, sa = null, ta = null;
var ua = [];
ea.forEach(function (ya, za) {
if (ra) return;
var Aa = fa[za];
if (Aa) { ja.titulos = Aa.titulos; ta = ta || Aa.titulos; }
if (!ja.titulos) return;
var Ba = L(ya, Aa, ja, ka);
pa.push(ya.numero);
if (Ba.marcador) {
la = Ba.marcador;
ra = true;
}
if (!Ba.linhasLidas) return;
var Ca = Q(Ba.titulos);
sa = sa || Ca;
Ba.linhasLidas.forEach(function (Da) { ua.push({ ll: Da, mapa: Ca }); });
Ba.sobras.forEach(function (Da) {
var Ea = Da.w.y >= Ba.ancorasY[0] - 2 && Da.w.y <= Ba.ancorasY[1] + 2;
(Ea ? ma : na).push({ t: Da.w.t, pagina: ya.numero, y: Da.w.y, motivo: Da.motivo, linha: Da.L ? w(Da.L) : "" });
});
});
var va = [];
ua.forEach(function (ya) {
var za = S(ya.ll, ya.mapa);
var Aa = !!za.unidade, Ba = za.precoUnit != null || za.total != null || za.precoUnitSemBdi != null;
var Ca = !!za.descricao;
if (za.quantidade != null && (Aa || Ba) && Ca) {
za.tipo = "item";
za.etapaDe = oa.length ? oa[oa.length - 1].item : null;
if (za.quantidade === 0) za.avisos.push("quantidade zero");
if (!za.codigo && !Aa) za.avisos.push("sem código");
ga.push(za);
} else if (za.quantidade == null && !Aa && Ca && !za.qtdTexto) {
za.tipo = "etapa";
var Da = U(za.item);
while (oa.length && U(oa[oa.length - 1].item) >= Da) oa.pop();
oa.push(za);
ha.push({ item: za.item, titulo: za.descricao, total: za.total != null ? za.total : za.totalSemBdi, pagina: za.pagina, linha: za.linha, _totalSem: za.totalSemBdi, _valor: za.total });
} else {
var Ea;
if (za.qtdTexto && za.quantidade == null) Ea = "a quantidade \"" + za.qtdTexto + "\" não é um número";
else if (za.quantidade == null && (Aa || Ba)) Ea = "não tem quantidade numérica";
else if (!Ca) Ea = "não tem descrição";
else Ea = "não deu para classificar";
va.push("Linha " + za.item + " (pág. " + za.pagina + "): " + Ea + " — não entrou como item.");
}
});
var wa = [];
if (la) {
la.todos.slice().reverse().forEach(function (ya) {
if (ya.v.length) wa.push({ v: Math.max.apply(null, ya.v), de: "fechamento", n: ya.n });
});
}
var xa = {};
(ka.soltos || []).forEach(function (ya) { if (!xa["s" + ya]) { xa["s" + ya] = 1; wa.push({ v: ya, de: "abaixo do cabeçalho" }); } });
(ka.topo || []).forEach(function (ya) { if (!xa["s" + ya]) { xa["s" + ya] = 1; wa.push({ v: ya, de: "alto do cabeçalho" }); } });
return { itens: ga, etapas: ha, duvidosas: va, candidatos: wa, sobrasMeio: ma, sobrasFim: na,
paginas: pa, titulos: ta, mapa: sa, fechou: ra };
}
function X(ea) { return Math.max(c, d * ea + 0.01); }
function Y(ea) {
var fa = ea.itens, ga = ea.etapas, ha = [], ia = [];
function ja(Pa, Qa, Ra, Sa, Ta) { var Ua = { codigo: Pa, ok: !!Qa, peso: i[Pa], detalhe: Ra, fracao: Sa == null ? null : Sa, aplica: Ta !== false }; ia.push(Ua); return Ua; }
if (!fa.length) return { nota: 0, ok: false, motivos: ["Nenhum item foi lido."].concat(ea.duvidosas.slice(0, 5)), checagens: [], soma: 0, tolerancia: c, totalImpresso: null };
function ka(Pa) { return Pa.total != null ? Pa.total : (Pa.quantidade != null && Pa.precoUnit != null ? q(Pa.quantidade * Pa.precoUnit) : 0); }
var la = q(fa.reduce(function (Pa, Qa) { return Pa + ka(Qa); }, 0));
var ma = X(fa.length);
var na = null, oa = null, pa = false;
ea.candidatos = ea.candidatos.filter(function (Pa) { return Pa.v > 0; });
ea.candidatos.forEach(function (Pa) { if (!pa && Math.abs(la - Pa.v) <= ma) { na = Pa.v; oa = Pa.de; pa = true; } });
if (!pa && ea.candidatos.length) { na = ea.candidatos[0].v; oa = ea.candidatos[0].de; }
if (na != null) {
ja("total_impresso", pa, pa ? ("A soma dos itens (" + p(la) + ") bate com o total impresso (" + p(na) + ").")
: ("A soma dos itens (" + p(la) + ") NÃO bate com o total impresso (" + p(na) + "), diferença de " + p(Math.abs(la - na)) + ": pode faltar item ou página."));
if (!pa) ha.push("A soma dos itens (" + p(la) + ") não bate com o total impresso na planilha (" + p(na) + "): pode faltar item, página ou haver linha lida errada.");
} else ja("total_impresso", false, "A planilha não traz um total para comparar.", null, false);
var qa = 0, ra = 0, sa = [];
ga.forEach(function (Pa) {
var Qa = Pa._valor != null ? Pa._valor : Pa.total;
if (Qa == null || Qa <= 0) return;
var Ra = T(Pa.item) + ".", Sa = fa.filter(function (Ua) { return Ua.item.indexOf(Ra) === 0; });
if (!Sa.length) return;
qa++;
var Ta = q(Sa.reduce(function (Ua, Va) { return Ua + ka(Va); }, 0));
if (Math.abs(Ta - Qa) <= X(Sa.length)) ra++;
else if (sa.length < 3) sa.push("etapa " + Pa.item + ": os itens somam " + p(Ta) + " e a etapa diz " + p(Qa));
});
var ta = null;
if (qa) {
var ua = ra / qa;
ta = (ua >= 1 && qa >= 2) || (qa < 2 && ua >= 1);
ja("etapas", ua >= e, ra + " de " + qa + " etapas batem com a soma dos seus itens" + (sa.length ? " (" + sa.join("; ") + ")" : "") + ".", ua);
if (ua < e) ha.push(sa.length ? "Subtotal de etapa não bate: " + sa.join("; ") + "." : "Subtotais de etapa não batem com os itens.");
} else ja("etapas", false, "Nenhuma etapa traz total para conferir.", null, false);
var va = 0, wa = 0, xa = 0, ya = [];
fa.forEach(function (Pa) {
var Qa = Pa.quantidade, Ra = Pa.total, Sa = [Pa.precoUnit, Pa.precoUnitSemBdi].filter(function (Ua) { return Ua != null && Ua > 0; });
if (!Qa || Ra == null || !Sa.length) return;
va++;
var Ta = 0.005 * Math.abs(Qa) + 0.011;
if (Sa.some(function (Ua) { return Math.abs(Qa * Ua - Ra) <= Ta; })) wa++;
else {
Pa.avisos.push("quantidade × unitário não fecha com o total");
if (ya.length < 3) ya.push(Pa.item);
if (Sa.some(function (Ua) { var Va = Ra ? Qa * Ua / Ra : 0; return (Va > 0.0009 && Va < 0.0011) || (Va > 900 && Va < 1100); })) xa++;
}
});
if (va) {
var za = wa / va;
ja("linhas", za >= e, wa + " de " + va + " linhas têm quantidade × unitário igual ao total" + (ya.length ? " (conferir itens " + ya.join(", ") + ")" : "") + ".", za);
if (ya.length) ha.push("Linhas em que quantidade × unitário não fecha com o total: itens " + ya.join(", ") + (xa ? " (diferença de 1000 vezes: ponto de milhar lido errado?)" : "") + ".");
} else ja("linhas", false, "Os itens não trazem quantidade, unitário e total juntos.", null, false);
var Aa = fa.filter(function (Pa) { return Pa.unidade && Pa.quantidade != null && Pa.quantidade > 0 && Pa.descricao; }).length;
var Ba = Aa / fa.length;
ja("completos", Ba >= 0.95, Aa + " de " + fa.length + " itens têm unidade, quantidade e descrição.", Ba);
if (Ba < 0.95) ha.push((fa.length - Aa) + " item(ns) sem unidade, quantidade ou descrição.");
var Ca = [], Da = {};
var Ea = [];
fa.forEach(function (Pa) { Ea.push(Pa.item); });
ga.forEach(function (Pa) { Ea.push(Pa.item); });
Ea.forEach(function (Pa) {
var Qa = T(Pa).split("."), Ra = parseInt(Qa.pop(), 10), Sa = Qa.join(".");
(Da[Sa] = Da[Sa] || []).push(Ra);
});
Object.keys(Da).forEach(function (Pa) {
var Qa = Da[Pa].slice().sort(function (Sa, Ta) { return Sa - Ta; }), Ra;
for (Ra = 1; Ra < Qa.length; Ra++) {
if (Qa[Ra] === Qa[Ra - 1]) { Ca.push("número " + (Pa ? Pa + "." : "") + Qa[Ra] + " repetido"); }
else if (Qa[Ra] - Qa[Ra - 1] > 1) Ca.push("falta " + (Pa ? Pa + "." : "") + (Qa[Ra - 1] + 1) + (Qa[Ra] - Qa[Ra - 1] > 2 ? " até " + (Pa ? Pa + "." : "") + (Qa[Ra] - 1) : ""));
}
});
ja("sequencia", Ca.length === 0, Ca.length ? ("Numeração com salto: " + Ca.slice(0, 4).join("; ") + (Ca.length > 4 ? " (e mais " + (Ca.length - 4) + ")" : "") + ".") : "Os números dos itens seguem sem salto.");
if (Ca.length) ha.push("A numeração dos itens tem salto: " + Ca.slice(0, 4).join("; ") + (Ca.length > 4 ? " (e mais " + (Ca.length - 4) + ")" : "") + ". Pode ter ficado item de fora.");
var Fa = ea.sobrasMeio;
ja("sobras", Fa.length === 0, Fa.length ? (Fa.length + " palavra(s) dentro da tabela ficaram sem item: " + Fa.slice(0, 6).map(function (Pa) { return "\"" + Pa.t + "\" (pág. " + Pa.pagina + ")"; }).join(", ") + ".") : "Todas as palavras da tabela foram para algum item.");
if (Fa.length) ha.push(Fa.length + " palavra(s) dentro da tabela ficaram sem item (texto possivelmente cortado): " + Fa.slice(0, 6).map(function (Pa) { return "\"" + Pa.t + "\" (pág. " + Pa.pagina + ")"; }).join(", ") + ".");
ea.duvidosas.forEach(function (Pa) { ha.push(Pa); });
var Ga = ia.filter(function (Pa) { return Pa.aplica; }), Ha = 0, Ia = 0;
Ga.forEach(function (Pa) { Ia += Pa.peso; Ha += Pa.peso * (Pa.fracao != null ? Pa.fracao : (Pa.ok ? 1 : 0)); });
var Ja = Ia ? Math.round(100 * Ha / Ia) : 0;
var Ka = ia.some(function (Pa) { return Pa.aplica && (Pa.codigo === "total_impresso" || Pa.codigo === "etapas"); });
if (!Ka) {
Ja = Math.min(Ja, f);
ha.push(la === 0 ? "A planilha não traz preços (modelo para o licitante preencher): li os itens e as quantidades, mas não há valor para conferir."
: "Não há como provar a soma: a planilha não traz total nem subtotal de etapa. Confira os valores à mão.");
}
var La = ia.filter(function (Pa) { return Pa.codigo === "total_impresso" && Pa.aplica; })[0];
if (La && !La.ok) Ja = Math.min(Ja, b - 1);
var Ma;
if (La) Ma = Ja >= b && La.ok;
else Ma = Ja >= b && ta === true && qa >= 2 && ra === qa;
if (!La && Ma) ha.push("A planilha não traz total impresso; a leitura vale porque todos os subtotais de etapa fecham com os itens.");
var Na = fa.filter(function (Pa) { return Pa.precoUnitSemBdi != null && Pa.quantidade != null; });
var Oa = Na.length === fa.length ? q(Na.reduce(function (Pa, Qa) { return Pa + Qa.quantidade * Qa.precoUnitSemBdi; }, 0)) : null;
return { nota: Ja, ok: Ma, motivos: Z(ha), checagens: ia, soma: la, somaSemBdi: Oa, tolerancia: ma, totalImpresso: na, origemTotal: oa };
}
function Z(ea) { var fa = {}, ga = []; ea.forEach(function (ha) { if (!fa[ha]) { fa[ha] = 1; ga.push(ha); } }); return ga; }
function _(ea, fa) {
fa = fa || {};
var ga = ea.map(function (qa) {
var ra = qa.palavras || [];
var sa = ra.map(function (ua) { return ua.h; });
var ta = r(sa) || 8;
return { numero: qa.numero, largura: qa.largura, altura: qa.altura, palavras: ra, hmed: ta, linhas: v(ra, Math.max(1.2, ta * 0.3)) };
});
var ha = ga.map(function (qa) { return qa.palavras.length >= 25 ? D(qa.linhas, qa.hmed) : null; });
var ia = [], ja = null, ka;
function la(qa) {
var ra = 0, sa = 0;
qa.linhas.forEach(function (ta) {
if (ta.ws.length && F.test(ta.ws[0].t) && ta.ws[0].x0 < qa.largura * 0.3) ra++;
if (I(ta).length) sa++;
});
return ra >= 3 && sa >= 3;
}
for (ka = 0; ka < ga.length; ka++) {
var ma = ha[ka];
if (ma) {
var na = E(ma);
if (ja && ja.sig === na && ja.ultimo === ka - 1 && !ja.fechado) { ja.idx.push(ka); ja.ultimo = ka; }
else { ja = { sig: na, idx: [ka], ultimo: ka, fechado: false }; ia.push(ja); }
} else if (ja && ja.ultimo === ka - 1 && la(ga[ka])) { ja.idx.push(ka); ja.ultimo = ka; }
}
var oa = null, pa = [];
ia.forEach(function (qa) {
var ra = qa.idx.map(function (wa) { return ga[wa]; }), sa = qa.idx.map(function (wa) { return ha[wa]; });
var ta = W(ra, sa);
if (!ta.itens.length) return;
var ua = Y(ta);
var va = { bloco: ta, conf: ua, pontos: (ua.ok ? 1000 : 0) + ua.nota * 5 + Math.min(ta.itens.length, 400) / 400 };
pa.push(va);
if (!oa || va.pontos > oa.pontos) oa = va;
});
if (!oa) {
return { itens: [], etapas: [], totalImpresso: null,
conferencia: { nota: 0, ok: false, motivos: [ia.length ? "Achei uma tabela, mas nenhum item com número, descrição e quantidade foi lido." : "Não achei a planilha orçamentária neste PDF (nenhuma página com cabeçalho de colunas ITEM / DESCRIÇÃO / QUANTIDADE / PREÇO)."], checagens: [], soma: 0 },
paginas: [], fontes: [], bdi: null };
}
return $(oa, pa, fa);
}
function $(ea, fa, ga) {
var ha = ea.bloco, ia = ea.conf;
var ja = ha.itens.map(function (la) {
var ma = { item: la.item, codigo: la.codigo, fonte: la.fonte, descricao: la.descricao, unidade: la.unidade, quantidade: la.quantidade,
precoUnit: la.precoUnit, total: la.total, pagina: la.pagina, linha: la.linha, etapa: la.etapaDe };
if (la.fonteBase && la.fonteBase !== la.fonte) ma.fonteBase = la.fonteBase;
if (la.precoUnitSemBdi != null && la.precoUnitSemBdi !== la.precoUnit) ma.precoUnitSemBdi = la.precoUnitSemBdi;
if (la.avisos && la.avisos.length) { ma.duvidoso = true; ma.avisos = la.avisos.slice(); }
return ma;
});
var ka = {};
ja.forEach(function (la) { if (la.fonte) ka[la.fonte] = (ka[la.fonte] || 0) + 1; });
return { itens: ja, etapas: ha.etapas.map(function (la) { return { item: la.item, titulo: la.titulo, total: la.total != null ? la.total : null, pagina: la.pagina }; }),
totalImpresso: ia.totalImpresso != null ? ia.totalImpresso : null,
conferencia: { nota: ia.nota, ok: ia.ok, motivos: ia.motivos, checagens: ia.checagens, soma: ia.soma, somaSemBdi: ia.somaSemBdi, tolerancia: ia.tolerancia },
paginas: ha.paginas, fontes: Object.keys(ka), blocosLidos: fa.length };
}
function aa(ea) {
if (ea && ea.pdfjs) return Promise.resolve(ea.pdfjs);
if (a.pdfjsLib && a.pdfjsLib.getDocument) {
try { if (!a.pdfjsLib.GlobalWorkerOptions.workerSrc) a.pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("js/vendor/pdfjs/pdf.worker.min.mjs", a.document.baseURI).href; } catch (fa) {}
return Promise.resolve(a.pdfjsLib);
}
if (a.Gestao && a.Gestao._pdfLib) return Promise.resolve(a.Gestao._pdfLib);
return new Promise(function (fa, ga) {
try {
var ha = a.document.baseURI;
import(new URL("js/vendor/pdfjs/pdf.min.mjs", ha).href).then(function (ia) {
try { ia.GlobalWorkerOptions.workerSrc = new URL("js/vendor/pdfjs/pdf.worker.min.mjs", ha).href; } catch (ja) {}
if (a.Gestao) a.Gestao._pdfLib = ia;
fa(ia);
})["catch"](function () { ga(new Error("Não carreguei o leitor de PDF local (js/vendor/pdfjs). Reinstale o programa.")); });
} catch (ia) { ga(new Error("Este navegador não carrega o leitor de PDF.")); }
});
}
function ba(ea, fa) {
var ga = [], ha;
if (!fa) { for (ha = 1; ha <= Math.min(ea, g); ha++) ga.push(ha); return ga; }
if (fa.length === 2 && typeof fa[0] === "number" && fa.rangeDe !== false && !fa.lista) {
for (ha = Math.max(1, fa[0]); ha <= Math.min(ea, fa[1], g); ha++) ga.push(ha);
return ga;
}
return fa.filter(function (ia) { return ia >= 1 && ia <= ea; }).slice(0, g);
}
function ca(ea, fa, ga) {
ga = ga || {};
return ea.getDocument({ data: new Uint8Array(fa), useWorkerFetch: false, isEvalSupported: false, disableFontFace: true, verbosity: 0 }).promise.then(function (ha) {
var ia = ba(ha.numPages, ga.paginas), ja = [], ka = 0;
function la() {
if (ka >= ia.length) { try { ha.destroy(); } catch (na) {} return Promise.resolve({ paginas: ja, total: ha.numPages }); }
var ma = ia[ka++];
return ha.getPage(ma).then(function (na) {
var oa = na.getViewport({ scale: 1 });
return na.getTextContent().then(function (pa) {
var qa = s(pa.items, oa.transform), ra = t(qa), sa = u(ra.ps);
var ta = oa.width, ua = oa.height;
if (ra.giro === 90 || ra.giro === 270) { var va = ta; ta = ua; ua = va; }
if (ra.giro) {
var wa = 1e9, xa = 1e9;
sa.forEach(function (ya) { if (ya.x0 < wa) wa = ya.x0; if (ya.y < xa) xa = ya.y; });
sa.forEach(function (ya) { ya.x0 -= wa; ya.x1 -= wa; ya.y -= xa; });
}
ja.push({ numero: ma, largura: ta, altura: ua, palavras: sa, giro: ra.giro });
try { na.cleanup(); } catch (ya) {}
if (ga.onProgresso && (ja.length % 10 === 0)) { try { ga.onProgresso(ja.length, ia.length); } catch (ya) {} }
return null;
});
}).then(la);
}
return la();
});
}
var da = {
NOTA_MINIMA: b,
TOLERANCIA: { base: c, porLinha: d },
ler: function (ea, fa) {
fa = fa || {};
var ga = fa.nome || "";
var ha = fa.paginas || null;
if (ha && !Array.isArray(ha) && ha.lista) { ha = ha.lista.slice(); ha.lista = true; }
return aa(fa).then(function (ia) {
return ca(ia, ea, { paginas: ha, onProgresso: fa.onProgresso });
}).then(function (ia) {
var ja = _(ia.paginas, fa);
ja.nome = ga; ja.totalPaginasPdf = ia.total;
return ja;
});
},
lerPaginas: _,
paraMatriz: function (ea, fa) {
fa = fa || {};
var ga = [["Item", "Código", "Fonte", "Descrição", "Und", "Quantidade", "Preço unitário", "Total"]];
var ha = {};
ea.etapas.forEach(function (na) { ha[na.item] = na; });
var ia = {};
var ja = [];
ea.etapas.forEach(function (na) { ja.push({ pg: na.pagina, tipo: "e", e: na }); });
var ka = [], la = {};
var ma = ea.etapas.map(function (na) { return { n: na.item, etapa: true, e: na }; }).concat(ea.itens.map(function (na) { return { n: na.item, etapa: false, it: na }; }));
ma.sort(function (na, oa) {
var pa = V(na.n), qa = V(oa.n), ra;
for (ra = 0; ra < Math.max(pa.length, qa.length); ra++) { var sa = pa[ra] === undefined ? -1 : pa[ra], ta = qa[ra] === undefined ? -1 : qa[ra]; if (sa !== ta) return sa - ta; }
return na.etapa ? -1 : 1;
});
ma.forEach(function (na) {
if (na.etapa) ga.push([na.e.item, "", "", na.e.titulo, "", "", "", ""]);
else {
var oa = na.it, pa = (fa.semBdi && oa.precoUnitSemBdi != null) ? oa.precoUnitSemBdi : oa.precoUnit;
ga.push([oa.item, oa.codigo || "", oa.fonteBase || oa.fonte || "", oa.descricao, oa.unidade || "", oa.quantidade, pa != null ? pa : "", oa.total != null ? oa.total : ""]);
}
});
return ga;
},
resumoConferencia: function (ea) {
var fa = ea.conferencia, ga = ea.itens.length;
var ha = (fa.ok ? "Conferido" : "NÃO conferido") + " (nota " + fa.nota + "/100) — " + ga + " item(ns), " + ea.etapas.length + " etapa(s)";
if (ea.totalImpresso != null) ha += ", total impresso " + p(ea.totalImpresso) + " × soma lida " + p(fa.soma);
return ha + ".";
},
_norm: l, _numeroBR: o, _moeda: p, _palavrasDaPagina: s, _endireitar: t, _finalizar: u,
_extrairPaginas: ca, _acharCabecalho: D, _agruparLinhas: v, _tolerancia: X
};
a.PlanilhaPDF = da;
if (typeof module !== "undefined" && module.exports) module.exports = da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
