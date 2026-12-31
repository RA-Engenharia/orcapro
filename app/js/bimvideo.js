/*RA:e3c57b8d4b07617e9330929041d3a185:a562272ea0f81e2811410fd327e689fe*/
(function (a) {
"use strict";
var b = {};
function c(e) { return e == null ? "" : String(e); }
function d(e, f) { var g = +e; return isFinite(g) ? g : (f || 0); }
b.FORMATOS = [
{ mime: "video/webm;codecs=vp9", ext: "webm", nome: "WebM (VP9)" },
{ mime: "video/webm;codecs=vp8", ext: "webm", nome: "WebM (VP8)" },
{ mime: "video/webm", ext: "webm", nome: "WebM" },
{ mime: "video/mp4;codecs=avc1", ext: "mp4", nome: "MP4 (H.264)" },
{ mime: "video/mp4", ext: "mp4", nome: "MP4" }
];
b.suportado = function (e) {
var f = e || (typeof a.MediaRecorder !== "undefined" ? a.MediaRecorder : null);
if (!f) {
return { ok: false, motivo: "Este navegador não sabe gravar vídeo (falta o MediaRecorder). Chrome, Edge e Firefox atuais gravam; o Safari mais antigo não." };
}
if (typeof f.isTypeSupported !== "function") {
return { ok: true, mime: "", ext: "webm", nome: "padrão do navegador" };
}
for (var g = 0; g < b.FORMATOS.length; g++) {
var h = b.FORMATOS[g];
if (f.isTypeSupported(h.mime)) return { ok: true, mime: h.mime, ext: h.ext, nome: h.nome };
}
return { ok: false, motivo: "Este navegador tem o gravador, mas não aceita nenhum formato de vídeo que eu saiba montar (tentei WebM e MP4)." };
};
b.plano = function (e, f) {
var g = f || {};
var h = e || {};
var i = c(h.inicio), j = c(h.fim);
if (!i || !j) return { ok: false, motivo: "O cronograma não tem data de início e fim — sem janela não há o que animar.", quadros: [] };
var k = Math.max(1, Math.min(60, Math.round(d(g.fps, 12))));
var l = Math.max(1, Math.min(120, d(g.segundos, 12)));
var m = Math.max(0, Math.min(10, d(g.pausaFinal, 1.5)));
var n = Math.max(0, Math.round(d(h.dias, 0)));
var o = Math.max(1, Math.round(k * l));
var p = Math.round(k * m);
var q = (g.somaDias || (a.BimTarefa && a.BimTarefa.somaDias));
if (typeof q !== "function") {
return { ok: false, motivo: "O motor do cronograma não carregou.", quadros: [] };
}
var r = [];
for (var s = 0; s < o; s++) {
var t = o === 1 ? 1 : (s / (o - 1));
r.push(q(i, Math.round(t * n)));
}
for (var u = 0; u < p; u++) r.push(r[r.length - 1]);
return {
ok: true,
quadros: r,
fps: k,
duracaoSeg: Math.round((r.length / k) * 10) / 10,
diasPorQuadro: o > 1 ? Math.round((n / (o - 1)) * 100) / 100 : 0,
inicio: i, fim: j, dias: n
};
};
b.textoFaixa = function (e, f, g) {
var h = c(e);
var i = /^\d{4}-\d{2}-\d{2}/.test(h) ? (h.slice(8, 10) + "/" + h.slice(5, 7) + "/" + h.slice(0, 4)) : h;
var j = (f && f.porEstado) || {};
var k = { "em-execucao": "em execução", atrasado: "atrasado", concluido: "concluído", futuro: "não iniciado", removido: "removido" };
var l = [];
["concluido", "em-execucao", "atrasado", "futuro"].forEach(function (m) {
if (j[m]) l.push(j[m] + " " + k[m]);
});
return {
data: i,
estados: l.join(" · "),
rodape: c(g)
};
};
b.desenharFaixa = function (e, f, g, h, i, j) {
var k = j || {};
e.fillStyle = k.fundo || "#0b1a2b";
e.fillRect(0, g - h, f, h);
e.fillStyle = k.data || "#ffffff";
e.font = "bold " + Math.round(h * 0.42) + "px Segoe UI, Arial, sans-serif";
e.textBaseline = "middle";
e.fillText(i.data, 16, g - h * 0.62);
if (i.estados) {
e.fillStyle = k.estados || "#7fe0a3";
e.font = Math.round(h * 0.26) + "px Segoe UI, Arial, sans-serif";
e.fillText(i.estados, 16, g - h * 0.24);
}
if (i.rodape) {
e.fillStyle = k.rodape || "rgba(255,255,255,.62)";
e.font = Math.round(h * 0.24) + "px Segoe UI, Arial, sans-serif";
e.textAlign = "right";
e.fillText(i.rodape, f - 16, g - h * 0.32);
e.textAlign = "left";
}
};
b.gravar = function (e, f) {
var g = f || {};
return new Promise(function (h, i) {
var j = b.suportado();
if (!j.ok) { i(new Error(j.motivo)); return; }
if (!e || !e.ok || !e.quadros.length) { i(new Error("Plano de quadros vazio.")); return; }
if (typeof g.desenhar !== "function") { i(new Error("Sem fonte de quadros.")); return; }
var k = Math.max(320, Math.round(d(g.largura, 1280)));
var l = Math.max(240, Math.round(d(g.altura, 720)));
var m = Math.max(38, Math.round(l * 0.075));
var n = a.document.createElement("canvas");
n.width = k; n.height = l;
var o = n.getContext("2d");
if (!o) { i(new Error("Não consegui abrir a tela de montagem do vídeo.")); return; }
var p;
try { p = n.captureStream(0); } catch (z) { i(new Error("Este navegador não deixa gravar o conteúdo da tela.")); return; }
var q = p.getVideoTracks()[0];
if (!q || typeof q.requestFrame !== "function") {
try { p.getTracks().forEach(function (z) { z.stop(); }); } catch (z) {}
i(new Error("Este navegador não deixa controlar os quadros da gravação — o vídeo sairia em branco."));
return;
}
var r = { videoBitsPerSecond: Math.round(d(g.bitrate, 6000000)) };
if (j.mime) r.mimeType = j.mime;
var s;
try { s = new a.MediaRecorder(p, r); }
catch (z) { i(new Error("Não consegui iniciar o gravador: " + z.message)); return; }
var t = [];
s.ondataavailable = function (z) { if (z.data && z.data.size) t.push(z.data); };
s.onerror = function (z) { v(); i(new Error("A gravação falhou no meio.")); };
s.onstop = function () {
v();
var z = new a.Blob(t, { type: j.mime || "video/webm" });
h({ blob: z, ext: j.ext || "webm", nome: j.nome, quadros: e.quadros.length, duracaoSeg: e.duracaoSeg });
};
var u = false;
function v() { try { p.getTracks().forEach(function (z) { z.stop(); }); } catch (z) {} }
b.cancelar = function () { u = true; };
s.start();
var w = 0;
var x = Math.max(1, Math.round(1000 / e.fps));
function y() {
if (u) { try { s.stop(); } catch (C) {} return; }
if (w >= e.quadros.length) { try { s.stop(); } catch (C) {} return; }
var z = e.quadros[w];
var A;
try { A = g.desenhar(z); } catch (C) { A = null; }
if (A && A.canvas) {
try {
o.drawImage(A.canvas, 0, 0, k, l - m);
try { if (a.BimPegarEntorno && a.BimPegarEntorno.carimbar) a.BimPegarEntorno.carimbar(o, k, l - m); } catch (C) {}
var B = b.textoFaixa(z, A.sim, g.rodape);
b.desenharFaixa(o, k, l, m, B, g.cores);
q.requestFrame();
} catch (C) {}
}
w++;
if (typeof g.aoAndar === "function") { try { g.aoAndar(w, e.quadros.length); } catch (C) {} }
a.setTimeout(y, x);
}
a.setTimeout(y, x);
});
};
a.BimVideo = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : this);
