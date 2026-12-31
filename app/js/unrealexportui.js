/*RA:97c030d891acb0ef26355683188100de:3a5b1d5f6ab5da05843e33e5670d1dc8*/
(function (a) {
"use strict";
function b() { return a.UnrealExport; }
function c() { return a.BimRender; }
function d() { return a.BIM; }
function e(j, k, l) { try { if (a.UI && a.UI.toast) a.UI.toast(j, k || "info", l); } catch (m) {} }
function f(j) {
return new Promise(function (k, l) {
j.toBlob(function (m) {
if (!m) return l(new Error("o navegador não gerou a imagem"));
var n = new FileReader();
n.onload = function () { k({ bytes: new Uint8Array(n.result), mime: "image/png" }); };
n.onerror = l; n.readAsArrayBuffer(m);
}, "image/png");
});
}
function g(j, k) {
return new Promise(function (l) {
var m = new Image();
m.onerror = function () { l(null); };
m.onload = function () {
try {
var n = document.createElement("canvas"); n.width = m.naturalWidth; n.height = m.naturalHeight;
var o = n.getContext("2d"); o.drawImage(m, 0, 0);
var p = o.getImageData(0, 0, n.width, n.height), q = p.data, r = [], s, t, u;
for (s = 0; s < 3; s++) {
r[s] = new Uint8Array(256);
for (t = 0; t < 256; t++) {
var v = t <= 10 ? t / 255 / 12.92 : Math.pow((t / 255 + 0.055) / 1.055, 2.4);
v = Math.min(1, v * k[s]);
r[s][t] = Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055));
}
}
for (u = 0; u < q.length; u += 4) { q[u] = r[0][q[u]]; q[u + 1] = r[1][q[u + 1]]; q[u + 2] = r[2][q[u + 2]]; }
o.putImageData(p, 0, 0);
f(n).then(l, function () { l(null); });
} catch (w) { l(null); }
};
m.src = j;
});
}
function h(j) {
var k = j.fonte;
try {
if (k.url && k.tinta) return g(k.url, k.tinta);
if (k.url) {
return fetch(k.url).then(function (o) {
if (!o.ok) throw new Error(o.status);
return o.arrayBuffer();
}).then(function (o) {
var p = new Uint8Array(o);
var q = p[0] === 0x89 && p[1] === 0x50 ? "image/png" : (p[0] === 0xFF && p[1] === 0xD8 ? "image/jpeg" : "");
return q ? { bytes: p, mime: q } : null;
})["catch"](function () { return null; });
}
var l = document.createElement("canvas");
if (k.imagem) {
l.width = Math.min(2048, k.imagem.naturalWidth || k.imagem.width); l.height = Math.min(2048, k.imagem.naturalHeight || k.imagem.height);
l.getContext("2d").drawImage(k.imagem, 0, 0, l.width, l.height);
} else {
l.width = k.w; l.height = k.h;
var m = l.getContext("2d"), n = m.createImageData(k.w, k.h);
n.data.set(k.pixels);
m.putImageData(n, 0, 0);
}
return f(l)["catch"](function () { return null; });
} catch (o) { return Promise.resolve(null); }
}
var i = {
ativo: function () { try { return !!(c() && c().ativo() && b() && a.BimBcf); } catch (j) { return false; } },
registrar: function (j) {
var k = a.BimRibbon, l = this;
if (!this.ativo() || !k || !j) return false;
k.acrescentar("vista", "Vista", "Apresentação", [
{ id: "unreal", rotulo: "Twinmotion\ne Unreal", icone: "baixar", grande: true, dica: "Leva o projeto para o Twinmotion ou a Unreal Engine: geometria, materiais e luminárias (na Unreal, também sol, câmeras e passeio). Dali saem as imagens, o vídeo e o programa para o cliente." }
]);
j.unreal = function () { l.abrir(); return true; };
return true;
},
abrir: function () {
var j = this, k = a.UI;
if (!k || !k.modal) return this.exportar({});
k.modal("Exportar para Twinmotion e Unreal",
'<p style="margin:0 0 8px">Gera um arquivo .zip para abrir no Twinmotion (mais simples) ou na Unreal Engine 5. Só o computador que renderiza precisa do programa; quem recebe o resultado não instala nada.</p>' +
'<p style="margin:0 0 8px">O sol é o da data e hora escolhidas no painel Render.</p>' +
'<p><label><input type="checkbox" id="ue-portas" checked> Portas abertas no passeio</label></p>' +
'<p><label>Imagens <select id="ue-img" style="max-width:100%"><option value="3840x2160">4K (3840 × 2160)</option><option value="7680x4320">8K (7680 × 4320, placa de vídeo forte)</option></select></label></p>' +
'<p class="muted" style="font-size:12px;margin:0">O arquivo leva o projeto inteiro: envie só a quem pode vê-lo.</p>' +
'<p id="ue-msg" role="status" style="margin:8px 0 0"></p>',
[{ texto: "Cancelar", onClick: function () { k.fecharModal(); } },
{ texto: "Exportar", classe: "primary", onClick: function () {
var l = document.getElementById("ue-portas"), m = document.getElementById("ue-img"), n = document.getElementById("ue-msg");
var o = String(m ? m.value : "3840x2160").split("x");
if (n) n.textContent = "Lendo o modelo…";
j.exportar({ portas: !l || l.checked, largura: +o[0], altura: +o[1], aviso: function (p) { if (n) n.textContent = p; } });
} }]);
},
exportar: function (j) {
var k = j || {}, l = this;
var m = k.aviso || function () {};
if (this.ocupado) return Promise.resolve(null);
this.ocupado = true;
return a.RenderMat.carregar().then(function () {
var n = c(), o = n._ext, p = null, q, r;
if (k.portas !== false && d() && d().portasAbertasPoses) p = d().portasAbertasPoses();
try { q = n.extrair({ poses: p }); r = n.ambiente(); }
finally { n._ext = o; }
if (!q || !q.grupos.length) throw new Error("não há o que exportar: abra ou modele algo primeiro");
var s = { grupos: q.grupos, materiais: q.materiais };
var t = b().texturasDe(s), u = {}, v = 0;
var w = 0;
function x() {
if (w >= t.length) return Promise.resolve();
var A = t[w++];
return h(A).then(function (B) {
if (B) u[A.chave] = B;
m("Preparando as texturas: " + (++v) + " de " + t.length);
return x();
});
}
var y = [], z;
for (z = 0; z < 8; z++) y.push(x());
return Promise.all(y).then(function () {
return fetch("bim/unreal/montar_na_unreal.py").then(function (A) {
if (!A.ok) throw new Error("não achei o roteiro da Unreal na instalação (bim/unreal)");
return A.text();
});
}).then(function (A) {
m("Montando o arquivo…");
var B = l.nomeProjeto();
var C = null; try { C = d().editarEstado(); } catch (K) {}
var D = b().comodosDe(C && C.estado && C.estado.ambientes, q.origem);
var E = D.length ? Math.min.apply(null, D.map(function (K) { return K.y; })) : (q.chao ? q.chao.y - q.origem[1] : null);
var F = b().dadosRoteiro({
solo: E, nome: B, cena: s, camera: q.camera, comodos: D, luzes: q.luzes.map(function (K) { var L = JSON.parse(JSON.stringify(K)); L.ligada = n.luzLigada(K.id); return L; }),
sol: r.sol.lux > 0 ? r.sol : null, largura: k.largura, altura: k.altura
});
var G = b().montarGLB(s, u, { nome: B, luzes: F.luzes });
var H = a.BimBcf.zipEscrever({ "projeto.glb": G.bytes, "montar_na_unreal.py": b().roteiro(A, F), "LEIA-ME.txt": b().leiaMe(B) });
var I = "nativbim-unreal-" + b().ascii(B).toLowerCase() + ".zip";
if (!k.semBaixar) l.baixar(I, H);
var J = { nome: I, bytes: H, faltaram: G.faltaram.length, pecas: G.json.meshes.length, luzes: F.luzes.length, cameras: F.cameras.length, portas: p ? Object.keys(p).length : 0 };
m("Pronto: " + I + " (" + Math.round(H.length / 1048576) + " MB)" + (J.faltaram ? " — " + J.faltaram + " textura(s) não carregaram e saíram só na cor" : "") + ".");
return J;
});
}).then(function (n) { l.ocupado = false; return n; }, function (n) {
l.ocupado = false;
var o = "Não consegui exportar: " + (n && n.message || n) + ".";
m(o); e(o, "erro", 9000);
try { console.error(n); } catch (p) {}
return null;
});
},
nomeProjeto: function () {
try { var j = c().obraKey(), k = a.Store && a.Store.get ? a.Store.get("obras", j) : null; if (k && k.nome) return k.nome; } catch (l) {}
return "Projeto";
},
baixar: function (j, k) {
var l = URL.createObjectURL(new Blob([k], { type: "application/zip" }));
var m = document.createElement("a"); m.href = l; m.download = j;
document.body.appendChild(m); m.click(); m.parentNode.removeChild(m);
setTimeout(function () { URL.revokeObjectURL(l); }, 60000);
}
};
a.UnrealExportUI = i;
})(typeof window !== "undefined" ? window : this);
