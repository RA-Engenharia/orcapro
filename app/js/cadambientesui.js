/*RA:43a3abe33436a0142e964b1aa87d75e7:ffffe0ed528929c5edba931ce5582c41*/
(function (a) {
"use strict";
function b() { return a.CadAmbientes; }
function c() { return a.Bim2D; }
function d() { return a.BIM; }
function e(j) { return Array.isArray(j) ? j : []; }
function f(j) { return String(j == null ? "" : j).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
function g(j) { return j == null || !isFinite(j) ? "—" : (Math.round(j * 100) / 100).toFixed(2).replace(".", ","); }
function h(j, k, l) { try { if (a.UI && a.UI.toast) a.UI.toast(j, k || "ok", l || 7000); } catch (m) {} }
var i = {
_cache: {},
niveis: function () { try { return e(c().niveis()).slice().sort(function (j, k) { return (+j.y || 0) - (+k.y || 0); }); } catch (j) { return []; } },
peDireito: function (j) {
var k = this.niveis(), l;
for (l = 0; l < k.length; l++) if (String(k[l].id) === String(j)) { var m = +k[l].y || 0, n = k[l + 1] ? +k[l + 1].y : null; return n != null && n - m > 1.5 && n - m < 8 ? n - m : 2.8; }
return 2.8;
},
cotaDe: function (j) { var k = 0; this.niveis().forEach(function (l) { if (String(l.id) === String(j)) k = +l.y || 0; }); return k; },
_chave: function (j) {
return String(j) + "|" + e(c().cadLista(j)).map(function (k) { return [k.id, k.dx, k.dy, k.rot || 0, c()._cadMem && c()._cadMem[k.id] ? 1 : 0].join(","); }).join(";");
},
analisar: function (j) {
var k = b(), l = c(); if (!k || !l || !l.cadGeometria) return null;
var m = this._chave(j); if (this._cache[m]) return this._cache[m];
var n = l.cadGeometria(j, true);
if (!n.ids.length) return null;
var o, p, q;
if (n.ids.length > 1) {
var r = null;
n.ids.forEach(function (w) {
var x = l.cadGeometria(j, true, w); if (!x.segs.length) return;
var y = k.paredes(x.segs), z = k.ambientes(x.segs, x.textos, y);
var A = [e(z.ambientes).length, e(y.paredes).length];
if (!r || A[0] > r.nota[0] || (A[0] === r.nota[0] && A[1] > r.nota[1])) r = { id: w, par: y, am: z, nota: A };
});
if (r) {
o = r.par; p = r.am;
var s = [], t = n.ins.filter(function (w) {
var x = s.some(function (y) { return y.nome === w.nome && Math.abs(y.x - w.x) < 0.3 && Math.abs(y.y - w.y) < 0.3; });
if (!x) s.push(w); return !x;
});
q = k.loucas(t, o, p.ambientes);
}
}
if (!o) { o = k.paredes(n.segs); p = k.ambientes(n.segs, n.textos, o); q = k.loucas(n.ins, o, p.ambientes); }
var u = { nivelId: j, geo: { linhas: n.segs.length, textos: n.textos.length, blocos: n.ins.length, semCamadas: n.semCamadas, ids: n.ids }, paredes: o, ambientes: p, loucas: q };
var v = this; Object.keys(this._cache).forEach(function (w) { if (w.split("|")[0] === String(j)) delete v._cache[w]; });
this._cache[m] = u;
return u;
},
_ligado: function (j, k) { return e(c().cadLista(j)).some(function (l) { return l.cadRef && l.cadRef[k]; }); },
paredesRef: function () {
var j = this, k = [], l = c(); if (!l || !l.cadLista || !b()) return k;
if (l.estado && !Object.keys((l.estado() || {}).cad || {}).length) return k;
this.niveis().forEach(function (m) {
if (!j._ligado(m.id, "paredes")) return;
var n = null; try { n = j.analisar(m.id); } catch (r) { n = null; }
if (!n) return;
var o = +m.y || 0, p = j.peDireito(m.id), q = j._ligado(m.id, "vol");
n.paredes.paredes.forEach(function (r, s) {
k.push({ id: "cadref-" + m.id + "-" + s, uid: "cad:" + m.id + ":" + s, a: { x: r.x1, z: r.y1 }, b: { x: r.x2, z: r.y2 }, espessura: r.espessura, altura: p, base: o, cad: true, volume: q });
});
});
return k;
},
atualizar3d: function () { var j = d(); try { return j && j.cadRefVolume ? j.cadRefVolume(this.paredesRef()) : 0; } catch (k) { return 0; } },
_marcar: function (j, k, l) {
var m = c(), n = m.estado(), o = (n.cad && n.cad[j]) || [];
o.forEach(function (p) { p.cadRef = { paredes: !!k, vol: !!l }; });
m._gravar();
},
_tipo: function (j) {
var k = a.HidFamilias, l = k && k.porId ? k.porId(j) : null; if (!l) return null;
var m = e(l.tipos).filter(function (n) { return !n.oculta; })[0] || e(l.tipos)[0];
return m ? { fam: l, tipo: m } : null;
},
_medidas: function (j, k) {
var l = d(), m = null; try { m = l && l.familiaAvaliar ? l.familiaAvaliar(j, k, {}) : null; } catch (o) { m = null; }
var n = m ? (m.caixaObstaculo || m.caixa) : null; if (!n || !isFinite(n.x0)) return null;
return { x0: n.x0, x1: n.x1, z0: m.faceParede != null && isFinite(+m.faceParede) ? +m.faceParede : n.z0 };
},
aplicar: function (j, k) {
k = k || {};
var l = this, m = b(), n = d(), o = this.analisar(j);
if (!o) return { ok: false, erro: "Este nível não tem desenho CAD vinculado." };
if (!n || !n.editarLote) return { ok: false, erro: "Abra o modelo 3D (BIM) para gravar os ambientes e as louças." };
this._marcar(j, k.paredes !== false, k.paredes !== false && k.vol !== false);
var p = null; try { p = n.editarEstado().estado; } catch (y) { p = null; }
var q = []; if (p) { e(p.ambientes).forEach(function (y) { q.push(String(y.id)); }); e(p.separadores).forEach(function (y) { q.push(String(y.id)); }); e(p.familias).forEach(function (y) { q.push(String(y.id)); }); }
var r = [], s = { ok: true, paredes: o.paredes.paredes.length, ambientes: 0, loucas: [], semParede: [], porAmbiente: {} };
if (k.ambientes !== false) {
var t = "cadamb-" + j + "-";
m.opsAmbientes(o.ambientes.ambientes, j, t, q).forEach(function (y) { r.push(y); });
s.ambientes = o.ambientes.ambientes.length;
}
if (k.loucas !== false) {
var u = "cadlc-" + j + "-", v = this.cotaDe(j);
q.forEach(function (y) { if (y.indexOf(u) === 0) r.push({ op: "apagar", id: y }); });
var w = o.loucas.auto.map(function (y) { return { it: y, sub: y.sub }; });
o.loucas.conferir.forEach(function (y, z) { var A = k.confirmados && k.confirmados[z]; if (A) w.push({ it: y, sub: A }); });
w.forEach(function (y, z) {
var A = m.FAM_DO_SUB[y.sub], B = A ? l._tipo(A) : null;
if (!B) { s.semParede.push(y.it.nome + ": família de " + y.sub + " não carregada"); return; }
var C = v;
if (y.sub === "pia") { try { var D = a.HidKit && a.HidKit.alturaInstalacao ? a.HidKit.alturaInstalacao(A, B.tipo.nome) : null; if (D && D.ok) C = v + D.valor; } catch (G) {} }
var E = m.opLouca(y.it, u + (z + 1), A, B.tipo.id, C, l._medidas(A, B.tipo.id));
if (!E) { s.semParede.push(y.it.nome + " (" + (y.it.ambiente || "sem ambiente") + "): sem parede para encostar"); return; }
r.push(E);
var F = y.it.ambiente || "Fora dos ambientes";
(s.porAmbiente[F] = s.porAmbiente[F] || []).push(m.ROT_SUB[y.sub] || y.sub);
s.loucas.push({ nome: y.it.nome, sub: y.sub, ambiente: F, id: E.id });
});
}
if (r.length) {
var x = false;
try { x = !!n.editarLote({ op: "lote", id: "lcad" + Date.now().toString(36), origem: "cad-ambientes", pedido: "Do desenho: ambientes e louças", ops: r }); } catch (y) { x = false; }
if (!x) return { ok: false, erro: "O editor recusou os ambientes/louças do desenho." };
}
s.volumetria = this.atualizar3d();
return s;
},
abrir: function (j) {
var k = this, l = a.UI; if (!l || !l.modal) return null;
var m = null; try { m = this.analisar(j); } catch (y) { m = null; }
var n = ""; this.niveis().forEach(function (y) { if (String(y.id) === String(j)) n = y.nome; });
if (!m) { h("Este nível não tem desenho CAD vinculado.", "aviso"); return null; }
var o = m.ambientes, p = m.loucas, q = ["", "bacia", "lavatorio", "chuveiro", "pia", "tanque"];
var r = [];
if (m.geo.semCamadas) r.push("Este vínculo foi feito antes desta versão e não guardou as camadas nem os blocos: as paredes saem só pela geometria e as louças não aparecem. Para o resultado completo, remova o vínculo e vincule o DWG de novo.");
if (!m.paredes.paredes.length) r.push("Não reconheci parede neste desenho (" + m.geo.linhas + " linhas). O traçado continua sem parede neste nível.");
else if (m.paredes.criterio !== "camada") r.push("O desenho não tem camada de parede (PAREDE, ALVENARIA, REBOCO…): as paredes saíram só pela geometria (pares de linhas paralelas) e podem faltar ou sobrar.");
if (o.motivo) r.push("Ambientes: " + o.motivo + ".");
var s = o.ambientes.map(function (y) {
var z = y.areaDesenho ? Math.abs(y.area - y.areaDesenho) / y.areaDesenho : null;
return "<tr><td>" + f(y.nome) + '</td><td style="text-align:right">' + g(y.area) + ' m²</td><td style="text-align:right">' + (y.areaDesenho ? g(y.areaDesenho) + " m²" + (z > 0.15 ? ' <span title="a área achada difere da escrita no desenho: confira o contorno na planta" style="color:var(--aviso,#a60)">⚠</span>' : "") : '<span class="muted">—</span>') + "</td></tr>";
}).join("");
var t = o.abertos.map(function (y) { return "<li><b>" + f(y.nome) + "</b>: " + f(y.motivo) + "</li>"; }).join("");
var u = p.auto.map(function (y) { return "<li>" + f(b().ROT_SUB[y.sub] || y.sub) + " — bloco <i>" + f(y.nome) + "</i>" + (y.ambiente ? " em <b>" + f(y.ambiente) + "</b>" : "") + "</li>"; }).join("");
var v = p.conferir.map(function (y, z) {
return '<div style="display:flex;gap:8px;align-items:center;padding:4px 0;border-bottom:1px solid var(--linha);font-size:12.5px"><span style="flex:1;min-width:0">' + f(y.regra || y.motivo || y.nome) + "</span>" +
'<select data-cadlc="' + z + '">' + q.map(function (A) { return '<option value="' + A + '"' + (A === (y.sugestao || y.sub || "") ? " selected" : "") + ">" + (A ? f(b().ROT_SUB[A]) : "Não é louça") + "</option>"; }).join("") + "</select>" +
'<label style="display:flex;gap:4px;align-items:center;margin:0"><input type="checkbox" data-cadlc-ok="' + z + '"> confirmo</label></div>';
}).join("");
var w = '<div id="cad-amb" style="font-size:13px">' +
'<p class="muted" style="margin:0 0 8px">' + f(n) + ": o desenho vinculado vira <b>referência</b> do projeto — as paredes entram no Traçado automático e no 3D, mas <b>não</b> são modeladas nem orçadas.</p>" +
(r.length ? '<div style="border:1px solid var(--aviso,#c80);border-radius:10px;padding:6px 10px;margin-bottom:8px">' + r.map(f).join("<br>") + "</div>" : "") +
'<label style="display:flex;gap:6px;align-items:center;margin:0 0 4px"><input type="checkbox" id="cad-amb-par" checked> <b>' + m.paredes.paredes.length + " paredes de referência</b> para o traçado do hidro (pé-direito " + g(this.peDireito(j)) + " m)</label>" +
'<label style="display:flex;gap:6px;align-items:center;margin:0 0 8px"><input type="checkbox" id="cad-amb-vol" checked> Mostrar a volumetria dessas paredes no 3D (cinza translúcido, fora do orçamento)</label>' +
'<label style="display:flex;gap:6px;align-items:center;margin:0 0 4px"><input type="checkbox" id="cad-amb-amb"' + (o.ambientes.length ? " checked" : " disabled") + "> <b>" + o.ambientes.length + " ambientes</b> com o nome do desenho</label>" +
(o.ambientes.length ? '<table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:6px"><tr class="muted"><td>Ambiente</td><td style="text-align:right">Área achada</td><td style="text-align:right">No desenho</td></tr>' + s + "</table>" : "") +
(t ? '<details style="margin-bottom:8px"' + (o.ambientes.length ? "" : " open") + '><summary style="cursor:pointer">Nomes que não viraram ambiente (' + o.abertos.length + ")</summary><ul style=\"margin:4px 0 0 18px;padding:0\">" + t + "</ul></details>" : "") +
'<label style="display:flex;gap:6px;align-items:center;margin:0 0 4px"><input type="checkbox" id="cad-amb-lc"' + (p.auto.length + p.conferir.length ? " checked" : " disabled") + "> <b>Louças pelos blocos</b>: " + p.auto.length + " reconhecida(s) pelo nome" + (p.conferir.length ? ", " + p.conferir.length + " para conferir" : "") + "</label>" +
(u ? '<ul style="margin:0 0 6px 18px;padding:0;font-size:12.5px">' + u + "</ul>" : "") +
(v ? '<div id="cad-amb-conf" style="margin:4px 0 6px"><div class="muted" style="font-size:11.5px">Blocos sem nome: a sugestão vem do tamanho e do cômodo — só entra o que você confirmar.</div>' + v + "</div>" : "") +
"</div>";
var x = l.modal("Paredes, ambientes e louças do desenho", w, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { l.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var y = function (C) { var D = document.getElementById(C); return !!(D && D.checked && !D.disabled); };
var z = {};
[].slice.call(document.querySelectorAll("#cad-amb [data-cadlc-ok]")).forEach(function (C) { var D = C.getAttribute("data-cadlc-ok"), E = document.querySelector('#cad-amb select[data-cadlc="' + D + '"]'); if (C.checked && E && E.value) z[D] = E.value; });
var A = { paredes: y("cad-amb-par"), vol: y("cad-amb-vol"), ambientes: y("cad-amb-amb"), loucas: y("cad-amb-lc"), confirmados: z };
l.fecharModal();
var B = k.aplicar(j, A); k._ultimo = B;
if (!B.ok) { h(B.erro, "erro", 9000); return; }
k.resumo(j, B, A);
} }
]);
return x;
},
resumo: function (j, k, l) {
var m = a.UI, n = k.porAmbiente, o = Object.keys(n);
var p = "<p>" + (l.paredes ? "<b>" + k.paredes + " paredes de referência</b> ligadas para o Traçado automático" + (k.volumetria ? " e " + k.volumetria + " na volumetria do 3D" : "") + ". " : "Paredes de referência desligadas. ") +
(l.ambientes ? "<b>" + k.ambientes + " ambientes</b> gravados com o nome do desenho." : "") + "</p>" +
(o.length ? "<p><b>Louças por ambiente</b></p><ul>" + o.map(function (q) { return "<li><b>" + f(q) + "</b>: " + n[q].map(f).join(", ") + "</li>"; }).join("") + "</ul>" : (l.loucas ? "<p>Nenhuma louça entrou.</p>" : "")) +
(k.semParede.length ? '<p style="color:var(--aviso,#a60)">Ficou de fora: ' + k.semParede.map(f).join("; ") + ".</p>" : "") +
'<p class="muted">Agora rode <b>Hidrossanitário › Traçado automático</b>. Ctrl+Z desfaz ambientes e louças de uma vez.</p>';
try { if (m && m.modal) m.modal("Do desenho para o projeto", '<div id="cad-amb-resumo">' + p + "</div>", [{ texto: "OK", classe: "primary", onClick: function () { m.fecharModal(); } }]); } catch (q) {}
}
};
if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("bim:modelos", function () { setTimeout(function () { try { if (i.paredesRef().length) i.atualizar3d(); } catch (j) {} }, 300); });
a.CadAmbientesUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
