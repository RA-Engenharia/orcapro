/*RA:8703c9feb83788a2c9f49d25bf4f96de:2852f8c4de4ffe1d93a7db9411206187*/
(function (a) {
"use strict";
function b() { return a.BimRender; }
function c() { return a.RenderMat; }
function d(n, o) { try { return a.Icones && a.Icones.get ? a.Icones.get(n, o || 15) : ""; } catch (p) { return ""; } }
function e(n, o, p) { try { if (a.UI && a.UI.toast) a.UI.toast(n, o || "info", p); } catch (q) {} }
function f(n) { return String(n == null ? "" : n).replace(/[&<>"']/g, function (o) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[o]; }); }
function g(n) { try { return new URL("js/" + n, document.baseURI).href; } catch (o) { return "js/" + n; } }
function h(n) { var o = Math.floor(n / 60), p = Math.round(n % 60); return ("0" + o).slice(-2) + ":" + ("0" + p).slice(-2); }
function i(n) { var o = String(n || "12:00").split(":"); return (+o[0] || 0) * 60 + (+o[1] || 0); }
var j = "orcapro:bim:render-vivo";
function k() { try { return JSON.parse(a.localStorage.getItem(j) || "{}") || {}; } catch (n) { return {}; } }
function l(n) { try { a.localStorage.setItem(j, JSON.stringify(n)); } catch (o) {} }
var m = {
ligado: function () { try { return !!(a.BimPrevia && a.BimPrevia.renderVivo && a.BimPrevia.renderVivo()); } catch (n) { return false; } },
vivo: null, motor: null, _tela: null, _cena: null, _refino: { ativo: false, visivel: false, amostras: 0 },
ambiente: function (n) {
var o = b(), p = Object.assign({}, o.cfg(), this.sobreAmb || {} ), q = o.local(), r = c(), s = n || o.horaEfetiva(q), t = o.fuso(q);
var u = r.sol({ lat: q.lat, lon: q.lon, data: p.data, hora: s, fuso: t, norte: q.norte }) || { elevacao: 45, azimute: 0, direcao: [0, 0.7071, -0.7071] };
var v = r.iluminanciaSolar(u.elevacao, p.nuvens), w = r.corSolar(u.elevacao);
var x = r.ceu({ largura: 1024, altura: 512, elevacao: u.elevacao, solDir: u.direcao, nuvens: p.nuvens });
return { local: q, hora: s, fuso: t, sol: { elevacao: u.elevacao, azimute: u.azimute, direcao: u.direcao, lux: v, cor: w.cor, K: w.K }, ceu: x };
},
_comCeuFoto: function (n) {
var o = k(), p = (this.sobreAmb && this.sobreAmb.ceu) || o.ceu || "auto"; if (p === "calculado") return Promise.resolve(n);
var q = Object.assign({}, b().cfg(), this.sobreAmb || {}), r = this, s = this.vivo;
var t = function () { if (r.vivo && r.vivo === s && r._am) r.hora(r._am.hora); };
return import(g("bimceuhdri.js")).then(function (u) {
return u.ceuFoto({ id: p === "auto" ? null : p, elevacao: n.sol.elevacao, nuvens: q.nuvens || 0, solDir: n.sol.direcao, ref: n.ceu, resolucao: "2k", aoChegar: t });
}).then(function (u) { if (u) { n.ceu = u; n.ceuFoto = u.foto; } return n; })["catch"](function (u) { try { console.warn("céu fotografado:", u); } catch (v) {} return n; });
},
_cenaDe: function (n, o) { var p = b()._cenaDe(n, o); p.sol = o.sol.lux > 0 ? { direcao: o.sol.direcao, lux: o.sol.lux, cor: o.sol.cor } : null; p.origem = n.origem; return p; },
_wb: function () { var n = b().plano(); return n.wb; },
_aba: function () {
var n = a.Gestao, o = "render-vivo", p = null, q = this._nomeAba || "Render ao vivo";
if (n && n._bimVxCriarTela && n._bimVxEst && n._bimVxAtivar) {
var r = n._bimVxEst(), s = r.lista.filter(function (w) { return w.id === o; })[0];
p = s ? document.querySelector('.bim-tela[data-vista="' + o + '"]') || null : null;
if (!p) { p = n._bimVxCriarTela(o, q); if (p && !s) r.lista.push({ id: o, nome: q, janela: null, tipo: "render" }); }
else if (s) s.nome = q;
if (p) { p.classList.add("bim-tela-render"); n._bimVxAtivar(o); }
}
if (!p) {
p = document.createElement("div");
p.style.cssText = "position:fixed;inset:0;z-index:9000;background:#0d0f13";
document.body.appendChild(p);
}
if (!p.style.position) p.style.position = "relative";
var t = k();
p.innerHTML =
'<div data-rv="palco" style="position:absolute;inset:0;background:#0d0f13;overflow:hidden"></div>' +
'<canvas data-rv="foto" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none;transition:opacity .25s"></canvas>' +
'<div data-rv="barra" style="position:absolute;left:10px;top:10px;right:10px;z-index:4;display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:12px;color:#eef0f4">' +
'<div style="display:flex;gap:2px;background:rgba(10,12,16,.72);border-radius:8px;padding:3px">' +
'<button type="button" class="btn sm" data-rva="orbita" title="Arrastar: girar · botão direito ou Shift: mover · roda: aproximar">' + d("orbita") + ' Órbita</button>' +
'<button type="button" class="btn sm" data-rva="caminhar" title="W A S D: andar · arrastar: olhar · Q/E: descer/subir · Shift: correr">' + d("caminhar") + ' Caminhar</button></div>' +
'<label style="display:flex;gap:6px;align-items:center;background:rgba(10,12,16,.72);border-radius:8px;padding:4px 10px">' + d("sol") + ' <span data-rv="hora-txt">--:--</span>' +
'<input type="range" data-rv="hora" min="330" max="1170" step="5" style="width:150px"></label>' +
'<label style="display:flex;gap:6px;align-items:center;background:rgba(10,12,16,.72);border-radius:8px;padding:4px 10px">Exposição <input type="range" data-rv="comp" min="-2" max="2" step="0.1" value="' + (t.comp || 0) + '" style="width:90px"></label>' +
'<select data-rv="ceu" title="Céu (foto de céu real, calibrada na luz da obra)" style="background:rgba(10,12,16,.85);color:#eef0f4;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:4px 6px"><option value="auto">Céu: automático</option><option value="calculado">Céu: calculado</option></select>' +
'<select data-rv="qual" title="Qualidade" style="background:rgba(10,12,16,.85);color:#eef0f4;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:4px 6px">' +
["leve", "alta", "ultra"].map(function (w) { return '<option value="' + w + '"' + ((t.qual || "ultra") === w ? " selected" : "") + ">" + { leve: "Leve", alta: "Alta", ultra: "Ultra (placa dedicada)" }[w] + "</option>"; }).join("") + "</select>" +
'<label style="display:flex;gap:6px;align-items:center;background:rgba(10,12,16,.72);border-radius:8px;padding:4px 10px" title="Parou a câmera, a foto física (path tracing) assume a mesma vista"><input type="checkbox" data-rv="refino"' + (t.refino === false ? "" : " checked") + "> Foto física ao parar</label>" +
'<label style="display:flex;gap:6px;align-items:center;background:rgba(10,12,16,.72);border-radius:8px;padding:4px 10px" title="Grama em 3D perto da câmera, árvores e arbustos com vento em volta da casa. Ligado, a foto física espera (ela não conhece o entorno)"><input type="checkbox" data-rv="entorno"' + (t.entorno === false ? "" : " checked") + "> Entorno</label>" +
'<button type="button" class="btn sm" data-rva="png">' + d("baixar") + " Imagem</button>" +
'<button type="button" class="btn sm" data-rva="fechar">' + d("fechar") + " Fechar</button>" +
'<span data-rv="estado" style="margin-left:auto;background:rgba(10,12,16,.72);border-radius:8px;padding:4px 10px;font-variant-numeric:tabular-nums"></span>' +
"</div>" +
'<div data-rv="dica" style="position:absolute;left:10px;bottom:10px;z-index:4;font-size:11.5px;color:#cfd4dc;background:rgba(10,12,16,.6);border-radius:8px;padding:4px 10px">Arraste para girar · botão direito para mover · roda para aproximar · Caminhar: W A S D</div>';
if (this.modoCena) { var u = p.querySelector('[data-rv="barra"]'), v = p.querySelector('[data-rv="dica"]'); if (u) u.style.display = "none"; if (v) v.style.display = "none"; }
this._tela = p;
return p;
},
abrir: function (n) {
var o = this, p = n || {}, q = b();
if (!q) return Promise.resolve(null);
return c().carregar().then(function () { return q._aplicarVista(); }).then(function () {
var r = q.extrair();
if (!r || (!r.grupos.length && !r.infra )) { e("Não há o que renderizar: abra ou modele algo primeiro.", "aviso"); return null; }
return import(g("bimrendervivo.js")).then(function (s) {
return s.suportado().then(function (t) {
if (!t.ok) { e("O render ao vivo precisa de WebGPU: " + t.motivo, "erro", 9000); return null; }
o.fechar(true);
var u = o._aba(), v = u.querySelector('[data-rv="palco"]'), w = k();
var x = p.qualidade || w.qual || "ultra";
var y = o.vivo = new s.RenderVivo(v, { qualidade: x, tom: p.tom || w.tom || "aces", luzAssada: p.luzAssada !== false, reflexo: p.reflexo !== false , entorno: p.entorno !== undefined ? !!p.entorno : w.entorno !== false, medirGpu: p.medirGpu === true , estadoLuzes: p.estadoLuzes || o._estadoLuzes });
o._estado("Preparando a placa de vídeo…");
return y.iniciar().then(function () {
return o._comCeuFoto(o.ambiente(p.hora || w.hora)).then(function (z) {
o._am = z;
var A = o._cena = o._cenaDe(r, z);
o._estado("Montando a cena: " + r.materiais.length + " materiais…");
return y.preparar(A).then(function (B) {
y.definirBalanco(o._wb());
y.definirComp(w.comp || 0);
y.definirCamera(p.camera || r.camera);
y.modo(p.modo || w.modo || "orbita");
o._ligarTela(u, z);
y.aoQuadro = function () { o._porQuadro(); };
y.aoMexer = function () { if (o._refino.ativo) o._pararRefino(); };
y.rodar();
o._mapaPronto = o._abrirMapa(u, y, r);
o._luzesPronto = o._abrirLuzes(u, y);
if (typeof p.aposPreparar === "function") { try { o._cenaPronta = Promise.resolve(p.aposPreparar(y, u, B)); } catch (C) { try { console.warn("cena:", C); } catch (D) {} } }
o.info = { placa: t.placa || y.adaptador, qualidade: x, cena: B, three: s.REVISAO_THREE };
if (p.refino !== false && w.refino !== false) o._prepararRefino(A);
o.info.ceu = z.ceuFoto || null;
return o.info;
});
});
});
});
});
})["catch"](function (r) { e("O render ao vivo falhou: " + (r && r.message || r), "erro", 9000); try { console.error(r); } catch (s) {} o._estado("Falhou: " + (r && r.message || r)); return null; });
},
_ligarTela: function (n, o) {
var p = this, q = this.vivo, r = function (y) { return n.querySelector(y); };
var s = r('[data-rv="hora"]'), t = r('[data-rv="hora-txt"]');
s.value = i(o.hora); t.textContent = o.hora;
var u = 0;
s.oninput = function () {
t.textContent = h(+s.value);
clearTimeout(u); u = setTimeout(function () { p.hora(h(+s.value)); }, 120);
};
r('[data-rv="comp"]').oninput = function () { var y = +this.value; q.definirComp(y); var z = k(); z.comp = y; l(z); };
var v = r('[data-rv="ceu"]'), w = k();
import(g("bimceuhdri.js")).then(function (y) { return y.manifesto(); }).then(function (y) {
(y.ceus || []).forEach(function (z) { var A = document.createElement("option"); A.value = z.id; A.textContent = "Céu: " + z.nome + " (" + z.tipo.replace(/-/g, " ") + ")"; v.appendChild(A); });
v.value = w.ceu || "auto";
})["catch"](function () {});
v.onchange = function () { p.ceu(this.value); };
r('[data-rv="qual"]').onchange = function () { var y = k(); y.qual = this.value; l(y); p.abrir({ qualidade: this.value, camera: q.cameraAtual(), modo: q.nav.modo, hora: p._am && p._am.hora }); };
r('[data-rv="entorno"]').onchange = function () { var y = k(); y.entorno = !!this.checked; l(y); p._pararRefino(); q.entornoLigado(!!this.checked); };
r('[data-rv="entorno"]').checked = q.entornoLigado();
r('[data-rv="refino"]').onchange = function () { var y = k(); y.refino = !!this.checked; l(y); if (!this.checked) p._pararRefino(); else if (!p.motor) p._prepararRefino(p._cena); };
var x = function (y) { q.modo(y); var z = k(); z.modo = y; l(z); ["orbita", "caminhar"].forEach(function (A) { var B = r('[data-rva="' + A + '"]'); if (B) B.classList.toggle("primary", A === y); }); r('[data-rv="dica"]').textContent = y === "caminhar" ? "W A S D: andar · arraste para olhar · Q/E: descer/subir · Shift: correr" : "Arraste para girar · botão direito para mover · roda para aproximar · Caminhar: W A S D"; };
r('[data-rva="orbita"]').onclick = function () { x("orbita"); };
r('[data-rva="caminhar"]').onclick = function () { x("caminhar"); q.canvas.focus(); };
x(q.nav.modo);
r('[data-rva="png"]').onclick = function () { p.baixar(); };
r('[data-rva="fechar"]').onclick = function () { p.fechar(); };
},
_abrirMapa: function (n, o, p) {
var q = this, r = k(); this._fecharMapa();
return import(g("bimmapaplanta.js")).then(function (s) {
if (q.vivo !== o) return null;
return s.abrirMapa({ vivo: o, tela: n, global: a, origem: p.origem, aberto: r.mapa !== false, aoPref: function (t) { var u = k(); u.mapa = t.mapa; l(u); } });
}).then(function (s) {
if (q.vivo !== o) { if (s) s.descartar(); return null; }
q._mapa = s; return s;
})["catch"](function (s) { try { console.warn("mapa da planta:", s); } catch (t) {} return null; });
},
_fecharMapa: function () { if (this._mapa) { try { this._mapa.descartar(); } catch (n) {} this._mapa = null; } },
_abrirLuzes: function (n, o) {
var p = this; this._fecharLuzes();
return import(g("bimiluminacaoui.js")).then(function (q) {
if (p.vivo !== o) return null;
var r = q.abrirLuzes({ vivo: o, tela: n, global: a, ui: p }); p._luzes = r; return r;
})["catch"](function (q) { try { console.warn("painel de luzes:", q); } catch (r) {} return null; });
},
_fecharLuzes: function () { if (this._luzes) { try { this._luzes.descartar(); } catch (n) {} this._luzes = null; } },
hora: function (n) {
if (!this.vivo) return Promise.resolve(null);
var o = this, p = this._tokHora = (this._tokHora || 0) + 1;
var q = k(); q.hora = n; l(q);
return this._comCeuFoto(this.ambiente(n)).then(function (r) {
if (p !== o._tokHora || !o.vivo) return null;
var s = o._cena; o._am = r;
s.sol = r.sol.lux > 0 ? { direcao: r.sol.direcao, lux: r.sol.lux, cor: r.sol.cor } : null; s.ceu = r.ceu;
o.vivo.definirCeu(s.sol, s.ceu);
o._pararRefino();
if (o.motor) { var t = o.motor; o.motor = null; o._motorPronto = false; try { t.descartar(); } catch (u) {} o._prepararRefino(s); }
return r.ceuFoto || null;
});
},
ceu: function (n) { var o = k(); o.ceu = n; l(o); return this.hora(this._am && this._am.hora); },
_prepararRefino: function (n) {
var o = this, p = this._tela && this._tela.querySelector('[data-rv="foto"]');
if (!p || this.motor) return;
import(g("bimrendermotor.js")).then(function (q) {
if (!q.suportado().ok || !o.vivo) return;
var r = o.motor = new q.MotorRender(p);
o._motorPronto = false;
return r.preparar(n).then(function () {
if (o.motor !== r) return;
r.aquecer(o._planoRefino(64, 36));
var s = setInterval(function () { if (o.motor !== r) { clearInterval(s); return; } if (r.aquecido) { clearInterval(s); o._motorPronto = true; } }, 400);
});
})["catch"](function (q) { try { console.warn("refino:", q); } catch (r) {} });
},
_planoRefino: function (n, o) {
var p = this.vivo, q = p.cameraAtual();
return { amostras: 2048, quiques: 6, w: n, h: o, tom: p.o.tom || "aces", ev: p.evEfetivo(), comp: 0, wb: this._wb(), denoise: true,
janela: p.uJanela && p.uJanela.value > 0.5 ? { ini: p.uJanIni.value, teto: p.uJanTeto.value } : null,
camera: { tipo: "perspectiva", fov: q.fov, near: q.near, far: q.far, pos: q.pos, quat: q.quat } };
},
_porQuadro: function () {
var n = this.vivo, o = this._refino, p = this._tela && this._tela.querySelector('[data-rv="foto"]');
if (!n || !p) return;
var q = n.parado();
if (o.ativo && q < 300) this._pararRefino();
else if (!o.ativo && !this.pausarRefino && this.motor && this._motorPronto && q > 900 && n.olhoAssentado() && !n.entornoLigado() ) {
var r = Math.min(a.devicePixelRatio || 1, 2), s = Math.round(n.palco.clientWidth * r), t = Math.round(n.palco.clientHeight * r);
var u = this; o.ativo = true; o.amostras = 0; o.inicio = performance.now();
this.motor.iniciar(this._planoRefino(s, t), function (v) {
o.amostras = v.amostras;
var w = Math.max(0, Math.min(1, (v.amostras - 6) / 20));
p.style.opacity = String(w); o.visivel = w >= 1;
n.refino = { visivel: o.visivel, convergindo: o.visivel };
u._pintarEstado();
});
}
if (this._quadro++ % 15 === 0) this._pintarEstado();
},
_quadro: 0,
_pararRefino: function () {
var n = this._refino; n.ativo = false; n.visivel = false; n.amostras = 0;
if (this.motor) this.motor.parar();
var o = this._tela && this._tela.querySelector('[data-rv="foto"]'); if (o) o.style.opacity = "0";
if (this.vivo) this.vivo.refino = null;
},
_estado: function (n) { var o = this._tela && this._tela.querySelector('[data-rv="estado"]'); if (o) o.textContent = n; },
_pintarEstado: function () {
var n = this.vivo, o = this._refino; if (!n) return;
var p;
if (o.ativo && o.amostras > 0) p = "Foto física · " + o.amostras + " amostras";
else if (o.ativo) p = "Foto física começando…";
else p = "Ao vivo · " + n.estado.qps + " qps · EV " + n.evEfetivo().toFixed(1);
var q = n.assadaInfo;
if (q && q.calculando) p += " · calculando a luz da obra " + Math.round((q.progresso || 0) * 100) + "%" + (q.ms_rapida ? " (rápida pronta)" : "");
else if (n.luzInfo && n.luzInfo.calculando) p += " · calculando a luz da obra " + Math.round(n.luzInfo.progresso * 100) + "%";
if (n.entornoLigado() && !o.ativo) p += " · Entorno ligado (a foto física espera)";
if (this.motor && !this._motorPronto && !o.ativo) p += " · preparando a foto física (1ª vez ~1–2 min)";
this._estado(p);
},
imagem: function () {
var n = this._refino;
if (n.visivel && this.motor) return this.motor.imagem("image/png");
return this.vivo ? this.vivo.imagem("image/png") : null;
},
baixar: function () {
var n = this.imagem(); if (!n) return;
var o = document.createElement("a"); o.href = n; o.download = "render-ao-vivo-" + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-") + ".png";
document.body.appendChild(o); o.click(); o.parentNode.removeChild(o);
},
estado: function () {
var n = this.vivo; if (!n) return null;
return { qps: n.estado.qps, ev: n.evEfetivo(), evAlvo: n.evAlvo, medida: n._ultMedida || null, luz: n.luzInfo, assada: n.assadaInfo, entorno: { ligado: n.entornoLigado(), info: n.entornoInfo || null } , refino: { ativo: this._refino.ativo, visivel: this._refino.visivel, amostras: this._refino.amostras, motorPronto: !!this._motorPronto },
mapa: this._mapa ? this._mapa.estado() : null,
info: this.info, camera: n.cameraAtual(), modo: n.nav.modo, hora: this._am && this._am.hora, ceu: this._am && this._am.ceuFoto || null };
},
fechar: function (n) {
this._fecharMapa();
this._fecharLuzes();
this._pararRefino();
if (this.motor) { try { this.motor.descartar(); } catch (p) {} this.motor = null; }
if (this.vivo) { try { this.vivo.descartar(); } catch (p) {} this.vivo = null; }
this._motorPronto = false;
if (!n && this._tela) {
var o = a.Gestao;
try { if (o && o._bimVxFechar) o._bimVxFechar("render-vivo"); else if (this._tela.parentNode && this._tela.style.position === "fixed") this._tela.parentNode.removeChild(this._tela); } catch (p) {}
try { if (o && o._bimVxAtivar) o._bimVxAtivar("3d"); } catch (p) {}
}
}
};
a.BimRenderVivo = m;
})(typeof window !== "undefined" ? window : this);
