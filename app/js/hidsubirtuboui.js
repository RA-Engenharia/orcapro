/*RA:aefb17bb73c60f9cc62f6d757b96ec14:b64d9a8d26a6f680d2cae50ec9996b40*/
(function (a) {
"use strict";
function b(f) { return a[f] || null; }
function c(f) { return Array.isArray(f) ? f : []; }
function d(f) { try { if (a.BimShell && BimShell.status) BimShell.status(f); } catch (g) {} }
var e = {
VERSAO: 1, cm: 5, ultimo: null, perguntarCm: null,
_ativo: function () { var f = a.BimPrevia; if (!f || typeof f.hidro !== "function") return true; try { return !!f.hidro(); } catch (g) { return true; } },
_idDe: function (f) { return String(f == null ? "" : f).replace(/^edit:/, ""); },
_alvo: function (f) {
var g = b("HidKitUI"), h = b("HidSubirTubo"); if (!g || !g._ctx || !h || !e._ativo()) return null;
var i = g._ctx(); if (!i) return null;
var j = e._idDe(f); return h.podeSubir(i.estado, j).ok ? { c: i, id: j } : null;
},
planejar: function (f, g, h) {
var i = b("HidKitUI"), j = b("HidSubirTubo"), k = e._alvo(f);
if (!k || !i || !i._planoCorrigir) { d("Subir trecho: selecione um tubo horizontal do hidrossanitário."); return null; }
var l = Number(String(g).replace(",", ".")); if (!isFinite(l) || !(l > 0)) { d("Subir trecho: informe quantos cm (maior que zero)."); return null; }
var m = (h < 0 ? -1 : 1) * l / 100;
var n = j.subirTrecho(k.c.estado, k.id, m, { avaliarFam: k.c.avaliarFam });
e.ultimo = n;
if (!n.ok) { d((h < 0 ? "Descer" : "Subir") + " trecho: " + n.erro); return null; }
if (i._plano) i.cancelarTracado();
var o = i._planoCorrigir(k.c, { ops: n.ops, textos: [n.mensagem], mudados: n.ids, apagados: [], restam: [] }, (h < 0 ? "Descer" : "Subir") + " trecho — " + k.id);
o.prefixo = "hidsubirtubo";
c(n.avisos).forEach(function (p) { o.avisos.push({ texto: p, elementos: n.ids }); });
i._plano = o; i._planoUids = [];
i._previa(o.ops); i._cardMostrar(o);
d("Prévia: " + n.mensagem + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
return o;
},
subir: function (f, g) { return e.planejar(f, g == null ? e.cm : g, +1); },
descer: function (f, g) { return e.planejar(f, g == null ? e.cm : g, -1); },
secaoPaleta: function (f) {
if (c(f).length !== 1) return null;
var g = e._alvo(f[0]); if (!g) return null;
var h = g.id;
return { nome: "Subir / descer trecho", params: [
{ id: "hid:subir-cm", rotulo: "Distância", unidade: "cm", tipo: "numero", passo: "1", valor: e.cm, aoMudar: function (i) { if (isFinite(i) && i > 0) e.cm = i; } },
{ id: "hid:subir-ok", rotulo: "Trecho conectado", tipo: "botao", rotuloBotao: "▲ Subir trecho", fn: function () { e.subir(h); } },
{ id: "hid:descer-ok", rotulo: "", tipo: "botao", rotuloBotao: "▼ Descer trecho", fn: function () { e.descer(h); } }] };
},
_pedir: function (f) {
if (typeof e.perguntarCm === "function") return e.perguntarCm(f, e.cm);
try { return a.prompt ? a.prompt(f + " o trecho quantos cm?", String(e.cm)) : null; } catch (g) { return null; }
},
itensMenu: function (f) {
f = f || {}; if (!f.uid || !e._alvo(f.uid)) return [];
var g = f.uid;
function h(i) { var j = e._pedir(i < 0 ? "Descer" : "Subir"); if (j == null || j === "") return; var k = Number(String(j).replace(",", ".")); if (isFinite(k) && k > 0) e.cm = k; e.planejar(g, j, i); }
return [{ id: "hid-subir-trecho", rotulo: "Subir trecho…", fn: function () { h(+1); } }, { id: "hid-descer-trecho", rotulo: "Descer trecho…", fn: function () { h(-1); } }];
}
};
a.HidSubirTuboUI = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
