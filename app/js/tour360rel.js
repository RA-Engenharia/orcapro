/*RA:4da03e9c048d0af792ecac90410a47dd:9eb9a5d98f651c71f8be85fc7827d738*/
(function (a) {
"use strict";
var b = {};
b.TIMEOUT_FOTO_MS = 12000;
var c = "#0f2740";
function d() { return a.Tour360; }
function e() { return a.Tour360View; }
function f() { return a.BimVideo; }
function g(X, Y) { var Z = +X; return isFinite(Z) ? Z : (Y === undefined ? 0 : Y); }
function h(X) { return X == null ? "" : String(X); }
function i(X) {
if (a.Util && typeof a.Util.esc === "function") return a.Util.esc(X);
return String(X == null ? "" : X)
.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function j(X, Y) {
var Z = Y === undefined ? 2 : Y;
return g(X, 0).toFixed(Z).replace(".", ",");
}
function k(X) {
var Y = h(X);
if (/^\d{4}-\d{2}-\d{2}/.test(Y)) return Y.slice(8, 10) + "/" + Y.slice(5, 7) + "/" + Y.slice(0, 4);
return Y;
}
var l = {
comentario: { rotulo: "COMENTÁRIO", cor: "#0f2740", fundo: "#eef2f7", borda: "#cbd5e1" },
atencao: { rotulo: "ATENÇÃO", cor: "#7c2d12", fundo: "#fffbeb", borda: "#f59e0b" },
pendencia: { rotulo: "PENDÊNCIA", cor: "#7f1d1d", fundo: "#fef2f2", borda: "#dc2626" },
aprovado: { rotulo: "APROVADO", cor: "#14532d", fundo: "#f0fdf4", borda: "#16a34a" }
};
function m(X) {
var Y = h(X);
return Object.prototype.hasOwnProperty.call(l, Y) ? l[Y] : l.comentario;
}
function n() { return d() ? g(d().ERRO_AVISO_PCT, 10) : 10; }
function o(X) { return d() ? d().medidasDoPonto(X) : []; }
b.textoArea = function (X) {
var Y = X || {};
var Z = h(Y.rotulo);
var _ = g(Y.cantos, 0);
if (h(Y.problema) || Y.area == null) {
return {
tipo: "Área", rotulo: Z, valor: "—", perimetro: "", cantos: _,
precisao: "", aproximada: false, area: null,
problema: h(Y.problema) || "Esta área não pôde ser recalculada com os dados atuais deste ponto."
};
}
var $ = g(Y.area, 0);
var aa = g(Y.erroEstimadoPct, 0);
var ba = aa > n();
var ca = $ * aa / 100;
return {
tipo: "Área",
rotulo: Z,
area: $,
cantos: _,
valor: (ba ? "~ " : "") + j($, 2) + " m²",
perimetro: Y.perimetro == null ? "" : (j(g(Y.perimetro, 0), 2) + " m"),
precisao: ba
? ("entre " + j($ - ca, 2) + " m² e " + j($ + ca, 2) + " m² (±" + j(aa, 1) + "%)")
: ("±" + j(aa, 1) + "%"),
aproximada: ba,
problema: ""
};
};
b.textoMedida = function (X) {
var Y = X || {};
if (h(Y.tipo) === "area") return b.textoArea(Y);
var Z = h(Y.tipo) === "altura" ? "Altura" : "Distância";
var _ = h(Y.rotulo);
if (h(Y.problema) || Y.metros == null) {
return {
tipo: Z, rotulo: _, valor: "—", precisao: "", aproximada: false,
problema: h(Y.problema) || "Esta medida não pôde ser recalculada com os dados atuais deste ponto."
};
}
var $ = g(Y.metros, 0);
var aa = g(Y.erroEstimadoPct, 0);
var ba = aa > n();
var ca = $ * aa / 100;
return {
tipo: Z,
rotulo: _,
valor: (ba ? "~ " : "") + j($, 2) + " m",
precisao: ba
? ("entre " + j($ - ca, 2) + " m e " + j($ + ca, 2) + " m (±" + j(aa, 1) + "%)")
: ("±" + j(aa, 1) + "%"),
aproximada: ba,
problema: ""
};
};
b.medidaDaPagina = function (X, Y, Z) {
var _ = ((X && X.medidas) || [])[Z] || null;
var $ = o(Y)[Z] || null;
var aa = h($ && $.tipo) || h(_ && _.tipo);
if (aa !== "area") return _ || { tipo: aa, metros: null, rotulo: "", problema: "" };
if (_ && _.area != null) return _;
var ba = h($ && $.rotulo) || h(_ && _.rotulo);
var ca = (($ && $.cantos) || []).length;
if (!d() || !$) {
return {
tipo: "area", rotulo: ba, area: null, perimetro: null, cantos: ca,
problema: h(_ && _.problema) || "Esta área não pôde ser recalculada nesta página."
};
}
var da = d().recalcular($, Y);
return {
tipo: "area",
rotulo: ba,
area: da.ok ? da.area : null,
perimetro: da.ok ? da.perimetro : null,
erroEstimadoPct: da.ok ? da.erroEstimadoPct : null,
cantos: da.ok ? g(da.cantos, ca) : ca,
problema: da.ok ? "" : h(da.motivo)
};
};
b.medidasDaPagina = function (X, Y) {
var Z = ((X && X.medidas) || []).length;
var _ = o(Y).length;
if (_ > Z) Z = _;
var $ = [], aa;
for (aa = 0; aa < Z; aa++) $.push(b.medidaDaPagina(X, Y, aa));
return $;
};
b.RECORTE_FOV = 60;
b.RECORTE_LARGURA = 720;
b.RECORTE_ALTURA = 480;
b.RECORTE_FAIXA = 46;
b.RECORTE_QUALIDADE = 0.85;
b.RECORTE_FOV_MAX = 110;
b.PANORAMA_LARGURA = 900;
b.PANORAMA_ALTURA = 450;
b.MAX_RECORTES = 48;
b.PRAZO_RECORTES_MS = 20000;
b.TIMEOUT_IMAGEM_MS = 6000;
function p(X, Y, Z) { return X < Y ? Y : (X > Z ? Z : X); }
b.enquadramento = function (X, Y, Z) {
var _ = Z || {};
var $ = g(_.fov, b.RECORTE_FOV);
var aa = g(_.largura, b.RECORTE_LARGURA);
var ba = g(_.altura, b.RECORTE_ALTURA);
var ca = (aa > 0 && ba > 0) ? (ba / aa) : 0.667;
var da = g(X && X.yaw, 0), ea = g(X && X.pitch, 0);
if (!Y) {
return { yaw: (d() ? d().normalizarYaw(da) : da), pitch: ea, fov: p($, 20, b.RECORTE_FOV_MAX), coube: true };
}
var fa = g(Y.yaw, 0), ga = g(Y.pitch, 0);
var ha = d() ? d().difYaw(da, fa) : (fa - da);
var ia = d() ? d().normalizarYaw(da + ha / 2) : (da + ha / 2);
var ja = (ea + ga) / 2;
var ka = Math.abs(ha) * 1.45;
var la = Math.abs(ea - ga) * 1.45;
var ma = ca > 0 ? (la / ca) : la;
var na = Math.max($, ka, ma);
var oa = p(na, 20, b.RECORTE_FOV_MAX);
return { yaw: ia, pitch: ja, fov: oa, coube: na <= b.RECORTE_FOV_MAX };
};
b.enquadramentoPoligono = function (X, Y) {
var Z = Y || {};
var _ = X || [];
if (_.length < 2) {
return b.enquadramento(_[0] || { yaw: 0, pitch: 0 }, null, Z);
}
var $ = g(Z.largura, b.RECORTE_LARGURA);
var aa = g(Z.altura, b.RECORTE_ALTURA);
var ba = ($ > 0 && aa > 0) ? (aa / $) : 0.667;
var ca = g(_[0].yaw, 0);
var da = 0, ea = 0, fa = g(_[0].pitch, 0), ga = fa, ha, ia, ja;
for (ha = 1; ha < _.length; ha++) {
ia = d() ? d().difYaw(ca, g(_[ha].yaw, 0)) : (g(_[ha].yaw, 0) - ca);
if (ia < da) da = ia;
if (ia > ea) ea = ia;
ja = g(_[ha].pitch, 0);
if (ja < fa) fa = ja;
if (ja > ga) ga = ja;
}
var ka = d() ? d().normalizarYaw(ca + (da + ea) / 2) : (ca + (da + ea) / 2);
var la = (fa + ga) / 2;
var ma = (ea - da) * 1.25;
var na = (ga - fa) * 1.25;
var oa = ba > 0 ? (na / ba) : na;
var pa = Math.max(g(Z.fov, b.RECORTE_FOV), ma, oa);
return {
yaw: ka, pitch: la,
fov: p(pa, 20, b.RECORTE_FOV_MAX),
coube: pa <= b.RECORTE_FOV_MAX,
precisava: Math.round(pa)
};
};
b.janelaDoRecorte = function (X, Y, Z, _, $, aa, ba) {
var ca = g(_, 0), da = g($, 0);
var ea = g(aa, b.RECORTE_LARGURA), fa = g(ba, b.RECORTE_ALTURA);
if (!(ca > 0) || !(da > 0) || !(ea > 0) || !(fa > 0)) return { ok: false, motivo: "Imagem sem dimensão." };
var ga = p(g(Z, b.RECORTE_FOV), 1, 360);
var ha = ga * (fa / ea);
var ia = d() ? d().normalizarYaw(X) : g(X, 0);
var ja = p(g(Y, 0), -90, 90);
return {
ok: true,
fovH: ga, fovV: ha, yaw: ia, pitch: ja,
sw: (ga / 360) * ca,
sh: (ha / 180) * da,
sx: ((ia - ga / 2 + 180) / 360) * ca,
sy: ((90 - (ja + ha / 2)) / 180) * da
};
};
function q(X, Y, Z, _, $) {
var aa = d() ? d().difYaw(X.yaw, g(_, 0)) : (g(_, 0) - X.yaw);
if (Math.abs(aa) > X.fovH / 2) return null;
var ba = g($, 0) - X.pitch;
if (Math.abs(ba) > X.fovV / 2) return null;
return { x: (aa / X.fovH + 0.5) * Y, y: (0.5 - ba / X.fovV) * Z };
}
function r(X, Y, Z) {
var _ = h(Y);
if (!_) return "";
if (X.measureText(_).width <= Z) return _;
while (_.length > 1 && X.measureText(_ + "…").width > Z) _ = _.slice(0, -1);
return _ + "…";
}
b.carimbar = function (X, Y, Z, _, $) {
var aa = $ || {};
X.fillStyle = "rgba(11,26,43,.92)";
X.fillRect(0, Z - _, Y, _);
X.fillStyle = "rgba(255,255,255,.18)";
X.fillRect(0, Z - _, Y, 1);
X.textBaseline = "middle";
X.textAlign = "left";
var ba = h(aa.rotulo);
var ca = 0;
if (ba) {
X.font = "600 12px Segoe UI, Arial, sans-serif";
ba = r(X, ba, Y * 0.34);
ca = X.measureText(ba).width + 18;
X.fillStyle = "rgba(255,255,255,.72)";
X.textAlign = "right";
X.fillText(ba, Y - 12, Z - _ * 0.5);
X.textAlign = "left";
}
X.font = "bold 15px Segoe UI, Arial, sans-serif";
X.fillStyle = "#ffffff";
X.fillText(r(X, h(aa.obra) || "Obra não informada", Y - 24 - ca), 12, Z - _ * 0.66);
X.font = "12px Segoe UI, Arial, sans-serif";
X.fillStyle = "rgba(255,255,255,.80)";
X.fillText(r(X, h(aa.linha2), Y - 24 - ca), 12, Z - _ * 0.24);
X.textBaseline = "alphabetic";
};
b.recorte = function (X, Y) {
var Z = Y || {};
if (!d()) return { ok: false, codigo: "sem-motor", motivo: "O motor do tour não carregou nesta página." };
var _ = a.document;
if (!_ || typeof _.createElement !== "function") {
return { ok: false, codigo: "sem-navegador", motivo: "Sem navegador para montar o recorte." };
}
var $ = g(X && (X.naturalWidth || X.width), 0);
var aa = g(X && (X.naturalHeight || X.height), 0);
if (!($ > 0) || !(aa > 0)) return { ok: false, codigo: "sem-dimensao", motivo: "A foto não abriu." };
if (!d().ehEquiretangular($, aa)) {
return { ok: false, codigo: "nao-equirect", motivo: "Esta foto não é 360 — não há como recortar por ângulo." };
}
var ba = Math.round(g(Z.largura, b.RECORTE_LARGURA));
var ca = Math.round(g(Z.altura, b.RECORTE_ALTURA));
var da = Math.round(g(Z.faixa, b.RECORTE_FAIXA));
var ea = (Z.poligono && Z.poligono.length >= 3) ? Z.poligono : null;
var fa, ga = false;
if (ea) {
fa = b.enquadramentoPoligono(ea, { fov: Z.fov, largura: ba, altura: ca });
if (!fa.coube) {
ga = true;
ba = Math.round(g(Z.larguraPano, b.PANORAMA_LARGURA));
ca = Math.round(g(Z.alturaPano, b.PANORAMA_ALTURA));
fa = { yaw: 0, pitch: 0, fov: 360, coube: false, precisava: fa.precisava };
}
} else {
fa = b.enquadramento({ yaw: Z.yaw, pitch: Z.pitch }, Z.b || null, { fov: Z.fov, largura: ba, altura: ca });
}
var ha = ca + da;
var ia = b.janelaDoRecorte(fa.yaw, fa.pitch, fa.fov, $, aa, ba, ca);
if (!ia.ok) return { ok: false, codigo: "sem-dimensao", motivo: ia.motivo };
var ja = _.createElement("canvas");
ja.width = ba; ja.height = ha;
var ka = ja.getContext ? ja.getContext("2d") : null;
if (!ka) return { ok: false, codigo: "sem-canvas", motivo: "Este navegador não montou a tela do recorte." };
ka.fillStyle = "#0b1a2b";
ka.fillRect(0, 0, ba, ha);
var la = ia.sh > 0 ? (ca / ia.sh) : 0;
var ma = Math.max(0, ia.sy), na = Math.min(aa, ia.sy + ia.sh);
if (na > ma && la > 0) {
var oa = (ma - ia.sy) * la;
var pa = (na - ma) * la;
var qa = ba / ia.sw;
var ra = ia.sx;
while (ra < 0) ra += $;
ra = ra % $;
var sa = Math.min(ia.sw, $ - ra);
try {
ka.drawImage(X, ra, ma, sa, na - ma, 0, oa, sa * qa, pa);
if (sa < ia.sw) {
ka.drawImage(X, 0, ma, ia.sw - sa, na - ma, sa * qa, oa, (ia.sw - sa) * qa, pa);
}
} catch (ya) {
return { ok: false, codigo: "desenho", motivo: "Não consegui recortar esta foto." };
}
}
var ta = h(Z.cor) || "#38bdf8";
var ua = null, va = null;
if (ea) {
s(ka, ia, ba, ca, ea, ta, h(Z.valor));
} else if (Z.semMarca) {
ua = null;
} else {
ua = q(ia, ba, ca, Z.yaw, Z.pitch);
va = Z.b ? q(ia, ba, ca, Z.b.yaw, Z.b.pitch) : null;
if (ua && va) {
ka.beginPath();
ka.moveTo(ua.x, ua.y); ka.lineTo(va.x, va.y);
ka.lineWidth = 3; ka.strokeStyle = ta; ka.stroke();
t(ka, ua.x, ua.y, 7, ta);
t(ka, va.x, va.y, 7, ta);
if (h(Z.valor)) {
u(ka, (ua.x + va.x) / 2, (ua.y + va.y) / 2 - 16, h(Z.valor), ta);
}
} else if (ua || va) {
var wa = ua || va;
t(ka, wa.x, wa.y, 26, ta);
}
}
b.carimbar(ka, ba, ha, da, {
obra: Z.obra,
linha2: Z.linha2 || (h(Z.estacao) + (h(Z.data) ? " · " + h(Z.data) : "")),
rotulo: Z.rotulo
});
var xa = "";
try { xa = ja.toDataURL("image/jpeg", b.RECORTE_QUALIDADE); } catch (ya) { xa = ""; }
if (!xa) return { ok: false, codigo: "exportar", motivo: "Não consegui exportar o recorte." };
return {
ok: true, dataURI: xa, fov: Math.round(fa.fov), coube: fa.coube,
panorama: ga, largura: ba, altura: ha
};
};
function s(X, Y, Z, _, $, aa, ba) {
var ca = [], da, ea, fa = 0;
for (da = 0; da < $.length; da++) {
ea = q(Y, Z, _, g($[da] && $[da].yaw, 0), g($[da] && $[da].pitch, 0));
if (ea) fa++;
ca.push(ea);
}
if (!fa) return;
var ga = fa === ca.length;
if (ga) {
X.beginPath();
X.moveTo(ca[0].x, ca[0].y);
for (da = 1; da < ca.length; da++) X.lineTo(ca[da].x, ca[da].y);
X.closePath();
X.globalAlpha = 0.16;
X.fillStyle = aa;
X.fill();
X.globalAlpha = 1;
X.lineWidth = 5; X.strokeStyle = "rgba(0,0,0,.55)"; X.stroke();
X.lineWidth = 2.4; X.strokeStyle = aa; X.stroke();
} else {
for (da = 0; da < ca.length; da++) {
var ha = ca[da], ia = ca[(da + 1) % ca.length];
if (!ha || !ia) continue;
X.beginPath(); X.moveTo(ha.x, ha.y); X.lineTo(ia.x, ia.y);
X.lineWidth = 5; X.strokeStyle = "rgba(0,0,0,.55)"; X.stroke();
X.beginPath(); X.moveTo(ha.x, ha.y); X.lineTo(ia.x, ia.y);
X.lineWidth = 2.4; X.strokeStyle = aa; X.stroke();
}
}
var ja = 0, ka = 0;
for (da = 0; da < ca.length; da++) {
if (!ca[da]) continue;
t(X, ca[da].x, ca[da].y, 5, aa);
ja += ca[da].x; ka += ca[da].y;
}
if (h(ba)) {
u(X, p(ja / fa, 70, Z - 70), p(ka / fa, 16, _ - 16), h(ba), aa);
}
}
function t(X, Y, Z, _, $) {
X.beginPath(); X.arc(Y, Z, _, 0, Math.PI * 2);
X.lineWidth = 4; X.strokeStyle = "rgba(0,0,0,.55)"; X.stroke();
X.beginPath(); X.arc(Y, Z, _, 0, Math.PI * 2);
X.lineWidth = 2.2; X.strokeStyle = $; X.stroke();
}
function u(X, Y, Z, _, $) {
X.font = "bold 14px Segoe UI, Arial, sans-serif";
var aa = X.measureText(_).width + 14;
X.fillStyle = "rgba(0,0,0,.66)";
X.fillRect(Y - aa / 2, Z - 11, aa, 22);
X.fillStyle = $;
X.textAlign = "center"; X.textBaseline = "middle";
X.fillText(_, Y, Z);
X.textAlign = "left"; X.textBaseline = "alphabetic";
}
function v(X) {
return new Promise(function (Y) {
try {
if (!X || typeof a.Image !== "function") { Y(null); return; }
var Z = new a.Image();
var _ = false;
var $ = a.setTimeout(function () { if (!_) { _ = true; Y(null); } }, b.TIMEOUT_IMAGEM_MS);
Z.onload = function () { if (!_) { _ = true; a.clearTimeout($); Y(Z); } };
Z.onerror = function () { if (!_) { _ = true; a.clearTimeout($); Y(null); } };
Z.src = X;
} catch (aa) { Y(null); }
});
}
b.recortarFoto = function (X, Y) {
return v(X).then(function (Z) {
if (!Z) return { ok: false, codigo: "nao-abre", motivo: "A foto não abriu para recortar." };
return b.recorte(Z, Y);
});
};
b.chaveRecorte = function (X, Y, Z) {
return "r:" + h(X) + "|" + h(Y) + Z;
};
function w() { return (a.Date && a.Date.now) ? a.Date.now() : new Date().getTime(); }
function x(X, Y) {
var Z = Y || {};
var _ = { recortes: {}, marcas: {}, feitos: 0, pulados: 0, estourouPrazo: false, cortadoPeloTeto: 0 };
if (!d()) return Promise.resolve(_);
if (!a.document || typeof a.document.createElement !== "function") return Promise.resolve(_);
var $ = X || [];
var aa = Math.max(0, Math.round(g(Z.maxRecortes, b.MAX_RECORTES)));
var ba = w() + g(Z.prazoMs, b.PRAZO_RECORTES_MS);
var ca = 0;
function da() {
if (ca >= $.length) return Promise.resolve(_);
var ea = $[ca++];
if (!ea || !ea.dataURI || !ea.pedidos || !ea.pedidos.length) return da();
if (w() > ba) { _.estourouPrazo = true; _.pulados += ea.pedidos.length; return da(); }
return v(ea.dataURI).then(function (fa) {
if (!fa) { _.pulados += ea.pedidos.length; return null; }
for (var ga = 0; ga < ea.pedidos.length; ga++) {
if (_.feitos >= aa) { _.cortadoPeloTeto++; continue; }
var ha = b.recorte(fa, ea.pedidos[ga].opts);
if (ha && ha.ok) {
_.recortes[ea.pedidos[ga].chave] = ha.dataURI;
_.marcas[ea.pedidos[ga].chave] = { panorama: !!ha.panorama, coube: ha.coube !== false, fov: g(ha.fov, 0) };
_.feitos++;
} else {
_.pulados++;
}
}
fa = null;
return null;
})["catch"](function () { _.pulados += ea.pedidos.length; return null; }).then(da);
}
return da()["catch"](function () { return _; });
}
b.recortesDoTour = function (X, Y, Z) {
var _ = Z || {};
if (!d()) return Promise.resolve({ recortes: {}, marcas: {}, feitos: 0, pulados: 0, estourouPrazo: false, cortadoPeloTeto: 0 });
var $ = X || {};
var aa = Y || {};
var ba = d().paginasRelatorio($, { soComFoto: !!_.soComFoto, soAtencao: !!_.soAtencao });
var ca = [], da;
for (da = 0; da < ba.length; da++) {
var ea = ba[da];
var fa = Object.prototype.hasOwnProperty.call(aa, ea.pid) ? aa[ea.pid] : "";
if (!fa || h(ea.tipo) !== "equirect") continue;
var ga = b.apontamentosDe($, ea, _);
if (!ga.length) continue;
ca.push({ dataURI: fa, pedidos: ga });
}
return x(ca, _);
};
b.apontamentosDe = function (X, Y, Z) {
var _ = Z || {};
var $ = [];
if (!d() || !Y) return $;
var aa = d().pontoDe(X, Y.pid) || {};
var ba = h(_.obraNome) || h(X && X.obraNome);
var ca = h(Y.nome) || "Ponto";
var da = b.legendaData(Y, aa, X && X.data);
var ea = ca + (da ? " · " + da : "");
var fa = Y.comentarios || [], ga;
for (ga = 0; ga < fa.length; ga++) {
var ha = m(fa[ga].tipo);
$.push({
chave: b.chaveRecorte(Y.pid, "c", ga),
opts: {
yaw: g(fa[ga].yaw, 0), pitch: g(fa[ga].pitch, 0),
cor: ha.borda, obra: ba, linha2: ea, rotulo: ha.rotulo
}
});
}
var ia = o(aa);
for (ga = 0; ga < ia.length; ga++) {
var ja = ia[ga];
if (!ja) continue;
var ka = b.textoMedida(b.medidaDaPagina(Y, aa, ga));
if (h(ja.tipo) === "area") {
var la = ja.cantos || [];
if (la.length < 3) continue;
$.push({
chave: b.chaveRecorte(Y.pid, "m", ga),
opts: {
poligono: la,
cor: ka.aproximada ? "#f59e0b" : "#22c55e",
valor: ka.valor,
obra: ba, linha2: ea,
rotulo: "Área" + (h(ja.rotulo) ? " — " + h(ja.rotulo) : "")
}
});
continue;
}
if (!ja.a || !ja.b) continue;
$.push({
chave: b.chaveRecorte(Y.pid, "m", ga),
opts: {
yaw: g(ja.a.yaw, 0), pitch: g(ja.a.pitch, 0),
b: { yaw: g(ja.b.yaw, 0), pitch: g(ja.b.pitch, 0) },
cor: ka.aproximada ? "#f59e0b" : "#22c55e",
valor: ka.valor,
obra: ba, linha2: ea,
rotulo: ka.tipo + (h(ja.rotulo) ? " — " + h(ja.rotulo) : "")
}
});
}
return $;
};
b.legendaData = function (X, Y, Z) {
var _ = h(X && X.capturadoEm);
var $ = h(Y && Y.capturadoFonte);
if (!_) return h(Z) ? "visita de " + k(Z) : "";
if ($ === "exif") return "foto de " + k(_);
if ($ === "anexo") return "anexada em " + k(_);
if ($ === "manual") return "foto de " + k(_);
return "registro de " + k(_);
};
b.notaDataDe = function (X) {
var Y = h(X && X.capturadoFonte);
if (Y === "exif") return "data informada pelo aparelho que fotografou; ela não é verificada.";
if (Y === "anexo") return "esta foto não trouxe a data do aparelho — a data é a do momento em que ela entrou no aplicativo.";
if (Y === "manual") return "data informada por quem anexou a foto.";
return "";
};
function y(X) {
return '<div style="border:1px solid #f59e0b;border-radius:6px;padding:7px 10px;font-size:10.5px;color:#7c2d12;background:#fffbeb;margin-bottom:8px">'
+ X + "</div>";
}
function z(X, Y) {
return '<span style="display:inline-block;border:1px solid #cbd5e1;border-radius:12px;padding:2px 10px;font-size:10.5px;color:#334155;margin:0 6px 6px 0">'
+ "<b>" + i(X) + "</b> " + i(Y) + "</span>";
}
function A(X) {
if (!X) return "";
return '<img src="' + i(X) + '" alt="" style="width:46%;max-width:300px;border:1px solid #cbd5e1;border-radius:4px;display:block;flex:none">';
}
function B(X, Y) {
if (!X) return Y;
return '<div style="display:flex;gap:9px;align-items:flex-start">'
+ A(X)
+ '<div style="flex:1;min-width:0">' + Y + "</div></div>";
}
function C(X, Y, Z) {
if (!X || !X.length) return "";
var _ = '<div style="font-weight:800;font-size:10.5px;letter-spacing:.4px;margin:10px 0 5px">COMENTÁRIOS DESTE PONTO (' + X.length + ")</div>";
for (var $ = 0; $ < X.length; $++) {
var aa = X[$], ba = m(aa.tipo);
var ca = '<span style="font-size:9px;font-weight:800;letter-spacing:.5px;color:' + ba.cor + '">' + ba.rotulo + "</span>"
+ '<div style="font-size:11.5px;color:#111;margin-top:2px">' + i(h(aa.texto) || "(sem texto)") + "</div>"
+ '<div style="font-size:9.5px;color:#64748b;margin-top:3px">'
+ (h(aa.autor) ? i(aa.autor) : "")
+ (h(aa.autor) && h(aa.em) ? " · " : "")
+ (h(aa.em) ? i(k(aa.em)) : "")
+ " · giro " + j(aa.yaw, 0) + "°, inclinação " + j(aa.pitch, 0) + "°"
+ "</div>";
_ += '<div style="border:1px solid ' + ba.borda + ';border-left-width:4px;border-radius:5px;background:' + ba.fundo + ';padding:6px 9px;margin-bottom:6px;page-break-inside:avoid">'
+ B(V(Y || {}, b.chaveRecorte(Z, "c", $)), ca)
+ "</div>";
}
return _;
}
function D(X, Y, Z, _) {
var $ = b.medidasDaPagina(X, Y);
if (!$.length) return "";
var aa = h(X && X.pid);
var ba = '<div style="font-weight:800;font-size:10.5px;letter-spacing:.4px;margin:10px 0 5px">MEDIDAS TIRADAS NESTE PONTO (' + $.length + ")</div>"
+ '<table style="width:100%;border-collapse:collapse;font-size:11px">'
+ '<thead><tr style="background:' + c + ';color:#fff">'
+ '<th style="border:1px solid #bbb;padding:4px 6px;text-align:left">O que foi medido</th>'
+ '<th style="border:1px solid #bbb;padding:4px 6px;width:24%">Valor</th>'
+ '<th style="border:1px solid #bbb;padding:4px 6px;width:38%">Precisão</th>'
+ "</tr></thead><tbody>";
var ca, da = [];
for (ca = 0; ca < $.length; ca++) {
var ea = b.textoMedida($[ca]);
var fa = ea.aproximada ? "#fffbeb" : "#fff";
var ga = i(ea.valor);
if (ea.tipo === "Área" && (ea.perimetro || ea.cantos)) {
ga += '<div style="font-weight:400;font-size:9.5px;color:#475569;margin-top:1px">'
+ (ea.perimetro ? "perímetro " + i(ea.perimetro) : "")
+ ((ea.perimetro && ea.cantos) ? " · " : "")
+ (ea.cantos ? i(ea.cantos + (ea.cantos === 1 ? " canto" : " cantos")) : "")
+ "</div>";
}
ba += '<tr style="background:' + fa + '">'
+ '<td style="border:1px solid #bbb;padding:4px 6px"><b>' + i(ea.tipo) + "</b>" + (ea.rotulo ? " — " + i(ea.rotulo) : "") + "</td>"
+ '<td style="border:1px solid #bbb;padding:4px 6px;text-align:center;font-weight:700' + (ea.aproximada ? ";color:#7c2d12" : "") + '">' + ga + "</td>"
+ '<td style="border:1px solid #bbb;padding:4px 6px;font-size:10px;color:#475569">' + i(ea.problema || ea.precisao) + "</td>"
+ "</tr>";
var ha = b.chaveRecorte(aa, "m", ca);
var ia = V(Z || {}, ha);
if (ia) {
var ja = (_ && Object.prototype.hasOwnProperty.call(_, ha)) ? _[ha] : null;
da.push({
uri: ia,
rotulo: i(ea.tipo) + (ea.rotulo ? " — " + i(ea.rotulo) : "") + ": " + i(ea.valor)
+ (ja && ja.panorama ? " (panorama inteiro — os cantos não cabem numa vista só)" : "")
});
}
}
ba += "</tbody></table>";
if (da.length) {
ba += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:7px">';
for (ca = 0; ca < da.length; ca++) {
ba += '<figure style="margin:0;width:47%;page-break-inside:avoid">'
+ '<img src="' + i(da[ca].uri) + '" alt="" style="width:100%;border:1px solid #cbd5e1;border-radius:4px;display:block">'
+ '<figcaption style="font-size:9px;color:#64748b;padding-top:2px">' + da[ca].rotulo + "</figcaption></figure>";
}
ba += "</div>";
}
return ba;
}
function E(X, Y) {
if (X) {
var Z = h(Y.tipo) === "equirect";
return '<figure style="margin:0 0 8px;border:1px solid #ddd;border-radius:6px;overflow:hidden;page-break-inside:avoid">'
+ '<img src="' + i(X) + '" style="width:100%;max-height:420px;object-fit:contain;display:block;background:#0b1a2b">'
+ '<figcaption style="padding:4px 8px;font-size:9.5px;color:#555;background:#f8fafc">'
+ (Z
? "Foto panorâmica 360° — no aplicativo ela gira; no papel ela aparece aberta, com as bordas esquerda e direita se encontrando atrás de quem fotografou."
: "Foto comum (não gira em 360°).")
+ "</figcaption></figure>";
}
if (!Y.foto) {
return y("<b>Este ponto ainda não foi fotografado.</b> Ele existe no tour (é o que faz a comparação com a próxima visita ser possível), mas não há imagem para este documento.");
}
return y("<b>A foto deste ponto não entrou no documento.</b> Os arquivos não estão neste aparelho e ainda não chegaram à nuvem. Abra o tour com internet, espere as fotos subirem e gere o relatório de novo.");
}
function F(X, Y, Z, _, $, aa, ba) {
var ca = (Y && Object.prototype.hasOwnProperty.call(Y, X.pid)) ? Y[X.pid] : "";
var da = '<div class="t360-estacao" style="page-break-inside:avoid' + (_ ? "" : ";page-break-after:always") + ';padding-top:6px">'
+ '<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid ' + c + ';padding-bottom:4px;margin-bottom:8px">'
+ '<b style="font-size:13px;color:' + c + '">' + i(h(X.nome) || "Ponto") + "</b>"
+ '<span style="font-size:10px;color:#64748b">'
+ (h(X.nivel) ? i(X.nivel) + " · " : "")
+ i(b.legendaData(X, aa, Z))
+ "</span></div>"
+ E(ca, X)
+ C(X.comentarios, $, X.pid)
+ D(X, aa, $, ba);
if (!(X.comentarios || []).length && !(X.medidas || []).length) {
da += '<div style="font-size:10.5px;color:#64748b;margin-top:8px">Sem comentários e sem medidas neste ponto.</div>';
}
return da + "</div>";
}
b.html = function (X, Y) {
var Z = Y || {};
if (!d()) {
return '<p style="font-size:12px;color:#7f1d1d">O motor do tour (js/tour360.js) não carregou nesta página — sem ele não há relatório.</p>';
}
var _ = X || {};
var $ = Z.fotos || {};
var aa = Z.recortes || {};
var ba = d().paginasRelatorio(_, { soComFoto: !!Z.soComFoto, soAtencao: !!Z.soAtencao });
var ca = d().resumo(_);
var da, ea = 0;
for (da = 0; da < ba.length; da++) {
if (ba[da].foto && !(Object.prototype.hasOwnProperty.call($, ba[da].pid) && $[ba[da].pid])) ea++;
}
var fa = '<table style="width:100%;font-size:11.5px;margin-bottom:10px">'
+ "<tr><td><b>Obra:</b> " + i(h(Z.obraNome) || h(_.obraNome) || "—") + "</td>"
+ "<td><b>Visita:</b> " + i(k(_.data)) + "</td></tr>"
+ "<tr><td><b>Tour:</b> " + i(h(_.titulo) || "—") + "</td>"
+ "<td><b>Responsável:</b> " + i(h(Z.autor) || h(_.autor) || "—") + "</td></tr>"
+ (h(Z.local) ? '<tr><td colspan="2"><b>Local:</b> ' + i(Z.local) + "</td></tr>" : "")
+ "</table>";
fa += '<div style="margin-bottom:10px">'
+ z(ca.pontos, ca.pontos === 1 ? "ponto" : "pontos")
+ z(ca.comFoto, "com foto")
+ (ca.semFoto ? z(ca.semFoto, "sem foto") : "")
+ z(ca.comentarios, ca.comentarios === 1 ? "comentário" : "comentários")
+ (ca.pontosDeAtencao ? z(ca.pontosDeAtencao, "de atenção") : "")
+ z(ca.medidas, ca.medidas === 1 ? "medida" : "medidas")
+ "</div>";
if (ca.fotosPendentes) {
fa += y("<b>" + ca.fotosPendentes + " foto(s) desta visita ainda não subiram para a nuvem.</b> "
+ "Elas estão no aparelho que fotografou e só aparecem para quem estiver nele. "
+ "Abra o tour naquele aparelho com internet e com a sincronização ligada para que subam.");
}
if (ea) {
fa += y("<b>" + ea + " ponto(s) tinham foto, mas ela não entrou neste documento.</b> "
+ "Os arquivos não estão neste aparelho e ainda não chegaram à nuvem — o documento sai sem eles, e é isto que este aviso declara.");
}
if (ca.semFoto && !Z.soComFoto) {
fa += y("<b>" + ca.semFoto + " ponto(s) deste tour ainda não foram fotografados.</b> "
+ "Eles continuam no relatório porque são o que permite comparar esta visita com a próxima, do mesmo lugar.");
}
fa += b.tabelaPendencias(_, Z);
if (!ba.length) {
return fa + y("<b>Não há nada para mostrar neste relatório.</b> "
+ (Z.soComFoto ? "Nenhum ponto deste tour tem foto." : "Este tour ainda não tem ponto nenhum."));
}
var ga = false, ha = false;
for (da = 0; da < ba.length; da++) {
var ia = b.medidasDaPagina(ba[da], d().pontoDe(_, ba[da].pid));
for (var ja = 0; ja < ia.length; ja++) {
var ka = b.textoMedida(ia[ja]);
if (ka.aproximada) ga = true;
if (ka.tipo === "Área") ha = true;
}
}
var la = false, ma = false, na = false, oa = false;
for (da = 0; da < ba.length; da++) {
var pa = d().pontoDe(_, ba[da].pid) || {};
var qa = h(pa.capturadoFonte);
if (qa === "exif" || qa === "manual") la = true;
else if (qa === "anexo") ma = true;
else if (h(ba[da].capturadoEm)) na = true;
}
for (var ra in aa) { if (Object.prototype.hasOwnProperty.call(aa, ra)) { oa = true; break; } }
var sa = la || ma || na;
var ta = ga || sa || oa || ha;
fa += '<div style="border-top:1px solid #ddd;margin:12px 0 0"></div>';
for (da = 0; da < ba.length; da++) {
fa += F(ba[da], $, _.data, da === ba.length - 1 && !ta, aa, d().pontoDe(_, ba[da].pid), Z.marcasRecorte || {});
}
if (oa) {
fa += '<div style="page-break-inside:avoid;margin-top:12px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;padding:8px 10px;font-size:10.5px;color:#334155">'
+ "<b>Sobre as fotos menores, ao lado de cada apontamento</b><br>"
+ "Cada uma é um recorte de cerca de " + j(b.RECORTE_FOV, 0) + "° da própria foto 360 da estação, na direção do que está sendo apontado — "
+ "não é outra fotografia, e nada foi acrescentado a ela. Por sair de uma imagem 360, linhas retas ainda curvam um pouco. "
+ "Obra, estação e data vão gravadas dentro da imagem para que ela continue identificada depois de encaminhada."
+ "</div>";
}
if (sa) {
fa += '<div style="page-break-inside:avoid;margin-top:8px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;padding:8px 10px;font-size:10.5px;color:#334155">'
+ "<b>Sobre as datas das fotos</b><br>"
+ (la
? '"Foto de" é a data que o APARELHO gravou no arquivo no momento do disparo. Ela é informada pelo aparelho e não é verificada: relógio ou fuso desacertados gravam o que estiver no aparelho. '
: "")
+ (ma
? '"Anexada em" quer dizer que o arquivo NÃO trouxe a data do disparo (é o que acontece com print de tela e com foto reenviada por aplicativo de mensagem); a data mostrada é a do momento em que a foto entrou no aplicativo, e pode ser posterior à visita. '
: "")
+ (na
? '"Registro de" é a data guardada na estação sem que se saiba se ela veio do aparelho ou do momento do anexo — é o caso das estações fotografadas antes desta versão. Para essas, confira a data com quem esteve na obra antes de usá-la como referência.'
: "")
+ "</div>";
}
if (ga) {
fa += '<div style="page-break-inside:avoid;margin-top:8px;border:1px solid #f59e0b;border-radius:6px;background:#fffbeb;padding:8px 10px;font-size:10.5px;color:#7c2d12">'
+ "<b>Sobre as medidas marcadas com ~</b><br>"
+ "As medidas deste relatório saem do ângulo dentro da foto panorâmica e da altura em que a câmera estava — não de trena. "
+ "As marcadas com <b>~</b> passaram de ±" + j(d().ERRO_AVISO_PCT, 0) + "% de erro estimado: para elas o documento mostra a FAIXA em metros, "
+ "porque o número sozinho seria lido como dimensão de projeto, e não é isso que ele é. "
+ "Servem para ordem de grandeza e para conferir o que se vê; conferência de projeto se faz em campo."
+ "</div>";
}
if (ha) {
fa += '<div style="page-break-inside:avoid;margin-top:8px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;padding:8px 10px;font-size:10.5px;color:#334155">'
+ "<b>Sobre as áreas (m²)</b><br>"
+ "A área sai dos cantos marcados no piso dentro da foto 360 e da altura em que a câmera estava — não de trena e não de projeto. "
+ "Ela acumula o erro dos DOIS eixos, então é sempre menos confiável que uma distância: um lado com ±10% vira uma área com cerca de ±21%. "
+ "O perímetro sai ao lado do m² justamente para isso — confira um lado com trena antes de usar o número em medição ou em contrato."
+ "</div>";
}
return fa;
};
function G(X) {
if (!X) return Promise.resolve("");
if (X.d) return Promise.resolve(X.d);
var Y = a.Fotos;
if (!Y || typeof Y.dataURI !== "function") return Promise.resolve("");
return Promise.race([
Y.dataURI(X).then(function (Z) { return Z || ""; }),
new Promise(function (Z) { a.setTimeout(function () { Z(""); }, b.TIMEOUT_FOTO_MS); })
])["catch"](function () { return ""; });
}
b.resolverFotos = function (X, Y) {
var Z = Y || {};
var _ = ((X && X.pontos) || []);
var $ = [], aa;
for (aa = 0; aa < _.length; aa++) {
if (Z.soComFoto && !_[aa].foto) continue;
$.push(_[aa]);
}
return Promise.all($.map(function (ba) {
return G(ba.foto).then(function (ca) {
return { pid: h(ba.pid), d: ca || "", temRef: !!ba.foto };
});
})).then(function (ba) {
var ca = {}, da = 0, ea = 0, fa;
for (fa = 0; fa < ba.length; fa++) {
if (ba[fa].temRef) ea++;
if (ba[fa].d) ca[ba[fa].pid] = ba[fa].d;
else if (ba[fa].temRef) da++;
}
return { fotos: ca, faltando: da, comRef: ea, total: ba.length };
});
};
b.abrir = function (X, Y) {
var Z = Y || {};
if (!d()) return Promise.resolve({ ok: false, motivo: "O motor do tour não carregou nesta página." });
var _ = X || {};
var $ = d().resumo(_);
if (!$.pontos) {
return Promise.resolve({ ok: false, motivo: "Este tour ainda não tem ponto nenhum — não há relatório para gerar." });
}
if (Z.soComFoto && !$.comFoto) {
return Promise.resolve({ ok: false, motivo: "Nenhum ponto deste tour tem foto ainda." });
}
if ($.comFoto && a.UI && typeof a.UI.toast === "function") {
try { a.UI.toast("Preparando o relatório do tour…", "ok"); } catch (aa) {}
}
return b.resolverFotos(_, Z).then(function (aa) {
return b.recortesDoTour(_, aa.fotos, Z)["catch"](function () {
return { recortes: {}, feitos: 0, pulados: 0, estourouPrazo: false, cortadoPeloTeto: 0 };
}).then(function (ba) { return { r: aa, rc: ba }; });
}).then(function (aa) {
var ba = aa.r, ca = aa.rc;
var da = {
fotos: ba.fotos,
recortes: ca.recortes,
marcasRecorte: ca.marcas || {},
soComFoto: !!Z.soComFoto,
soAtencao: !!Z.soAtencao,
obraNome: Z.obraNome,
local: Z.local,
autor: Z.autor,
tours: Z.tours,
hoje: Z.hoje
};
var ea = b.html(_, da);
var fa = "Tour 360 — " + (h(_.titulo) || k(_.data));
var ga = "TOUR VIRTUAL DA OBRA · RELATÓRIO FOTOGRÁFICO";
var ha = a.Gestao;
if (ha && typeof ha._docShell === "function" && typeof ha._abrirDoc === "function") {
ha._abrirDoc(fa, ha._docShell(ga, c, ea, "tour360"));
} else if (a.App && typeof a.App._abrirPrint === "function") {
a.App._abrirPrint(fa, ea);
} else {
return { ok: false, motivo: "Não há como abrir o documento nesta tela." };
}
return {
ok: true,
paginas: d().paginasRelatorio(_, { soComFoto: !!Z.soComFoto, soAtencao: !!Z.soAtencao }).length,
faltando: ba.faltando,
pendentes: $.fotosPendentes,
recortes: ca.feitos,
recortesPulados: ca.pulados,
recortesCortados: ca.cortadoPeloTeto,
recortesNoPrazo: !ca.estourouPrazo
};
});
};
b.chaveComparativo = function (X, Y) { return "cmp:" + h(Y) + "|" + h(X); };
b.ordenarVisitas = function (X, Y) {
var Z = X || {}, _ = Y || {};
var $ = h(Z.data), aa = h(_.data);
if ($ && aa && aa < $) return { antes: _, depois: Z, trocou: true };
return { antes: Z, depois: _, trocou: false };
};
b.brutoDoLado = function (X, Y) {
var Z = Y || {};
var _ = g(X && X.yaw, 0) + g(Z.nortear, 0);
return {
yaw: d() ? d().normalizarYaw(_) : _,
pitch: p(g(X && X.pitch, 0) + g(Z.horizonte, 0), -90, 90)
};
};
function H(X) {
var Y = h(X && X.origemHid);
return !Y || Y === h(X && X.hid);
}
function I(X) {
var Y = (X && X.hotspots) || [], Z;
if (!d()) return null;
for (Z = 0; Z < Y.length; Z++) {
if (H(Y[Z]) && d().ehPendencia(Y[Z]) && d().statusDe(Y[Z]) !== "resolvida") return Y[Z];
}
for (Z = 0; Z < Y.length; Z++) if (H(Y[Z]) && d().ehPendencia(Y[Z])) return Y[Z];
for (Z = 0; Z < Y.length; Z++) if (H(Y[Z])) return Y[Z];
return null;
}
b.direcaoDoPar = function (X, Y) {
var Z = Y || {}, _ = X || {};
if (Z.yaw !== undefined && Z.yaw !== null) {
return {
yaw: g(Z.yaw, 0), pitch: g(Z.pitch, 0), origem: "escolhida",
rotulo: "rumo escolhido para este comparativo"
};
}
var $ = I(_.b), aa = _.b;
if (!$) { $ = I(_.a); aa = _.a; }
if ($ && d()) {
var ba = d().corrigir({ yaw: g($.yaw, 0), pitch: g($.pitch, 0) }, aa);
var ca = h($.texto);
return {
yaw: ba.yaw, pitch: ba.pitch, origem: "apontamento",
texto: ca,
rotulo: "na direção do apontamento" + (ca ? ': "' + (ca.length > 60 ? ca.slice(0, 60) + "…" : ca) + '"' : "")
};
}
return {
yaw: 0, pitch: 0, origem: "norte",
rotulo: "olhando para o mesmo rumo nas duas visitas (norte da estação)"
};
};
b.paresComparativo = function (X, Y, Z) {
var _ = Z || {};
if (!d()) return { ok: false, motivo: "O motor do tour não carregou nesta página.", itens: [], soA: [], soB: [] };
var $ = b.ordenarVisitas(X, Y);
var aa = d().parear($.antes, $.depois);
var ba = [], ca;
for (ca = 0; ca < aa.pares.length; ca++) {
var da = aa.pares[ca];
var ea = b.direcaoDoPar(da, _);
ba.push({
pid: h(da.pid),
nome: h(da.nome) || "Ponto",
nivel: h(da.a.nivel) || h(da.b.nivel),
direcao: ea,
a: {
ponto: da.a, bruto: b.brutoDoLado(ea, da.a),
temFoto: !!da.a.foto, eh360: (h(da.a.tipo) || "equirect") === "equirect"
},
b: {
ponto: da.b, bruto: b.brutoDoLado(ea, da.b),
temFoto: !!da.b.foto, eh360: (h(da.b.tipo) || "equirect") === "equirect"
}
});
}
return {
ok: true,
antes: $.antes, depois: $.depois, trocou: $.trocou,
itens: ba, soA: aa.soA, soB: aa.soB,
comparaveis: ba.length,
aviso: h(aa.aviso)
};
};
function J(X, Y, Z, _, $) {
var aa = X[Y === "antes" ? "a" : "b"];
var ba = V(_ || {}, X.pid);
if (!ba || !aa.eh360) return null;
var ca = b.legendaData({ capturadoEm: h(aa.ponto.capturadoEm) }, aa.ponto, Z && Z.data);
return {
dataURI: ba,
pedidos: [{
chave: b.chaveComparativo(X.pid, Y),
opts: {
yaw: aa.bruto.yaw, pitch: aa.bruto.pitch,
semMarca: X.direcao.origem !== "apontamento",
cor: "#38bdf8",
obra: h($) || h(Z && Z.obraNome),
linha2: h(X.nome) + (ca ? " · " + ca : ""),
rotulo: Y === "antes" ? "ANTES" : "DEPOIS"
}
}]
};
}
b.recortesComparativo = function (X, Y, Z, _) {
var $ = _ || {};
if (!X || !X.itens) return Promise.resolve({ recortes: {}, marcas: {}, feitos: 0, pulados: 0, estourouPrazo: false, cortadoPeloTeto: 0 });
var aa = [], ba, ca;
for (ba = 0; ba < X.itens.length; ba++) {
ca = J(X.itens[ba], "antes", X.antes, Y, $.obraNome);
if (ca) aa.push(ca);
ca = J(X.itens[ba], "depois", X.depois, Z, $.obraNome);
if (ca) aa.push(ca);
}
return x(aa, $);
};
function K(X, Y, Z, _, $, aa) {
var ba = X[Y === "antes" ? "a" : "b"];
var ca = b.chaveComparativo(X.pid, Y);
var da = V($ || {}, ca);
var ea = b.legendaData({ capturadoEm: h(ba.ponto.capturadoEm) }, ba.ponto, Z && Z.data);
var fa = (Y === "antes" ? "ANTES" : "DEPOIS") + " · " + i(k(h(Z && Z.data)));
var ga = ea ? i(ea) : "";
var ha;
if (da) {
ha = '<img src="' + i(da) + '" alt="" style="width:100%;border:1px solid #cbd5e1;border-radius:4px;display:block;background:#0b1a2b">';
} else {
var ia = V(_ || {}, X.pid);
if (ia) {
ha = '<img src="' + i(ia) + '" alt="" style="width:100%;max-height:230px;object-fit:contain;border:1px solid #cbd5e1;border-radius:4px;display:block;background:#0b1a2b">';
ga += (ga ? " · " : "")
+ (ba.eh360
? "foto inteira (não consegui recortar esta aqui)"
: "foto comum, não é 360 — sai inteira e não dá para apontar por rumo");
} else if (ba.temFoto) {
ha = y("<b>A foto desta estação nesta visita não entrou no documento.</b> "
+ "O arquivo não está neste aparelho e ainda não chegou à nuvem. Abra o tour com internet e gere de novo.");
ga = "";
} else {
ha = y("<b>Esta estação não foi fotografada nesta visita.</b> "
+ "Ela existe no tour — é o que permite comparar com as outras visitas —, mas não há imagem deste dia.");
ga = "";
}
}
return '<figure style="margin:0;width:48%;flex:none">'
+ '<figcaption style="font-size:10px;font-weight:800;letter-spacing:.5px;color:' + c + ';padding-bottom:3px">' + fa + "</figcaption>"
+ ha
+ (ga ? '<figcaption style="font-size:9px;color:#64748b;padding-top:2px">' + ga + "</figcaption>" : "")
+ "</figure>";
}
function L(X, Y) {
if (!d()) return "";
var Z = d().pendenciasDe(X.depois), _, $ = 0, aa = 0, ba = [];
for (_ = 0; _ < Z.length; _++) {
if (Z[_].pid !== Y) continue;
if (Z[_].status === "resolvida") { aa++; continue; }
$++;
if (ba.length < 3) ba.push(h(Z[_].texto) || "(sem texto)");
}
if (!$ && !aa) return "";
var ca = '<div style="margin-top:6px;font-size:10px;color:#334155;border-top:1px dashed #cbd5e1;padding-top:5px">';
if ($) {
ca += '<b style="color:#7f1d1d">' + $ + " pendência(s) em aberto aqui:</b> " + i(ba.join(" · "));
}
if (aa) {
ca += ($ ? "<br>" : "") + '<b style="color:#14532d">' + aa + " marcada(s) como resolvida(s) nesta visita.</b>";
}
return ca + "</div>";
}
b.htmlComparativo = function (X, Y, Z) {
var _ = Z || {};
if (!d()) {
return '<p style="font-size:12px;color:#7f1d1d">O motor do tour (js/tour360.js) não carregou nesta página — sem ele não há comparativo.</p>';
}
var $ = b.paresComparativo(X, Y, _);
var aa = _.fotosAntes || {}, ba = _.fotosDepois || {};
var ca = _.recortes || {}, da = _.marcas || {};
var ea = '<table style="width:100%;font-size:11.5px;margin-bottom:10px">'
+ "<tr><td><b>Obra:</b> " + i(h(_.obraNome) || h($.depois && $.depois.obraNome) || "—") + "</td>"
+ "<td><b>Antes:</b> " + i(k($.antes && $.antes.data)) + "</td></tr>"
+ "<tr><td><b>Responsável:</b> " + i(h(_.autor) || h($.depois && $.depois.autor) || "—") + "</td>"
+ "<td><b>Depois:</b> " + i(k($.depois && $.depois.data)) + "</td></tr>"
+ (h(_.local) ? '<tr><td colspan="2"><b>Local:</b> ' + i(_.local) + "</td></tr>" : "")
+ "</table>";
var fa = b.diasEntre($.antes && $.antes.data, $.depois && $.depois.data);
ea += '<div style="margin-bottom:10px">'
+ z($.comparaveis, $.comparaveis === 1 ? "estação comparada" : "estações comparadas")
+ (fa !== null ? z(fa, fa === 1 ? "dia entre as visitas" : "dias entre as visitas") : "")
+ ($.soA.length ? z($.soA.length, "só na visita anterior") : "")
+ ($.soB.length ? z($.soB.length, "só nesta visita") : "")
+ "</div>";
if (!$.itens.length) {
return ea + y("<b>Estas duas visitas não têm nenhuma estação em comum.</b> "
+ i($.aviso || "Para comparar, a visita nova precisa nascer da anterior, pelo botão \"Repetir visita\" — é isso que mantém o mesmo ponto de foto."));
}
var ga;
for (ga = 0; ga < $.itens.length; ga++) {
var ha = $.itens[ga];
var ia = (ga === $.itens.length - 1) && !$.soA.length && !$.soB.length;
ea += '<div class="t360-estacao" style="page-break-inside:avoid' + (ia ? "" : ";page-break-after:always")
+ ';background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px 10px;margin-bottom:10px">'
+ '<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid ' + c + ';padding-bottom:4px;margin-bottom:8px">'
+ '<b style="font-size:13px;color:' + c + '">' + i(ha.nome) + "</b>"
+ '<span style="font-size:10px;color:#64748b;text-align:right;max-width:56%">' + (h(ha.nivel) ? i(ha.nivel) + " · " : "")
+ i(ha.direcao.rotulo) + "</span></div>"
+ '<div style="display:flex;gap:10px;align-items:flex-start">'
+ K(ha, "antes", $.antes, aa, ca, da)
+ K(ha, "depois", $.depois, ba, ca, da)
+ "</div>"
+ L($, ha.pid)
+ "</div>";
}
if ($.soA.length || $.soB.length) {
ea += '<div style="page-break-inside:avoid;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px 10px">'
+ '<div style="font-weight:800;font-size:11px;letter-spacing:.4px;margin:0 0 5px;color:' + c + '">ESTAÇÕES QUE NÃO ENTRARAM NA COMPARAÇÃO</div>';
if ($.soB.length) {
ea += y("<b>" + $.soB.length + " estação(ões) existem só na visita de "
+ i(k($.depois && $.depois.data)) + ":</b> " + i(M($.soB))
+ ". São pontos novos — não há foto anterior do mesmo lugar para pôr ao lado.");
}
if ($.soA.length) {
ea += y("<b>" + $.soA.length + " estação(ões) existem só na visita de "
+ i(k($.antes && $.antes.data)) + ":</b> " + i(M($.soA))
+ ". Elas não foram refeitas nesta visita — para a comparação continuar, a visita nova precisa nascer da anterior.");
}
ea += "</div>";
}
ea += '<div style="page-break-inside:avoid;margin-top:12px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;padding:8px 10px;font-size:10.5px;color:#334155">'
+ "<b>Como ler estas duas fotos</b><br>"
+ "As duas saem da mesma estação e do MESMO rumo — o giro é corrigido pelo norte de cada visita, para que a foto da esquerda e a da direita mostrem a mesma parede "
+ "mesmo quando quem fotografou começou o giro de lados diferentes. Cada uma é um pedaço da foto 360 daquele dia, e nada foi acrescentado a elas. "
+ "Por saírem de uma imagem 360, linhas retas ainda curvam um pouco. A foto 360 inteira de cada estação está no relatório fotográfico da visita."
+ "</div>";
return ea;
};
function M(X) {
var Y = [], Z;
for (Z = 0; Z < (X || []).length; Z++) Y.push(h(X[Z].nome) || "Ponto");
return Y.join(", ");
}
b.resolverFotosDe = function (X, Y) {
if (!d()) return Promise.resolve({ fotos: {}, faltando: 0, total: 0 });
var Z = Y || [], _ = [], $, aa;
for ($ = 0; $ < Z.length; $++) {
aa = d() ? d().pontoDe(X, Z[$]) : null;
if (aa) _.push(aa);
}
return Promise.all(_.map(function (ba) {
return G(ba.foto).then(function (ca) {
return { pid: h(ba.pid), d: ca || "", temRef: !!ba.foto };
});
})).then(function (ba) {
var ca = {}, da = 0, ea;
for (ea = 0; ea < ba.length; ea++) {
if (ba[ea].d) ca[ba[ea].pid] = ba[ea].d;
else if (ba[ea].temRef) da++;
}
return { fotos: ca, faltando: da, total: ba.length };
});
};
b.abrirComparativo = function (X, Y, Z) {
var _ = Z || {};
if (!d()) return Promise.resolve({ ok: false, motivo: "O motor do tour não carregou nesta página." });
if (!X || !Y) {
return Promise.resolve({ ok: false, motivo: "Escolha as DUAS visitas que devem ser comparadas." });
}
if (h(X.id) && h(X.id) === h(Y.id)) {
return Promise.resolve({ ok: false, motivo: "As duas visitas escolhidas são a mesma — escolha uma visita anterior para comparar." });
}
var $ = b.paresComparativo(X, Y, _);
if (!$.itens.length) {
return Promise.resolve({
ok: false,
motivo: $.aviso || "Estas duas visitas não têm nenhuma estação em comum. Crie a próxima visita a partir desta (\"Repetir visita\") para que os pontos de foto se repitam."
});
}
if (a.UI && typeof a.UI.toast === "function") {
try { a.UI.toast("Montando o antes e depois…", "ok"); } catch (ca) {}
}
var aa = [], ba;
for (ba = 0; ba < $.itens.length; ba++) aa.push($.itens[ba].pid);
return Promise.all([
b.resolverFotosDe($.antes, aa),
b.resolverFotosDe($.depois, aa)
]).then(function (ca) {
return b.recortesComparativo($, ca[0].fotos, ca[1].fotos, _)["catch"](function () {
return { recortes: {}, marcas: {}, feitos: 0, pulados: 0, estourouPrazo: false, cortadoPeloTeto: 0 };
}).then(function (da) { return { a: ca[0], b: ca[1], rc: da }; });
}).then(function (ca) {
var da = b.htmlComparativo(X, Y, {
fotosAntes: ca.a.fotos, fotosDepois: ca.b.fotos,
recortes: ca.rc.recortes, marcas: ca.rc.marcas,
obraNome: _.obraNome, local: _.local, autor: _.autor,
yaw: _.yaw, pitch: _.pitch
});
var ea = "Tour 360 — antes e depois — " + k($.antes && $.antes.data) + " a " + k($.depois && $.depois.data);
var fa = "TOUR VIRTUAL DA OBRA · ANTES E DEPOIS";
var ga = a.Gestao;
if (ga && typeof ga._docShell === "function" && typeof ga._abrirDoc === "function") {
ga._abrirDoc(ea, ga._docShell(fa, c, da, "tour360cmp"));
} else if (a.App && typeof a.App._abrirPrint === "function") {
a.App._abrirPrint(ea, da);
} else {
return { ok: false, motivo: "Não há como abrir o documento nesta tela." };
}
return {
ok: true,
estacoes: $.itens.length,
soA: $.soA.length, soB: $.soB.length,
trocou: $.trocou,
dataAntes: h($.antes && $.antes.data),
dataDepois: h($.depois && $.depois.data),
recortes: ca.rc.feitos,
faltando: ca.a.faltando + ca.b.faltando,
recortesNoPrazo: !ca.rc.estourouPrazo
};
});
};
b.chavePendencia = function (X, Y, Z) {
return "pd:" + h(X) + "|" + (h(Y) || ("n" + Z));
};
function N(X) {
var Y = h(X);
if (!/^\d{4}-\d{2}-\d{2}/.test(Y)) return null;
return Date.UTC(+Y.slice(0, 4), (+Y.slice(5, 7)) - 1, +Y.slice(8, 10));
}
b.diasEntre = function (X, Y) {
var Z = N(X), _ = N(Y);
if (Z === null || _ === null) return null;
return Math.round((_ - Z) / 86400000);
};
function O() {
var X = new Date();
function Y(Z) { return (Z < 10 ? "0" : "") + Z; }
return X.getFullYear() + "-" + Y(X.getMonth() + 1) + "-" + Y(X.getDate());
}
b.itensPendencia = function (X, Y) {
var Z = Y || {};
if (!d()) return [];
var _ = d().pendenciasDe(X, { soAbertas: !Z.incluirResolvidas });
var $ = (Z.tours && Z.tours.length) ? Z.tours : null;
var aa = h(Z.hoje) || O();
var ba = h(X && X.data);
var ca = [], da;
for (da = 0; da < _.length; da++) {
var ea = _[da];
var fa = $ ? d().historicoPendencia($, ea.origemHid) : null;
var ga = h(ea.desdeData) || ba;
var ha = !!h(ea.prazo) && h(ea.prazo) < aa && ea.status !== "resolvida";
var ia = fa ? !!fa.arrastando : (!!ga && !!ba && ga < ba);
ca.push({
chave: b.chavePendencia(ea.pid, ea.hid, da),
hid: ea.hid, origemHid: ea.origemHid, pid: ea.pid,
estacao: ea.estacao, nivel: ea.nivel,
tipo: ea.tipo, texto: ea.texto, status: ea.status,
responsavel: ea.responsavel, prazo: ea.prazo,
yaw: ea.yaw, pitch: ea.pitch,
desde: ga,
resolvidoEm: ea.resolvidoEm,
vencida: ha,
diasVencida: ha ? b.diasEntre(ea.prazo, aa) : null,
diasAberta: b.diasEntre(ga, ba || aa),
arrastando: ia,
visitas: fa ? fa.visitas : null
});
}
ca.sort(function (ja, ka) {
var la = (ja.vencida ? 4 : 0) + (ja.arrastando ? 2 : 0) + (ja.status === "persiste" ? 1 : 0);
var ma = (ka.vencida ? 4 : 0) + (ka.arrastando ? 2 : 0) + (ka.status === "persiste" ? 1 : 0);
if (la !== ma) return ma - la;
var na = h(ja.desde), oa = h(ka.desde);
if (na !== oa) return na < oa ? -1 : 1;
return h(ja.estacao).localeCompare(h(ka.estacao));
});
return ca;
};
var P = {
aberta: { rotulo: "EM ABERTO", cor: "#7c2d12", fundo: "#fffbeb" },
persiste: { rotulo: "PIOROU / PERSISTE", cor: "#7f1d1d", fundo: "#fef2f2" },
resolvida: { rotulo: "RESOLVIDA", cor: "#14532d", fundo: "#f0fdf4" }
};
function Q(X) {
var Y = h(X);
return Object.prototype.hasOwnProperty.call(P, Y) ? P[Y] : P.aberta;
}
function R(X) {
if (!X.arrastando) return "";
var Y = X.visitas != null
? ("HÁ " + X.visitas + " VISITA" + (X.visitas === 1 ? "" : "S"))
: "DESDE VISITA ANTERIOR";
return '<span style="display:inline-block;background:#7f1d1d;color:#fff;font-size:8.5px;font-weight:800;letter-spacing:.6px;border-radius:3px;padding:2px 6px;margin-right:5px">'
+ "ARRASTA-SE " + Y + (h(X.desde) ? " · DESDE " + i(k(X.desde)) : "") + "</span>";
}
function S(X) {
if (!X.vencida) return "";
var Y = X.diasVencida;
return '<span style="display:inline-block;background:#dc2626;color:#fff;font-size:8.5px;font-weight:800;letter-spacing:.6px;border-radius:3px;padding:2px 6px;margin-right:5px">'
+ "PRAZO VENCIDO" + (Y != null ? " HÁ " + Y + (Y === 1 ? " DIA" : " DIAS") : "") + "</span>";
}
b.resumoDosItens = function (X) {
var Y, Z = { total: 0, abertas: 0, vencidas: 0, arrastando: 0, resolvidas: 0, semResponsavel: 0, semPrazo: 0, semHistorico: 0 };
for (Y = 0; Y < (X || []).length; Y++) {
var _ = X[Y];
Z.total++;
if (_.status === "resolvida") Z.resolvidas++; else Z.abertas++;
if (_.vencida) Z.vencidas++;
if (_.arrastando) Z.arrastando++;
if (!h(_.responsavel)) Z.semResponsavel++;
if (!h(_.prazo)) Z.semPrazo++;
if (_.visitas == null) Z.semHistorico++;
}
return Z;
};
b.tabelaPendencias = function (X, Y) {
var Z = Y || {};
if (!d()) return "";
var _ = b.itensPendencia(X, Z);
if (!_.length) return "";
var $ = b.resumoDosItens(_);
var aa = '<div style="page-break-inside:avoid;background:#fff;border:1px solid ' + ($.vencidas || $.arrastando ? "#dc2626" : "#cbd5e1")
+ ';border-radius:6px;padding:8px 10px;margin-bottom:10px">'
+ '<div style="font-weight:800;font-size:11px;letter-spacing:.4px;color:' + c + ';margin-bottom:5px">'
+ "O QUE CONTINUA EM ABERTO (" + _.length + ")</div>";
if ($.arrastando || $.vencidas) {
aa += '<div style="font-size:10.5px;color:#7f1d1d;margin-bottom:6px">'
+ ($.arrastando ? "<b>" + $.arrastando + "</b> vem(vêm) de visita anterior. " : "")
+ ($.vencidas ? "<b>" + $.vencidas + "</b> com prazo vencido. " : "")
+ "</div>";
}
aa += '<table style="width:100%;border-collapse:collapse;font-size:10.5px">'
+ '<thead><tr style="background:' + c + ';color:#fff">'
+ '<th style="border:1px solid #bbb;padding:3px 5px;text-align:left">O que está pendente</th>'
+ '<th style="border:1px solid #bbb;padding:3px 5px;width:20%">Onde</th>'
+ '<th style="border:1px solid #bbb;padding:3px 5px;width:14%">Desde</th>'
+ '<th style="border:1px solid #bbb;padding:3px 5px;width:16%">Responsável</th>'
+ '<th style="border:1px solid #bbb;padding:3px 5px;width:14%">Prazo</th>'
+ "</tr></thead><tbody>";
var ba;
for (ba = 0; ba < _.length; ba++) {
var ca = _[ba];
var da = Q(ca.status);
aa += '<tr style="background:' + (ca.vencida ? "#fef2f2" : (ca.arrastando ? "#fffbeb" : "#fff")) + '">'
+ '<td style="border:1px solid #bbb;padding:3px 5px">'
+ S(ca) + R(ca)
+ i(h(ca.texto) || "(sem texto)") + "</td>"
+ '<td style="border:1px solid #bbb;padding:3px 5px">' + i(h(ca.estacao) || "—")
+ (h(ca.nivel) ? '<div style="font-size:9px;color:#64748b">' + i(ca.nivel) + "</div>" : "") + "</td>"
+ '<td style="border:1px solid #bbb;padding:3px 5px;text-align:center">' + i(k(ca.desde) || "—") + "</td>"
+ '<td style="border:1px solid #bbb;padding:3px 5px">' + (h(ca.responsavel) ? i(ca.responsavel) : '<span style="color:#94a3b8">sem responsável</span>') + "</td>"
+ '<td style="border:1px solid #bbb;padding:3px 5px;text-align:center' + (ca.vencida ? ";color:#b91c1c;font-weight:700" : "") + '">'
+ (h(ca.prazo) ? i(k(ca.prazo)) : '<span style="color:#94a3b8">sem prazo</span>') + "</td>"
+ "</tr>";
}
aa += "</tbody></table>";
if ($.semResponsavel || $.semPrazo) {
aa += '<div style="font-size:9.5px;color:#64748b;margin-top:5px">'
+ ($.semResponsavel ? $.semResponsavel + " sem responsável. " : "")
+ ($.semPrazo ? $.semPrazo + " sem prazo. " : "")
+ "Abra o apontamento na estação, dentro do tour, para definir quem faz e até quando — é o que faz esta lista virar cobrança."
+ "</div>";
}
if ($.semHistorico) {
aa += '<div style="font-size:9.5px;color:#64748b;margin-top:3px">'
+ "Não consultei as visitas anteriores desta obra ao montar este documento: por isso não digo há quantas visitas cada item se arrasta. "
+ "O \"desde\" acima é a data em que o apontamento foi feito pela primeira vez, e essa é gravada junto com ele."
+ "</div>";
}
return aa + "</div>";
};
b.recortesPendencias = function (X, Y, Z, _) {
var $ = _ || {};
if (!d()) return Promise.resolve({ recortes: {}, marcas: {}, feitos: 0, pulados: 0, estourouPrazo: false, cortadoPeloTeto: 0 });
var aa = X || {}, ba = Z || {};
var ca = {}, da = [], ea;
var fa = h($.obraNome) || h(aa.obraNome);
for (ea = 0; ea < (Y || []).length; ea++) {
var ga = Y[ea];
var ha = d().pontoDe(aa, ga.pid);
var ia = V(ba, ga.pid);
if (!ha || !ia) continue;
if ((h(ha.tipo) || "equirect") !== "equirect") continue;
var ja = "#" + ga.pid;
if (!Object.prototype.hasOwnProperty.call(ca, ja)) {
ca[ja] = { dataURI: ia, pedidos: [] };
da.push(ja);
}
var ka = m(ga.tipo);
var la = b.legendaData({ capturadoEm: h(ha.capturadoEm) }, ha, aa.data);
ca[ja].pedidos.push({
chave: ga.chave,
opts: {
yaw: g(ga.yaw, 0), pitch: g(ga.pitch, 0),
cor: ka.borda, obra: fa,
linha2: h(ga.estacao) + (la ? " · " + la : ""),
rotulo: ka.rotulo
}
});
}
var ma = [];
for (ea = 0; ea < da.length; ea++) ma.push(ca[da[ea]]);
return x(ma, $);
};
b.htmlPendencias = function (X, Y) {
var Z = Y || {};
if (!d()) {
return '<p style="font-size:12px;color:#7f1d1d">O motor do tour (js/tour360.js) não carregou nesta página — sem ele não há relatório de pendências.</p>';
}
var _ = X || {};
var $ = Z.itens || b.itensPendencia(_, Z);
var aa = Z.recortes || {};
var ba = b.resumoDosItens($);
var ca = '<table style="width:100%;font-size:11.5px;margin-bottom:10px">'
+ "<tr><td><b>Obra:</b> " + i(h(Z.obraNome) || h(_.obraNome) || "—") + "</td>"
+ "<td><b>Visita:</b> " + i(k(_.data)) + "</td></tr>"
+ "<tr><td><b>Tour:</b> " + i(h(_.titulo) || "—") + "</td>"
+ "<td><b>Responsável pela vistoria:</b> " + i(h(Z.autor) || h(_.autor) || "—") + "</td></tr>"
+ (h(Z.local) ? '<tr><td colspan="2"><b>Local:</b> ' + i(Z.local) + "</td></tr>" : "")
+ "</table>";
ca += '<div style="margin-bottom:10px">'
+ z(ba.abertas, ba.abertas === 1 ? "pendência em aberto" : "pendências em aberto")
+ (ba.vencidas ? z(ba.vencidas, "com prazo vencido") : "")
+ (ba.arrastando ? z(ba.arrastando, "vindas de visita anterior") : "")
+ (ba.resolvidas ? z(ba.resolvidas, "resolvidas") : "")
+ "</div>";
if (!$.length) {
return ca + y("<b>Esta visita não tem nenhuma pendência em aberto.</b> "
+ "Um apontamento vira pendência quando o tipo dele é \"atenção\" ou \"pendência\" — os outros tipos são recado do dia e não atravessam a visita.");
}
if (ba.arrastando || ba.vencidas) {
ca += '<div style="border:2px solid #dc2626;border-radius:6px;background:#fef2f2;padding:8px 10px;margin-bottom:10px;page-break-inside:avoid">'
+ '<div style="font-weight:800;font-size:11.5px;color:#7f1d1d;letter-spacing:.3px">O QUE NÃO ANDOU</div>'
+ '<div style="font-size:11px;color:#7f1d1d;margin-top:3px">'
+ (ba.arrastando ? "<b>" + ba.arrastando + "</b> pendência(s) já estavam abertas em visita anterior e continuam abertas. " : "")
+ (ba.vencidas ? "<b>" + ba.vencidas + "</b> passaram do prazo combinado. " : "")
+ "Elas estão no alto da lista abaixo, com a tarja vermelha."
+ "</div></div>";
}
var da;
for (da = 0; da < $.length; da++) {
var ea = $[da];
var fa = m(ea.tipo);
var ga = Q(ea.status);
var ha = V(aa, ea.chave);
var ia = '<div style="margin-bottom:3px">' + S(ea) + R(ea)
+ '<span style="font-size:9px;font-weight:800;letter-spacing:.5px;color:' + fa.cor + '">' + fa.rotulo + "</span>"
+ '<span style="font-size:9px;font-weight:800;letter-spacing:.5px;color:' + ga.cor + ';margin-left:6px">· ' + ga.rotulo + "</span>"
+ "</div>"
+ '<div style="font-size:12px;color:#111;font-weight:600">' + i(h(ea.texto) || "(sem texto)") + "</div>"
+ '<table style="width:100%;border-collapse:collapse;font-size:10px;margin-top:5px">'
+ "<tr><td style=\"padding:1px 0;color:#64748b;width:34%\">Onde</td><td style=\"padding:1px 0\"><b>" + i(h(ea.estacao) || "—") + "</b>"
+ (h(ea.nivel) ? " · " + i(ea.nivel) : "") + "</td></tr>"
+ "<tr><td style=\"padding:1px 0;color:#64748b\">Apontada em</td><td style=\"padding:1px 0\">" + i(k(ea.desde) || "—")
+ (ea.diasAberta != null && ea.diasAberta > 0 ? " (" + ea.diasAberta + (ea.diasAberta === 1 ? " dia" : " dias") + ")" : "") + "</td></tr>"
+ "<tr><td style=\"padding:1px 0;color:#64748b\">Aparições</td><td style=\"padding:1px 0\">"
+ (ea.visitas != null
? (ea.visitas + (ea.visitas === 1 ? " visita" : " visitas"))
: "<span style=\"color:#94a3b8\">visitas anteriores não consultadas</span>")
+ "</td></tr>"
+ "<tr><td style=\"padding:1px 0;color:#64748b\">Responsável</td><td style=\"padding:1px 0\">"
+ (h(ea.responsavel) ? i(ea.responsavel) : "<span style=\"color:#94a3b8\">não definido</span>") + "</td></tr>"
+ "<tr><td style=\"padding:1px 0;color:#64748b\">Prazo</td><td style=\"padding:1px 0" + (ea.vencida ? ";color:#b91c1c;font-weight:700" : "") + "\">"
+ (h(ea.prazo) ? i(k(ea.prazo)) : "<span style=\"color:#94a3b8\">não definido</span>") + "</td></tr>"
+ '<tr><td style="padding:1px 0;color:#64748b">Onde olhar na foto</td><td style="padding:1px 0">giro '
+ j(ea.yaw, 0) + "°, inclinação " + j(ea.pitch, 0) + "°</td></tr>"
+ "</table>";
ca += '<div style="border:1px solid ' + (ea.vencida ? "#dc2626" : fa.borda) + ';border-left-width:5px;border-radius:5px;background:'
+ (ea.vencida ? "#fef2f2" : fa.fundo) + ';padding:7px 10px;margin-bottom:8px;page-break-inside:avoid">'
+ B(ha, ia)
+ "</div>";
}
if (ba.semResponsavel || ba.semPrazo) {
ca += y("<b>" + (ba.semResponsavel ? ba.semResponsavel + " pendência(s) sem responsável" : "")
+ (ba.semResponsavel && ba.semPrazo ? " e " : "")
+ (ba.semPrazo ? ba.semPrazo + " sem prazo" : "") + ".</b> "
+ "Sem os dois, esta lista informa mas não cobra. Abra o apontamento na estação, dentro do tour, para definir quem faz e até quando.");
}
if (ba.semHistorico) {
ca += '<div style="page-break-inside:avoid;margin-top:8px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;padding:8px 10px;font-size:10.5px;color:#334155">'
+ "<b>Sobre o tempo de cada pendência</b><br>"
+ "As visitas anteriores desta obra não foram consultadas na montagem deste documento, então ele não diz por quantas visitas cada item já passou. "
+ "A data em \"Apontada em\" é gravada junto com o apontamento na primeira vez em que ele foi feito e atravessa as visitas com ele — essa é confiável."
+ "</div>";
}
ca += '<div style="page-break-inside:avoid;display:flex;justify-content:space-between;margin-top:34px;gap:26px">'
+ '<div style="flex:1;text-align:center;border-top:1px solid #333;padding-top:4px;font-size:11px">Responsável pela vistoria</div>'
+ '<div style="flex:1;text-align:center;border-top:1px solid #333;padding-top:4px;font-size:11px">Recebido por (data e assinatura)</div>'
+ "</div>";
return ca;
};
b.abrirPendencias = function (X, Y) {
var Z = Y || {};
if (!d()) return Promise.resolve({ ok: false, motivo: "O motor do tour não carregou nesta página." });
var _ = X || {};
var $ = b.itensPendencia(_, Z);
if (!$.length) {
return Promise.resolve({
ok: false,
motivo: "Esta visita não tem nenhuma pendência em aberto. Um apontamento só vira pendência quando o tipo dele é \"atenção\" ou \"pendência\" — os outros são recado do dia."
});
}
if (a.UI && typeof a.UI.toast === "function") {
try { a.UI.toast("Montando o relatório de pendências…", "ok"); } catch (da) {}
}
var aa = [], ba = {}, ca;
for (ca = 0; ca < $.length; ca++) {
if (Object.prototype.hasOwnProperty.call(ba, "#" + $[ca].pid)) continue;
ba["#" + $[ca].pid] = true;
aa.push($[ca].pid);
}
return b.resolverFotosDe(_, aa).then(function (da) {
return b.recortesPendencias(_, $, da.fotos, Z)["catch"](function () {
return { recortes: {}, marcas: {}, feitos: 0, pulados: 0, estourouPrazo: false, cortadoPeloTeto: 0 };
}).then(function (ea) { return { r: da, rc: ea }; });
}).then(function (da) {
var ea = b.htmlPendencias(_, {
itens: $,
fotos: da.r.fotos,
recortes: da.rc.recortes,
obraNome: Z.obraNome, local: Z.local, autor: Z.autor,
tours: Z.tours, hoje: Z.hoje
});
var fa = "Tour 360 — pendências — " + (h(_.titulo) || k(_.data));
var ga = "TOUR VIRTUAL DA OBRA · PENDÊNCIAS EM ABERTO";
var ha = a.Gestao;
if (ha && typeof ha._docShell === "function" && typeof ha._abrirDoc === "function") {
ha._abrirDoc(fa, ha._docShell(ga, "#7f1d1d", ea, "tour360pend"));
} else if (a.App && typeof a.App._abrirPrint === "function") {
a.App._abrirPrint(fa, ea);
} else {
return { ok: false, motivo: "Não há como abrir o documento nesta tela." };
}
var ia = b.resumoDosItens($);
return {
ok: true,
itens: $.length,
abertas: ia.abertas, vencidas: ia.vencidas, arrastando: ia.arrastando,
semResponsavel: ia.semResponsavel, semPrazo: ia.semPrazo,
historicoConsultado: !ia.semHistorico,
recortes: da.rc.feitos,
faltando: da.r.faltando,
recortesNoPrazo: !da.rc.estourouPrazo
};
});
};
b.FORMATOS_TOUR = [
{ mime: "video/mp4;codecs=avc1.42E01E", ext: "mp4", nome: "MP4 (H.264)", universal: true },
{ mime: "video/mp4;codecs=avc1", ext: "mp4", nome: "MP4 (H.264)", universal: true },
{ mime: "video/mp4", ext: "mp4", nome: "MP4", universal: true },
{ mime: "video/webm;codecs=vp9", ext: "webm", nome: "WebM (VP9)", universal: false },
{ mime: "video/webm;codecs=vp8", ext: "webm", nome: "WebM (VP8)", universal: false },
{ mime: "video/webm", ext: "webm", nome: "WebM", universal: false }
];
b.AVISO_WEBM =
"Este vídeo saiu em WebM porque este navegador não grava MP4. WebM costuma NÃO abrir no iPhone e no iPad — quem receber por mensagem pode não conseguir assistir. " +
"Saídas: gravar de um Chrome ou Edge atualizado (as versões novas gravam MP4), ou mandar o relatório fotográfico, que abre em qualquer aparelho.";
b.formatoPreferido = function (X) {
var Y = X || (typeof a.MediaRecorder !== "undefined" ? a.MediaRecorder : null);
if (!Y) {
var Z = f();
if (Z && typeof Z.suportado === "function") return Z.suportado(Y);
return { ok: false, motivo: "Este navegador não sabe gravar vídeo (falta o MediaRecorder)." };
}
if (typeof Y.isTypeSupported !== "function") {
return {
ok: true, mime: "", ext: "webm", nome: "padrão do navegador",
universal: false, incerto: true,
aviso: "Este navegador não informa em que formato ele grava; o arquivo sai no padrão dele, que costuma ser WebM. " + b.AVISO_WEBM
};
}
for (var _ = 0; _ < b.FORMATOS_TOUR.length; _++) {
var $ = b.FORMATOS_TOUR[_];
if (Y.isTypeSupported($.mime)) {
return {
ok: true, mime: $.mime, ext: $.ext, nome: $.nome,
universal: !!$.universal, incerto: false,
aviso: $.universal ? "" : b.AVISO_WEBM
};
}
}
return { ok: false, motivo: "Este navegador tem o gravador, mas não aceita nenhum formato de vídeo que eu saiba montar (tentei MP4 e WebM)." };
};
b.avisoDoFormato = function (X) {
return h(X).toLowerCase() === "mp4" ? "" : b.AVISO_WEBM;
};
b.podeGravar = function (X) {
var Y = f();
if (!Y || typeof Y.suportado !== "function") {
return { ok: false, motivo: "O gravador de vídeo (js/bimvideo.js) não carregou nesta página." };
}
var Z = b.formatoPreferido();
if (!Z.ok) return { ok: false, motivo: Z.motivo };
var _ = X || e();
if (!_ || typeof _.quadro !== "function") {
return { ok: false, motivo: "O visualizador 360 não carregou nesta página." };
}
if (typeof _.montado === "function" && !_.montado()) {
return { ok: false, motivo: "Abra o tour na tela antes de gravar — o vídeo é gravado do que o visualizador desenha." };
}
return {
ok: true, formato: Z.nome, ext: Z.ext,
universal: !!Z.universal, aviso: h(Z.aviso)
};
};
function T(X, Y) { return X + ":" + h(Y); }
function U(X, Y, Z) {
var _ = {}, $ = [], aa, ba;
for (aa = 0; aa < X.poses.length; aa++) {
ba = X.poses[aa] && X.poses[aa].pid;
if (!ba) continue;
if (Object.prototype.hasOwnProperty.call(_, "#" + ba)) continue;
_["#" + ba] = true;
$.push(ba);
}
var ca = [];
for (aa = 0; aa < $.length; aa++) {
ca.push({ chave: T("a", $[aa]), ponto: d().pontoDe(Y, $[aa]) });
if (Z) ca.push({ chave: T("b", $[aa]), ponto: d().pontoDe(Z, $[aa]) });
}
return Promise.all(ca.map(function (da) {
return G(da.ponto && da.ponto.foto).then(function (ea) { return { chave: da.chave, d: ea || "" }; });
})).then(function (da) {
var ea = {}, fa;
for (fa = 0; fa < da.length; fa++) if (da[fa].d) ea[da[fa].chave] = da[fa].d;
return { mapa: ea, pids: $ };
});
}
function V(X, Y) {
return Object.prototype.hasOwnProperty.call(X, Y) ? X[Y] : "";
}
function W(X, Y, Z) {
var _ = "Tour360" + (Y ? "_comparativo" : "") + "_" + (h(X && X.data) || "");
var $ = h(X && X.titulo).replace(/[^\w\- ]+/g, "").replace(/\s+/g, "-").slice(0, 40);
return (_ + ($ ? "_" + $ : "")).replace(/_+/g, "_") + "." + (Z || "webm");
}
b.gravar = function (X, Y, Z) {
var _ = Z || {};
var $ = Y || e();
var aa = f();
if (!d()) return Promise.reject(new Error("O motor do tour não carregou nesta página."));
if (!aa || typeof aa.gravar !== "function") return Promise.reject(new Error("O gravador de vídeo (js/bimvideo.js) não carregou nesta página."));
if (!$ || typeof $.quadro !== "function") return Promise.reject(new Error("O visualizador 360 não carregou nesta página."));
if (typeof $.montado === "function" && !$.montado()) {
return Promise.reject(new Error("Abra o tour na tela antes de gravar — o vídeo é gravado do que o visualizador 360 desenha."));
}
if (_.comparativo && typeof $.abrirComparativo !== "function") {
return Promise.reject(new Error("Este visualizador não sabe mostrar as duas visitas lado a lado — sem isso o vídeo comparativo sairia com a foto de uma visita e a data da outra. Atualize o aplicativo, ou grave o vídeo simples desta visita."));
}
var ba = b.formatoPreferido();
if (!ba.ok) return Promise.reject(new Error(ba.motivo));
var ca = _.comparativo || null;
var da = ca ? d().planoComparativo(X, ca, _) : d().planoVideo(X, _);
if (!da.ok) return Promise.reject(new Error(da.motivo));
return U(da, X, ca).then(function (ea) {
var fa = ea.mapa;
var ga = false, ha;
for (ha = 0; ha < ea.pids.length; ha++) {
if (V(fa, T("a", ea.pids[ha]))) { ga = true; break; }
}
if (!ga) {
throw new Error("Nenhuma das fotos deste tour está neste aparelho — o vídeo sairia em preto. Abra o tour com internet para que elas desçam e tente de novo.");
}
if (ca) {
var ia = 0;
for (ha = 0; ha < ea.pids.length; ha++) {
if (V(fa, T("a", ea.pids[ha])) && V(fa, T("b", ea.pids[ha]))) ia++;
}
if (!ia) {
throw new Error("Nenhuma estação tem as fotos das DUAS visitas neste aparelho — o comparativo sairia com metade dos quadros em branco. Abra as duas visitas com internet para que as fotos desçam e tente de novo.");
}
}
var ja = 0;
var ka = "";
var la = null;
var ma = false;
var na = {};
var oa = 0;
var pa = {
largura: g(_.largura, 1280),
altura: g(_.altura, 720),
bitrate: g(_.bitrate, 6000000),
rodape: "",
aoAndar: typeof _.aoAndar === "function" ? _.aoAndar : null,
desenhar: function (sa) {
var ta = ja;
ja++;
var ua = da.poses[ta];
if (!ua) { oa++; return null; }
if (Object.prototype.hasOwnProperty.call(na, "#" + ua.pid)) { oa++; return null; }
if (ua.pid !== ka) {
ka = ua.pid;
la = d().pontoDe(X, ua.pid);
ma = true;
var va = V(fa, T("a", ua.pid));
var wa = ca ? V(fa, T("b", ua.pid)) : "";
var xa;
if (ca) {
if (va && wa) xa = $.abrirComparativo(va, wa, la);
else xa = Promise.resolve({ ok: false });
} else if (va) {
xa = $.abrir(va, la);
} else {
xa = Promise.resolve({ ok: false });
}
xa.then(function (Ca) {
ma = false;
if (!Ca || Ca.ok === false) na["#" + ua.pid] = true;
})["catch"](function () {
ma = false;
na["#" + ua.pid] = true;
});
}
if (ma) { oa++; return null; }
try {
var ya = la || {};
var za = d().normalizarYaw(g(ua.yaw, 0) + g(ya.nortear, 0));
var Aa = g(ua.pitch, 0) + g(ya.horizonte, 0);
$.olharPara(za, Aa, _.fov);
if (ua.cortina !== undefined && typeof $.cortina === "function") $.cortina(ua.cortina);
} catch (Ca) { oa++; return null; }
pa.rodape = h(ua.nome);
var Ba = $.quadro();
if (!Ba) { oa++; return null; }
return { canvas: Ba };
}
};
var qa = aa.suportado;
var ra;
try {
aa.suportado = function () { return ba; };
ra = aa.gravar(da, pa);
} finally {
aa.suportado = qa;
}
return ra.then(function (sa) {
var ta = b.avisoDoFormato(sa.ext);
return {
blob: sa.blob,
ext: sa.ext,
nome: W(X, ca, sa.ext),
formato: sa.nome,
mp4: h(sa.ext).toLowerCase() === "mp4",
universal: h(sa.ext).toLowerCase() === "mp4",
avisoFormato: ta,
quadros: sa.quadros,
duracaoSeg: sa.duracaoSeg,
quadrosPerdidos: oa,
pontos: da.pontos
};
});
});
};
b.podeGravarComparativo = function (X, Y, Z) {
if (!d()) return { ok: false, motivo: "O motor do tour (js/tour360.js) não carregou nesta página." };
if (!X || !Y) return { ok: false, motivo: "Escolha a visita anterior com a qual esta deve ser comparada." };
if (h(X.id) && h(X.id) === h(Y.id)) {
return { ok: false, motivo: "As duas visitas escolhidas são a mesma — escolha uma visita anterior." };
}
var _ = Z || e();
var $ = b.podeGravar(_);
if (!$.ok) return $;
if (!_ || typeof _.abrirComparativo !== "function") {
return { ok: false, motivo: "Este visualizador não sabe mostrar as duas visitas lado a lado. Atualize o aplicativo, ou grave o vídeo simples desta visita." };
}
var aa = b.ordenarVisitas(X, Y);
var ba = d().planoComparativo(aa.antes, aa.depois, {});
if (!ba.ok) return { ok: false, motivo: ba.motivo };
return {
ok: true,
formato: $.formato, ext: $.ext, universal: $.universal, aviso: $.aviso,
pontos: ba.pontos, duracaoSeg: ba.duracaoSeg,
dataAntes: h(aa.antes.data), dataDepois: h(aa.depois.data),
trocou: aa.trocou
};
};
b.gravarComparativo = function (X, Y, Z, _) {
if (!d()) return Promise.reject(new Error("O motor do tour não carregou nesta página."));
if (!X || !Y) return Promise.reject(new Error("Escolha as DUAS visitas que devem entrar no vídeo comparativo."));
if (h(X.id) && h(X.id) === h(Y.id)) {
return Promise.reject(new Error("As duas visitas escolhidas são a mesma — escolha uma visita anterior para comparar."));
}
var $ = b.ordenarVisitas(X, Y);
var aa = {}, ba, ca = _ || {};
for (ba in ca) if (Object.prototype.hasOwnProperty.call(ca, ba)) aa[ba] = ca[ba];
aa.comparativo = $.depois;
return b.gravar($.antes, Z, aa).then(function (da) {
da.comparativo = true;
da.dataAntes = h($.antes.data);
da.dataDepois = h($.depois.data);
da.trocou = $.trocou;
return da;
});
};
b.cancelar = function () {
var X = f();
if (X && typeof X.cancelar === "function") { try { X.cancelar(); } catch (Y) {} return true; }
return false;
};
b.baixar = function (X, Y) {
if (!X || !X.blob) return { ok: false, motivo: "Não há vídeo para baixar." };
var Z = a.document;
if (!Z || !a.URL || typeof a.URL.createObjectURL !== "function") {
return { ok: false, motivo: "Este navegador não deixa salvar o arquivo direto." };
}
var _ = a.URL.createObjectURL(X.blob);
var $ = Z.createElement("a");
$.href = _;
$.download = h(Y) || h(X.nome) || ("tour360." + (X.ext || "webm"));
Z.body.appendChild($);
$.click();
Z.body.removeChild($);
a.setTimeout(function () {
try { a.URL.revokeObjectURL(_); } catch (aa) {}
}, 30000);
return { ok: true, nome: $.download };
};
a.Tour360Rel = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
