/*RA:70034d81d360b31aa563f8dfb82f835f:77e30fdb79384581dae2b66f067b668c*/
(function (a) {
"use strict";
function b() { return a.FamiliaMalha || null; }
function c(m, n, o) { try { if (a.UI && UI.toast) UI.toast(m, n || "info", o); } catch (p) {} }
function d(m) { return String(m == null ? "" : m).replace(/[&<>"]/g, function (n) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[n]; }); }
function e(m) { var n = /\.([a-z0-9]+)$/i.exec(String(m || "")); return n ? n[1].toLowerCase() : ""; }
function f(m) { return String(m || "").replace(/^.*[\\/]/, "").replace(/\.[^.]+$/, ""); }
function g(m) {
if (m && typeof m.arrayBuffer === "function") return m.arrayBuffer().then(function (n) { return new Uint8Array(n); });
return new Promise(function (n, o) { var p = new FileReader(); p.onload = function () { n(new Uint8Array(p.result)); }; p.onerror = function () { o(p.error || new Error("não consegui ler o arquivo")); }; p.readAsArrayBuffer(m); });
}
function h(m) { var n = new TextDecoder("utf-8").decode(m); return n.charCodeAt(0) === 0xfeff ? n.slice(1) : n; }
function i() {
if (typeof DecompressionStream === "undefined") return null;
return function (m) { var n = new DecompressionStream("deflate-raw"); return new Response(new Blob([m]).stream().pipeThrough(n)).arrayBuffer().then(function (o) { return new Uint8Array(o); }); };
}
function j() { try { var m = a.Auth && Auth._usuario; return m ? String(m._usuarioId || m.uid || m.email || "") : ""; } catch (n) { return ""; } }
function k() { try { return (a.Gestao && Gestao._bimSel) || ""; } catch (m) { return ""; } }
var l = {
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && b()); } catch (m) { return false; } },
interceptar: function (m, n) {
var o = this, p = [], q = [], r = [];
(m || []).forEach(function (s) {
var t = e(s && s.name);
if (t === "opfam" || t === "rfa") p.push(s);
else if (t === "zip") q.push(s);
else if (t === "txt") p.push(s);
else r.push(s);
});
if (p.length) o.receber(p);
q.forEach(function (s) {
g(s).then(function (t) {
return a.BimBcf.zipLer(t, { inflar: i() }).then(function (u) {
var v = Object.keys(u).filter(function (w) { return /\.(opfam|rfa|txt)$/i.test(w) && !/(^|\/)__MACOSX\//.test(w); });
if (!v.some(function (w) { return /\.(opfam|rfa)$/i.test(w); })) { if (typeof n === "function") n([s]); return; }
o.receber(v.map(function (w) { return { name: w.replace(/^.*\//, ""), _bytes: u[w] }; }));
});
})["catch"](function () { if (typeof n === "function") n([s]); });
});
return r;
},
receber: function (m, n) {
var o = this; n = n || {};
if (!b()) { c("O leitor de famílias importadas não carregou.", "erro"); return Promise.resolve({ importadas: [], erros: ["sem leitor"], avisos: [] }); }
var p = (m || []).slice(), q = {};
p.forEach(function (u) { if (e(u.name) === "txt") q[f(u.name).toLowerCase()] = u; });
var r = p.filter(function (u) { return e(u.name) !== "txt"; });
Object.keys(q).forEach(function (u) { if (!r.some(function (v) { return f(v.name).toLowerCase() === u; })) c("\"" + q[u].name + "\": catálogo de tipos sem o .rfa de mesmo nome — arraste os dois juntos.", "aviso", 7000); });
var s = { importadas: [], erros: [], avisos: [] }, t = 0;
return new Promise(function (u) {
(function v() {
if (t >= r.length) { o._concluir(s, n); u(s); return; }
var w = r[t++];
var x = w._bytes ? Promise.resolve(w._bytes) : g(w);
var y = q[f(w.name).toLowerCase()];
var z = y ? (y._bytes ? Promise.resolve(y._bytes) : g(y)).then(function (A) { return h(A); }) : Promise.resolve(null);
Promise.all([x, z]).then(function (A) { return o._lerUm(w.name, A[0], A[1]); }).then(function (A) {
if (!A) return null;
if (!A.ok) { s.erros.push(w.name + ": " + A.erros.join("; ")); return null; }
(A.avisos || []).forEach(function (B) { s.avisos.push(A.familia.nome + ": " + B); });
return o._guardar(A, n).then(function (B) { if (B) s.importadas.push(B); });
})["catch"](function (A) { s.erros.push(w.name + ": " + (A && A.message ? A.message : A)); }).then(v);
})();
});
},
_lerUm: function (m, n, o) {
var p = b(), q = e(m);
if (q === "rfa") {
var r = this._pendentePorNome(f(m));
return p.lerRfa(n, m, { catalogo: o, id: r ? r.id : null });
}
var s = h(n), t;
try { t = JSON.parse(s); } catch (z) { return { ok: false, erros: ["o arquivo não é JSON"] }; }
if (p.ehOpfamV2(t)) {
var u = this._pendentePorNome(t.familia && t.familia.nome), v = null;
if (u) { v = {}; (u.tipos || []).forEach(function (z) { v[String(z.nome).toLowerCase()] = z.id; }); }
return p.lerOpfamV2(t, { id: u ? u.id : null, idsTipo: v });
}
var w = a.OpFormato ? OpFormato.lerFamilia(s, a.Familia.validar) : { ok: false, erros: ["o formato .opfam não carregou"] };
if (!w.ok) return w;
var x = p.desembutir(w.familia);
var y = x.importada && x.importada.ref ? p.geometria(x.importada.ref) : null;
return { ok: true, familia: x, geometria: y, avisos: w.avisos || [], v1: true };
},
_pendentePorNome: function (m) {
var n = String(m || "").trim().toLowerCase(); if (!n || !a.FamiliaUI) return null;
var o = []; try { o = FamiliaUI.biblioteca(); } catch (q) { o = []; }
for (var p = 0; p < o.length; p++) if (o[p].importada && o[p].importada.geometriaPendente && String(o[p].nome).trim().toLowerCase() === n) return o[p];
return null;
},
_guardar: function (m, n) {
var o = this, p = b(), q = m.familia, r = m.geometria;
var s = Promise.resolve(m);
if (q.importada && q.importada.bytes > p.LIMITE_BYTES && r) s = this._perguntarGrande(q).then(function (t) {
if (t === "cancelar") return null;
if (t === "simplificar") { var u = p.simplificar(q, r); c("\"" + q.nome + "\" simplificada: " + Math.round(u.antes / 1024) + " kB → " + Math.round(u.depois / 1024) + " kB.", "ok"); return { familia: u.familia, geometria: u.geometria }; }
return m;
});
return s.then(function (t) {
if (!t) return null;
var u = t.familia, v = t.geometria;
u._origem = "importada";
try { if (a.HidBiblioteca && u.importada && (u.importada.conectores || (n && n.escritorio))) HidBiblioteca.preparar(u, { escritorio: !!(n && n.escritorio) }); } catch (w) {}
u._escopo = { obraId: k() || null };
return o._guardarGeometria(u, v).then(function () {
if (!a.FamiliaUI || !FamiliaUI._salvar(u)) return null;
if (n && n.minha) o._guardarMinha(u);
return u;
});
});
},
_perguntarGrande: function (m) {
var n = String(Math.round(m.importada.bytes / 104857.6) / 10).replace(".", ",");
if (!(a.UI && UI.modal)) return Promise.resolve("simplificar");
return new Promise(function (o) {
UI.modal("Malha grande: " + d(m.nome), "<p>A geometria tem <b>" + n + " MB</b> (" + (m.importada.triangulos || 0).toLocaleString("pt-BR") + " triângulos). Acima de 2 MB o modelo fica pesado para abrir no celular e para subir para a nuvem.</p>" +
"<p class=\"muted\" style=\"font-size:12.5px\">Simplificar junta os vértices muito próximos até caber em ~2 MB. Detalhe pequeno (parafuso, puxador) pode sumir; as medidas e os parâmetros não mudam.</p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); o("cancelar"); } },
{ texto: "Manter assim", classe: "ghost", onClick: function () { UI.fecharModal(); o("manter"); } },
{ texto: "Simplificar", classe: "primary", onClick: function () { UI.fecharModal(); o("simplificar"); } }
]);
});
},
_guardarGeometria: function (m, n) {
var o = b(), p = m.importada && m.importada.ref;
if (!p || !n) return Promise.resolve(true);
o.registrarGeometria(p, n);
var q = o.geometriaParaTexto(n, m.id), r = new TextEncoder().encode(q);
if (typeof a.Idb === "undefined") return Promise.resolve(true);
var s = r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength);
return Idb.set(p, { nome: m.nome + ".geometria.json", tipo: "application/json", dados: s }).then(function () {
try { if (a.ArquivosNuvem) ArquivosNuvem.subir(p, { obraId: k() || "biblioteca", pasta: "familias", nome: m.nome + ".geometria.json", tipo: "application/json" }, r); } catch (t) {}
return true;
}, function () { c("A geometria de \"" + m.nome + "\" ficou só na memória (este navegador não guardou o arquivo).", "aviso"); return true; });
},
_guardarMinha: function (m) {
var n = j(); if (!n || !a.FamiliaUI || !FamiliaUI._ctx || !FamiliaUI._ctx.salvar) return false;
var o = JSON.parse(JSON.stringify(m)); o._escopo = { dono: n, registro: m.id + "@u:" + n };
if (FamiliaUI._esquecerPaleta) FamiliaUI._esquecerPaleta(); FamiliaUI._ixTarefa = null;
try { return !!FamiliaUI._ctx.salvar(o); } catch (p) { return false; }
},
_concluir: function (m, n) {
var o = m.importadas.length;
try { if (a.FamiliaUI) FamiliaUI._sincronizarVisor(); } catch (q) {}
try { if (a.Gestao && Gestao._famAbrir && o) Gestao._famAbrir("biblioteca"); } catch (q) {}
if (o) {
var p = m.importadas.filter(function (q) { return q.importada && q.importada.geometriaPendente; }).length;
c(o + " família(s) importada(s): " + m.importadas.map(function (q) { return q.nome; }).slice(0, 4).join(", ") + (o > 4 ? "…" : "") + "." +
(p ? " " + p + " com geometria pendente (veio do .rfa: converta pelo plugin OrçaPRO for Revit)." : "") + (m.erros.length ? " Não entrou: " + m.erros.join("; ") + "." : ""), m.erros.length || p ? "aviso" : "ok", 9000);
} else if (m.erros.length) c("Não importei: " + m.erros.join("; "), "erro", 9000);
this._ultimo = m;
},
paraMinha: function (m) {
if (!j()) { c("Entre com o seu usuário para ter uma biblioteca só sua.", "aviso"); return false; }
var n = this._guardarMinha(m);
c(n ? "\"" + m.nome + "\" está na sua biblioteca: aparece em todas as suas obras." : "Não consegui guardar na sua biblioteca.", n ? "ok" : "erro");
return n;
},
carregarFaltantes: function (m) {
var n = b(); if (!n || typeof a.Idb === "undefined") return Promise.resolve(0);
var o = (m || []).filter(function (r) { return r && r.geometria === "malha" && r.importada && r.importada.ref && !n.geometria(r.importada.ref) && !(r.importada.geometriaPendente && !r.importada.triangulos); });
var p = this; this._carregando = this._carregando || {};
o = o.filter(function (r) { return !p._carregando[r.importada.ref]; });
if (!o.length) return Promise.resolve(0);
var q = 0;
return Promise.all(o.map(function (r) {
var s = r.importada.ref; p._carregando[s] = 1;
return Idb.get(s).then(function (t) {
if (t && t.dados) return new Uint8Array(t.dados);
if (a.ArquivosNuvem && ArquivosNuvem.ativo()) return ArquivosNuvem.baixar(s).then(function (u) { var v = u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength); return Idb.set(s, { nome: r.nome + ".geometria.json", tipo: "application/json", dados: v }).then(function () { return u; }, function () { return u; }); });
return null;
}).then(function (t) {
if (!t) return;
var u = n.geometriaDeTexto(h(t)); if (u.ok) { n.registrarGeometria(s, u.geometria); q++; }
}, function () {}).then(function () { delete p._carregando[s]; });
})).then(function () { if (q) { try { if (a.BIM && BIM.familiasDefinir && a.FamiliaUI) BIM.familiasDefinir(FamiliaUI.biblioteca({ registro: true })); } catch (r) {} } return q; });
},
explicarConversao: function (m) {
var n = "<p>\"" + d(m.nome) + "\" entrou do <b>.rfa</b> com os tipos e os parâmetros, mas sem a forma 3D: a geometria do .rfa fica num formato fechado do Revit que só o próprio Revit lê. No lugar dela há uma <b>caixa</b> com as medidas do tipo.</p>" +
"<ol style=\"margin:0 0 10px 18px;padding:0;line-height:1.5\"><li>Abra o Revit com o plugin <b>OrçaPRO for Revit</b>.</li><li>Na aba Integração do plugin, use o comando que converte uma pasta de .rfa em <b>.opfam</b> e escolha a pasta com este .rfa.</li>" +
"<li>Arraste o <b>.opfam</b> gerado para o BIM do OrçaPRO.</li></ol><p class=\"muted\" style=\"font-size:12.5px\">A família convertida, de mesmo nome, entra NO LUGAR desta: as peças já colocadas ganham a forma, o vão e os conectores sem precisar recolocar.</p>";
if (a.UI && UI.modal) UI.modal("Geometria pendente — converter pelo plugin", n, [{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return n;
}
};
a.FamiliaImportUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
