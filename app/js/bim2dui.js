/*RA:adb9b2d3614f5b38184f4a6ded0f156a:8fda09d352673c16d395a9148f4ce87b*/
(function (a) {
"use strict";
function b() { return a.Desenho2D; }
function c() { return a.BIM; }
function d(i, j) { try { if (a.UI && UI.toast) UI.toast(i, j || "info"); } catch (k) {} }
function e(i) { try { if (a.BimShell && BimShell.status) BimShell.status(i); } catch (j) {} }
function f(i) { return JSON.parse(JSON.stringify(i)); }
function g(i, j) { var k = parseFloat(String(i).replace(",", ".")); return isFinite(k) ? k : j; }
var h = {
_cfg: { obraKey: "geral", niveis: null },
_cache: {},
_pick: null,
configurar: function (i) {
i = i || {};
var j = i.obraKey && i.obraKey !== this._cfg.obraKey;
if (i.obraKey) this._cfg.obraKey = String(i.obraKey);
if (typeof i.niveis === "function") this._cfg.niveis = i.niveis;
if (typeof i.abrir === "function") this._cfg.abrir = i.abrir;
if (typeof i.aoMudar === "function") this._cfg.aoMudar = i.aoMudar;
if (typeof i.fechar === "function") this._cfg.fechar = i.fechar;
if (typeof i.vincular === "function") this._cfg.vincular = i.vincular;
if (j) { this._cache = {}; this._est = null; this._cadMem = {}; this._cadPedido = {}; this._pre = {}; this._ger++; if (this._fila) this._fila.limpar(); }
},
_chave: function () { return "orcapro:bim:desenho2d:" + this._cfg.obraKey; },
estado: function () {
if (this._est) return this._est;
var i = null;
try { i = JSON.parse(localStorage.getItem(this._chave()) || "null"); } catch (j) { i = null; }
if (!i || typeof i !== "object") i = {};
if (!Array.isArray(i.cortes)) i.cortes = [];
if (!i.estilos || typeof i.estilos !== "object") i.estilos = {};
if (!i.plantas || typeof i.plantas !== "object") i.plantas = {};
if (!i.rotulos || typeof i.rotulos !== "object" || Array.isArray(i.rotulos)) i.rotulos = {};
if (!i.acima || typeof i.acima !== "object" || Array.isArray(i.acima)) i.acima = {};
this._est = i;
return i;
},
rotuloOff: function (i, j) {
var k = this.estado().rotulos[i], l = k && k[j];
return l && isFinite(l.dx) && isFinite(l.dz) && (l.dx || l.dz) ? (l.b ? { dx: +l.dx, dz: +l.dz, b: 1 } : { dx: +l.dx, dz: +l.dz }) : null;
},
rotuloMover: function (i, j, k, l) {
var m = this.estado(); if (!i || !j || !isFinite(k) || !isFinite(l)) return false;
if (!k && !l) return this.rotuloRedefinir(i, j);
if (!m.rotulos[i]) m.rotulos[i] = {};
var n = m.rotulos[i][j], o = { dx: Math.round(k * 10000) / 10000, dz: Math.round(l * 10000) / 10000 };
if (String(j).indexOf("esq:") === 0 && (!n || n.b)) o.b = 1;
m.rotulos[i][j] = o;
this._gravar(); return true;
},
rotuloRedefinir: function (i, j) {
var k = this.estado(), l = k.rotulos[i]; if (!l) return false;
if (j) { if (!l[j]) return false; delete l[j]; } else delete k.rotulos[i];
if (!Object.keys(l).length) delete k.rotulos[i];
this._gravar(); return true;
},
_aplicarRotulos: function (i, j) {
var k = this;
if (j.esquadrias) j.esquadrias.forEach(function (l) { var m = k.rotuloOff(i.id, "esq:" + l.id); if (m) l.off = m; });
if (j.ambientes && j.ambientes.itens) j.ambientes.itens.forEach(function (l) { var m = k.rotuloOff(i.id, "amb:" + l.id); if (m) l.off = m; });
},
_gravar: function () { try { localStorage.setItem(this._chave(), JSON.stringify(this.estado())); } catch (i) { d("Não consegui guardar as vistas 2D neste aparelho (armazenamento cheio).", "erro"); } },
_avisarMudou: function () { try { if (this._cfg.aoMudar) this._cfg.aoMudar(); } catch (i) {} try { this.agendarAntes(); } catch (i) {} },
niveis: function () {
var i = [];
try { if (this._cfg.niveis) i = this._cfg.niveis() || []; } catch (j) { i = []; }
return i.length ? i : this.niveisDoModelo();
},
niveisDoModelo: function () {
var i = c() && c().pavimentos2d ? c().pavimentos2d() : { pav: [] };
var j = (i.pav || []).map(function (l, m) { return { id: "pav" + m, nome: l.nome, y: l.y }; });
if (!j.length && i.cotas && i.cotas.length) j = i.cotas.map(function (l, m) { return { id: m ? "cota" + m : "modelo", nome: l.nome, y: l.y }; });
if (!j.length) { var k = i.caixaEdif || i.caixa; j = [{ id: "modelo", nome: "Térreo", y: k ? k.min[1] : 0 }]; }
return j;
},
cortes: function () { return this.estado().cortes.slice(); },
acimaCfg: function (i) { var j = b(); return j && j.Acima ? j.Acima.cfg(this.estado().acima[i]) : { on: false }; },
_marcaEsqLigada: function (i) {
var j = this.estilo(i.id);
if (typeof j.marcaEsquadrias === "boolean") return j.marcaEsquadrias;
if (i.p6 === "forro" || i.p6base === "forro") return false;
var k = a.BimTelhado;
return !(k && k.caimentoAuto && k.caimentoAuto(i.nome + " " + (i.nivel && i.nivel.nome), null));
},
marcasEsquadrias: function (i) {
var j = a.BimConstruirDemolir, k = c(), l = k && k.editarEstado ? k.editarEstado() : null;
if (!i || !i.nivel || !j || !j.marcasPlanta || !l || !l.estado || !this._marcaEsqLigada(i)) return [];
return j.marcasPlanta(l.estado, { avaliarFam: k.familiaAvaliar ? function (m, n, o) { return k.familiaAvaliar(m, n, o); } : null,
deps: { categoriaFam: k.familiaCategoria ? function (m) { return k.familiaCategoria(m); } : null }, yMin: i.nivel.y - 0.5, yMax: i.nivel.y + 0.5 });
},
_vistaEletrica: function (i) {
if (!i || i.tipo !== "planta") return false;
try {
var j = a.BimModeloVista, k = a.BimFoco, l = j && j.estado ? j.estado().vistas[i.id] : null;
if (!l) return false;
var m = j.realceNaTela ? j.realceNaTela(i.id) : null;
if (m === "eletrica") return true;
if (l.modeloId === "ra-planta-eletrica") return true;
var n = j.efetivo(l, j.estado());
return !!(n && n.disciplina && k && k.daVista && k.daVista(n.disciplina) === "eletrica");
} catch (o) { return false; }
},
_eleModelando: function (i) {
try { var j = a.BimPlantaModelar; return !!(i && j && j.ocupado && j.ocupado() && (!j._vistaAtiva || j._vistaAtiva() === i.id)); } catch (k) { return false; }
},
_eleRefCfg: function (i, j) {
if (!this._vistaEletrica(i)) return null;
var k = this.estilo(i.id), l = k.eleComoProjeto !== false, m = !j && l && this._eleModelando(i);
return { como: l && !m, escolha: l, suspenso: m, eletrodutos: k.eleEletrodutos !== false, fiacao: k.eleFiacao !== false, textos: k.eleTextos !== false };
},
_eleConfereModelar: function (i) {
var j = this._eleSusp; if (!j || !Object.prototype.hasOwnProperty.call(j, i)) return false;
var k = this.def(i), l = k ? this._eleRefCfg(k) : null;
if (!l) { delete j[i]; return false; }
if (!!l.suspenso === j[i]) return false;
this.redesenhar(i, false); return true;
},
_setaLigada: function (i) { var j = this.estilo(i.id); return typeof j.setaEscoamento === "boolean" ? j.setaEscoamento : true; },
_cotaFundoLigada: function (i) { var j = this.estilo(i.id); return typeof j.cotaFundo === "boolean" ? j.cotaFundo : false; },
_opcInst: function (i, j) {
var k = {}, l = a.HidEtiquetas;
try {
if (l && j && j.identificadores && j.identificadores.length) {
var m = a.BimModeloVista, n = m && m.raizAnotacao ? m.raizAnotacao(i.id) : i.id, o = l.etiquetados(j, i.id, n);
if (Object.keys(o).length) k.semRotulo = o;
}
if (this._setaLigada(i)) k.setas = { k: (this.estilo(i.id).escala || 50) / 1000 };
if (this._cotaFundoLigada(i)) k.cotaFundo = { piso: i.nivel.y };
} catch (p) { }
return k;
},
_acimaVale: function (i) { return !!(i && i.tipo === "planta" && i.p6 !== "forro" && i.p6base !== "forro"); },
acimaTopo: function (i, j) {
var k = b(); if (!k || !k.Acima || !this._acimaVale(i)) return null;
return k.Acima.topo(this.acimaCfg(i.id), i.nivel.y, j, this.niveis());
},
acimaTopoCob: function (i, j) {
var k = b(); if (!k || !k.Acima || !k.Acima.topoCob || !this._acimaVale(i)) return null;
return k.Acima.topoCob(this.acimaCfg(i.id), i.nivel.y, j, this.niveis());
},
instAcimaModo: function (i) { var j = (i && i.nivel && this.estado().plantas[i.nivel.id]) || {}; return j.instAcima === "3m" ? "3m" : "nivel"; },
instTopo: function (i) {
var j = i.nivel.y + i.altura, k = j + 3;
if (this.instAcimaModo(i) === "3m") return k;
var l = null;
this.niveis().forEach(function (m) { if (m.y > j + 1e-6 && (l === null || m.y < l)) l = m.y; });
return l === null ? k : Math.min(k, l - 0.01);
},
idPlanta: function (i) { return "d2p-" + String(i).replace(/[^\w-]/g, "_"); },
idCorte: function (i) { return "d2c-" + i; },
ehVista2d: function (i) { return /^d2[pcve]-/.test(String(i || "")); },
ehPlanta: function (i) {
var j = String(i || ""); if (/^d2p-/.test(j)) return true; if (!/^d2v-/.test(j)) return false;
try { var k = this.def(j); return !!(k && k.tipo === "planta"); } catch (l) { return false; }
},
DIRS_ELEV: ["norte", "sul", "leste", "oeste"],
idElevacao: function (i) { return "d2e-" + i; },
def: function (i) {
var j = this._p6(), k = this._defBase(i) || (j ? this._p6Def(i) : null);
return k && j ? j.nomear(i, k) : k;
},
_defBase: function (i) {
var j = this;
if (/^d2p-/.test(i)) {
var k = null; this.niveis().forEach(function (r) { if (j.idPlanta(r.id) === i) k = r; });
if (!k) return null;
var l = this.estado().plantas[k.id] || {};
return { id: i, tipo: "planta", nome: "Planta baixa — " + k.nome, nivel: k, altura: g(l.altura, 1.2), abaixo: g(l.abaixo, 0.05) };
}
if (/^d2e-/.test(i)) {
var m = String(i).slice(4); if (this.DIRS_ELEV.indexOf(m) < 0) return null;
var n = c() && c().pavimentos2d ? c().pavimentos2d() : null; if (!n || !(n.caixaEdif || n.caixa)) return null;
var o = this.linhaElevacao(m, n.caixaEdif || n.caixa), p = { norte: "Elevação Norte", sul: "Elevação Sul", leste: "Elevação Leste", oeste: "Elevação Oeste" };
return { id: i, tipo: "corte", elev: m, nome: p[m], corte: { id: i, letra: "", ax: o.ax, az: o.az, bx: o.bx, bz: o.bz, inv: false, prof: o.prof } };
}
if (/^d2c-/.test(i)) {
var q = null; this.estado().cortes.forEach(function (r) { if (j.idCorte(r.id) === i) q = r; });
if (!q) return null;
return { id: i, tipo: "corte", nome: "Corte " + q.letra, corte: q };
}
return null;
},
estilo: function (i) {
var j = this.estado().estilos[i];
if (!j) {
var k = (this.estado().padrao || {})[/^d2p-/.test(i) ? "planta" : "corte"];
var l = a.BimVistasDisc, m = this._p6(), n = l && m && l.ehAuto(i) ? m.estado().vistas[i] : null;
if (n && n.nivelId != null) { var o = this.estado().estilos[l.idNativa(n.nivelId)]; k = o ? (function () { var D = f(o); delete D.convencao; return D; })() : (this.estado().padrao || {}).planta; }
j = k ? b().normEstilo(f(k)) : b().estiloPadrao();
if (n && l.kitDoId(i) === "hidro") j.preenchimento = "cinza";
var p = this._cache[i];
if (p && p.dados) { var q = b().caixa(p.dados); if (q) j.escala = b().escalaQueCabe(q.x1 - q.x0, q.y1 - q.y0); }
try {
var r = !(a.BimInstUI && a.BimInstUI._previaHidro && !a.BimInstUI._previaHidro());
var s = r && /^d2p-/.test(i) && c() && c().editarEstado ? c().editarEstado() : null, t = s && s.estado && s.estado.instalacoes ? s.estado.instalacoes.trechos : [];
if (t && t.length) {
var u = [], v = []; t.forEach(function (D) { u.push(D.p1.x, D.p2.x); v.push(D.p1.z, D.p2.z); });
var w = Math.max(Math.max.apply(null, u) - Math.min.apply(null, u), Math.max.apply(null, v) - Math.min.apply(null, v));
j.escala = Math.min(j.escala || 50, w <= 4 ? 25 : 50);
}
} catch (D) { }
if (!n) this.estado().estilos[i] = j; else this._cru = { id: i, e: j };
}
var x = b().normEstilo(j), y = this._p6();
var z = y ? y.sobreporEstilo(i, x) : x;
try {
var A = c() && c().editarEstado ? c().editarEstado() : null, B = a.BimCotas;
if (A && A.estado && B && B.vistaTemCotasArq && B.vistaTemCotasArq(A.estado, y && y.raizAnotacao && a.BimVistasDisc && a.BimVistasDisc.ehAuto(i) ? y.raizAnotacao(i) : i)) { var C = {}; Object.keys(z).forEach(function (D) { C[D] = z[D]; }); C.cotas = false; z = C; }
} catch (D) { }
if (a.BimGrafico) z = a.BimGrafico.vestirVista(z);
if (a.BimAparencia) z = a.BimAparencia.vestirVista(z);
if (y && y.vestirVisual) z = y.vestirVisual(i, z);
return z;
},
_estiloGravar: function (i) {
var j = this.estado().estilos;
if (!j[i]) { this._cru = null; this.estilo(i); if (!j[i]) j[i] = this._cru && this._cru.id === i ? b().normEstilo(this._cru.e) : (function (k) { var l = f(k); return a.BimGrafico ? a.BimGrafico.despir(l) : l; })(this.estilo(i)); }
return j[i];
},
_extrair: function (i) {
var j = this._extrairModelo(i);
if (j && !j.ok && j.vazio && i && i.tipo !== "desenho") return this._vazio(i);
return j;
},
areaVazia: function () {
var i = this.estado().area;
return (i && isFinite(i.x0) && isFinite(i.z0) && i.x1 > i.x0 && i.z1 > i.z0) ? i : { x0: 0, z0: 0, x1: 12, z1: 10 };
},
_vazio: function (i) {
var j = this.areaVazia(), k = i.tipo === "corte" || i.tipo === "elevacao" || !!i.corte;
var l;
if (k) {
var m = i.corte || i.linha || {}, n = Math.sqrt(Math.pow((m.bx || 0) - (m.ax || 0), 2) + Math.pow((m.bz || 0) - (m.az || 0), 2));
if (!(n > 0.05)) n = Math.max(j.x1 - j.x0, j.z1 - j.z0);
l = { x0: 0, y0: -3.5, x1: n, y1: 0.5 };
} else l = { x0: j.x0, y0: j.z0, x1: j.x1, y1: j.z1 };
return { ok: true, tipo: k ? "corte" : "planta", vazio: true, area: l, cortes: [], linhas: [], linhasK: [], p6Estilos: {}, info: { ms: 0, vazio: true } };
},
_extrairModelo: function (i) {
var j = c(); if (!j || !j.vista2d) return { ok: false, erro: "O visualizador 3D ainda não abriu." };
var k = a.BimP10UI;
if (k && k.comTodasAsFases && !k._forc && this._temConvencao(i)) { var l = this; return k.comTodasAsFases(function () { return l._extrairModelo0(i, j); }); }
return this._extrairModelo0(i, j);
},
_temConvencao: function (i) {
try { var j = this.estado().estilos[i.id], k = this._p6(), l = k ? k.estado().vistas[i.id] : null, m = l ? k.efetivo(l, k.estado()) : null; return !!((j && j.convencao && j.convencao !== "padrao") || (m && m.convencao) || (k && k._convForcada)); } catch (n) { return false; }
},
_extrairModelo0: function (i, j) {
if (this._p6() && !/^d2e-/.test(String(i.id))) { var k = this._p6Extrair(i, j); if (k) return k; }
if (i.tipo === "planta") return j.vista2d({ tipo: "planta", yPiso: i.nivel.y, yCorte: i.nivel.y + i.altura, yFundo: i.nivel.y - i.abaixo, p6Tag: true, instAssinc: !!this._assinc, acimaTopo: this.acimaTopo(i, i.nivel.y + i.altura), acimaTopoCob: this.acimaTopoCob(i, i.nivel.y + i.altura) });
var l = i.corte;
return j.vista2d({ tipo: "corte", ax: l.ax, az: l.az, bx: l.bx, bz: l.bz, inv: !!l.inv, prof: l.prof > 0 ? l.prof : null, elevacao: !!i.elev, p6Tag: true, instAssinc: !!this._assinc });
},
_blocosPlanta: function (i, j) {
var k = a.AlvPlanta, l = a.AlvAssentamento3D, m = a.AlvAssentamento, n = a.BimArq, o = c();
if (!k || !l || !m || !n || !n.frameDe || !o || !o.editarEstado) return null;
var p = this.estilo(i.id).blocosPlanta || "", q = o.editarEstado(), r = q && q.estado;
if (!r || !r.caixas || (!p && !r.caixas.some(function (G) { return G && G.blocosPlanta === "sim"; }))) return null;
var s = {}, t = false;
(j.cortes || []).forEach(function (G) {
[G].concat(G.partes || []).forEach(function (H) { if (H && H.u) { t = true; if (G.fase !== "demolido") s[H.u] = 1; } });
});
var u = j.yCorte != null ? j.yCorte : i.nivel.y + i.altura, v = {};
r.caixas.forEach(function (G) {
if (!G || G.tipo !== "parede" || G.arco || G.blocosPlanta === "nao" || (!p && G.blocosPlanta !== "sim")) return;
if (!l.familiaDe(G, false)) return;
var H = n.frameDe(G);
if (!(u > H.y0 + 1e-6 && u < H.y1 - 1e-6)) return;
if (t && !s["edit:" + G.id]) return;
v[String(G.id)] = G;
});
if (!Object.keys(v).length) return null;
var w = {};
try { if (a.BimEdit) w = a.BimEdit.vaosDasParedes(r, o.familiaAvaliar ? function (G, H, I) { return o.familiaAvaliar(G, H, I); } : null); } catch (G) { w = {}; }
var x = this._blocoCache || (this._blocoCache = {}), y = a.ParedeCamadas, z = [];
l.paredesDoEstado(r, w, true, n.frameDe, n.aMundo, false).forEach(function (G) {
var H = v[G.id]; if (!H) return;
var I = k.entradaPlanta(G.entrada, u - G.f.y0), J = JSON.stringify([I, G.junta]);
var K = x[G.id];
if (!K || K.chave !== J) K = x[G.id] = { chave: J, res: m.paginar(I, G.junta ? { junta: G.junta } : null) };
if (!K.res || !K.res.ok) return;
var L = 0;
if (y && y.ehCamadas(H)) { var M = y.layout(H), N = M.camadas[M.nucleo]; if (N) L = (N.w0 + N.w1) / 2 * M.sgn; }
var O = p || "1", P = { id: G.id };
var Q = { wN: L, ini: !!(I.ini && I.ini.tipo && I.ini.tipo !== "livre"), fim: !!(I.fim && I.fim.tipo && I.fim.tipo !== "livre") };
if (O !== "2") { Q.fiada = 1; P.f1 = k.planta(H, K.res, Q); }
if (O !== "1") { Q.fiada = 2; P.f2 = k.planta(H, K.res, Q); }
if (K.sug === undefined) K.sug = k.sugestao(I, G.junta ? { junta: G.junta } : null);
if (K.sug && K.sug.texto) P.sugBase = { c: H, wN: L, sug: K.sug };
z.push(P);
});
if (!z.length) return null;
var A = 0, B = 0; r.caixas.forEach(function (G) { if (v[String(G.id)]) { A += Number(G.cx) || 0; B += Number(G.cz) || 0; } });
var C = Object.keys(v).length, D = (this.estilo(i.id).escala || 50) / 1000; A /= C; B /= C;
z.forEach(function (G) {
var H = G.sugBase; if (!H) return; delete G.sugBase;
var I = H.c, J = Math.cos(Number(I.rotY) || 0), K = Math.sin(Number(I.rotY) || 0), L = H.sug.x - (Number(I.comprimento) || 0) / 2;
var M = ((Number(I.cx) - A) * K + (Number(I.cz) - B) * J) >= 0 ? 1 : -1, N = H.wN + M * ((Number(I.espessura) || 0.14) / 2 + 9 * D);
var O = M * K;
if (Math.abs(O) <= 0.7) { M = -M; N = H.wN + M * ((Number(I.espessura) || 0.14) / 2 + 6 * D); O = M * K; }
G.sug = { texto: H.sug.texto, x: Number(I.cx) + L * J + N * K, z: Number(I.cz) - L * K + N * J, ancora: O > 0.7 ? "start" : (O < -0.7 ? "end" : "middle") };
});
var E = this.estilo(i.id), F = { cotas: !!E.blocosCotas, graute: null };
if (E.blocosGraute && a.BimGraute) {
try { F.graute = k.pontosGraute(z, a.BimGraute.calcular(r, w).paredes); } catch (G) { F.graute = []; }
}
(this._blocoUlt || (this._blocoUlt = {}))[i.id] = { ls: z, graute: F.graute };
this._blocoExtras = F;
return z;
},
_telasPlanta: function (i, j, k) {
var l = a.AlvPlanta, m = a.AlvAssentamento3D, n = a.AlvAssentamento, o = a.AlvUnidades, p = a.BimArq, q = c();
var r = this.estilo(i.id).telaAmarracao !== false, s = {};
(k || []).forEach(function (C) { s[String(C.id)] = 1; if (!r) { if (C.f1) C.f1.telas = []; if (C.f2) C.f2.telas = []; } });
if (!r || !l || !m || !n || !o || !a.AlvTela || !p || !p.frameDe || !q || !q.editarEstado) return null;
var t = q.editarEstado(), u = t && t.estado;
if (!u || !(u.caixas || []).some(function (C) { var D = C && C.tipo === "parede" ? o.familia(m.familiaDe(C, false)) : null; return !!D && D.funcao === "estrutural"; })) return null;
var v = {}, w = false, x = j.yCorte != null ? j.yCorte : i.nivel.y + i.altura, y = {}, z = [], A = a.ParedeCamadas;
(j.cortes || []).forEach(function (C) { [C].concat(C.partes || []).forEach(function (D) { if (D && D.u) { w = true; if (C.fase !== "demolido") v[D.u] = 1; } }); });
try { if (a.BimEdit) y = a.BimEdit.vaosDasParedes(u, q.familiaAvaliar ? function (C, D, E) { return q.familiaAvaliar(C, D, E); } : null); } catch (C) { y = {}; }
var B = this._telaCache || (this._telaCache = {});
m.paredesDoEstado(u, y, true, p.frameDe, p.aMundo, false).forEach(function (C) {
if (!(C.entrada.telas || []).length || s[C.id] || C.c.arco) return;
if (!(x > C.f.y0 + 1e-6 && x < C.f.y1 - 1e-6) || (w && !v["edit:" + C.id])) return;
var D = JSON.stringify([C.entrada, C.junta]), E = B[C.id], F = 0;
if (!E || E.chave !== D) E = B[C.id] = { chave: D, res: n.paginar(C.entrada, C.junta ? { junta: C.junta } : null) };
if (!E.res || !E.res.ok) return;
if (A && A.ehCamadas(C.c)) { var G = A.layout(C.c), H = G.camadas[G.nucleo]; if (H) F = (H.w0 + H.w1) / 2 * G.sgn; }
l.planta(C.c, E.res, { fiada: 1, wN: F }).telas.forEach(function (I) { z.push({ id: C.id, motivo: I.motivo, pts: I.pts }); });
});
return z.length ? z : null;
},
_alvQuadro: function (i) { var j = a.BimVistaPlano; if (!j || !a.AlvCorte || !i || i.tipo !== "corte" || !i.corte) return null; var k = this._p6(), l = k ? k.estado().vistas[i.id] : null; return l && (l.iso || l.detalhe) ? null : j.quadro(i); },
_alvOculta: function (i) { var j = this._p6(), k = null; try { k = j ? j.defExtracao(i).p6Ocultar : null; } catch (l) { k = null; } return typeof k === "function" ? function (l) { return !!k({ tipo: "IFCWALL", mid: "edit", expressID: l }); } : null; },
alvTem: function (i) { var j = this.def(i), k = this._alvQuadro(j), l = c(), m = k && l && l.editarEstado ? l.editarEstado() : null; return !!(m && m.estado && a.AlvCorte.tem(m.estado.caixas, k, this._alvOculta(i))); },
_alvMontagem: function (i, j) {
if (!this.estilo(i.id).alvMontagem) return null; var k = this._alvQuadro(i), l = a.AlvEstruturalUI, m = c(); if (!k || !l || !l.montagem) return null;
var n = l.montagem(); if (!n || !n.ok) return null; var o = j && j.p6Recorte, p = this._alvOculta(i.id), q = m.editarEstado().estado, r = this._alvCache || (this._alvCache = {});
var s = JSON.stringify([i.corte, o ? [o.x0, o.y0, o.x1, o.y1] : 0, (q.caixas || []).filter(function (t) { return t && /^(parede|laje|viga|pilar)$/.test(t.tipo); }).map(function (t) { return p && p(t.id) ? 1 : 0; }).join("")]);
if (!r[i.id] || r[i.id].dd !== n || r[i.id].ch !== s) r[i.id] = { dd: n, ch: s, m: a.AlvCorte.montar(n, k, { caixas: q.caixas, oculta: p, recorte: o ? [Math.min(o.x0, o.x1), Math.min(o.y0, o.y1), Math.max(o.x0, o.x1), Math.max(o.y0, o.y1)] : null }) };
return r[i.id].m.ok ? r[i.id].m : null;
},
_alvBotao: function (i) {
var j = this._cache[i], k = a.document, l = this; if (!j || !j.el || !k) return; var m = j.el.querySelector(".d2-alv-bt"), n = false; try { n = this.alvTem(i); } catch (p) { n = false; }
if (!n) { if (m) m.parentNode.removeChild(m); return; }
var o = !!this.estilo(i).alvMontagem;
if (!m) { m = k.createElement("button"); m.type = "button"; m.className = "d2-alv-bt"; m.setAttribute("data-d2-alv", "1"); j.el.appendChild(m); ["pointerdown", "mousedown", "dblclick", "wheel"].forEach(function (p) { m.addEventListener(p, function (q) { q.stopPropagation(); }); }); m.addEventListener("click", function (p) { p.stopPropagation(); l.alvLigar(i, !l.estilo(i).alvMontagem); }); }
m.setAttribute("aria-pressed", o ? "true" : "false"); m.textContent = o ? "Voltar ao desenho normal" : "Ver blocos, graute e ferros";
m.title = o ? "Mostra as paredes como nas outras vistas" : "Mostra as paredes estruturais desta vista como no caderno de montagem";
},
alvLigar: function (i, j) {
var k = a.AlvEstruturalUI; if (j && k && k.montagem) { var l = k.montagem(); if (!l || !l.ok) { d("Não consegui montar a alvenaria: " + ((l && l.avisos && l.avisos[0]) || "o cálculo não carregou."), "aviso"); return false; } }
var m = this._cache[i], n = !!(m && m.vb && m.vbTotal && Math.abs(m.vb.w - m.vbTotal.w) < 0.02 && Math.abs(m.vb.x - m.vbTotal.x) < 0.02);
this._mudar(i, "alvMontagem", !!j); if (n) this.ajustar(i);
try { if (a.BimShell && a.BimShell.pintarProps) a.BimShell.pintarProps(this.props(i)); } catch (o) {} return true;
},
elevacaoParede: function (i, j) {
var k = this._p6(), l = a.AlvCorte, m = c(), n = m && m.editarEstado ? m.editarEstado().estado : null; if (!k || !l || !n) { d("Abra um modelo primeiro.", "aviso"); return null; }
var o = (n.caixas || []).filter(function (s) { return s && String(s.id) === String(i); })[0]; if (!o || o.tipo !== "parede" || o.arco) { d("A elevação de montagem é de uma parede reta.", "aviso"); return null; }
var p = l.linhaDaParede(o, n.caixas), q = k.estado().vistas, r = null; Object.keys(q).forEach(function (s) { if (q[s].alvParede === String(i)) r = q[s]; });
if (r) { r.linha = p.linha; r.recorte = p.recorte; k.gravar(); }
else { r = k.criar("elevacao", { nome: "Montagem da parede " + (j || i), linha: p.linha, recorte: p.recorte, numero: j || "", escala: 25, alvParede: String(i) }); if (!r) return null; }
this._mudarEstilo(r.id, "alvMontagem", true); if (this._cache[r.id]) this._cache[r.id].dados = null;
return this._p6Depois(r, true, "Elevação de montagem da parede " + (j || "") + " aberta. Ela fica no Navegador, em Elevações.");
},
_mudarEstilo: function (i, j, k) { var l = this._estiloGravar(i); l[j] = k; this.estado().estilos[i] = b().normEstilo(l); this._gravar(); },
alternarGraute: function (i, j) {
var k = a.AlvPlanta, l = a.BimGraute, m = this._blocoUlt && this._blocoUlt[i], n = c();
if (!k || !l || !l.alternar || !m || !n || !n.editarLote || !this.estilo(i).blocosGraute) return false;
var o = k.celulaDe(m.ls, j[0], j[1], 0); if (!o) return false;
var p = n.editarEstado().estado, q = {};
try { if (a.BimEdit) q = a.BimEdit.vaosDasParedes(p, n.familiaAvaliar ? function (s, t, u) { return n.familiaAvaliar(s, t, u); } : null); } catch (s) { q = {}; }
var r = l.alternar(p, q, o, function (s) { var t = k.celulaDe(m.ls, s.x, s.z); return !!t && t.x === o.x && t.z === o.z; });
if (!r.length) return false;
return !!n.editarLote({ op: "lote", id: "gr-" + Date.now().toString(36), origem: "graute", pedido: "Graute no alvéolo", ops: r });
},
_anotar: function (i, j, k) {
if (i.tipo === "desenho") return { tipo: "desenho", cortes: j.cortes || [], linhas: j.linhas || [], linhasK: j.linhasK };
var l = this._anotarBase(i, j, k);
try {
var m = this._p6();
if (m && m.ocultaDeSistema && l && l.instImagens && m.ocultaDeSistema(i.id, !!k)) {
l.instImagens = l.instImagens.filter(function (w) { return !(w && w.discOc); });
if (!l.instImagens.length) delete l.instImagens;
}
} catch (w) { }
try {
var n = this._p6(), o = n && n.fundoDeSistema ? n.fundoDeSistema(i.id, false) : null;
if (o && l && l.inst) {
var p = function (w) { if (!w || !o(w.sistema)) return w; var x = {}; Object.keys(w).forEach(function (y) { x[y] = w[y]; }); x.fundo = true; return x; };
l.inst = Object.assign({}, l.inst, { linhas: (l.inst.linhas || []).map(p), simbolos: (l.inst.simbolos || []).map(p) });
}
var q = n && !k && n.realceNaTela ? n.realceNaTela(i.id) : null;
if (q && l && l.wf && a.BimFoco && a.BimFoco.fundoNaVista(q, "IFCWALL", "")) l.wfFundo = true;
} catch (w) { }
if (this._p6()) this._p6Anotar(i, j, l);
var r = l && l.ocultarUd, s = j.linhasUd;
var t = l && l.ocultarLinha;
if ((r || t) && s && l.linhas === j.linhas) {
var u = [], v = [];
j.linhas.forEach(function (w, x) { if ((t && t[x]) || (r && s[x] && r[s[x].u])) return; u.push(w); if (l.linhasK) v.push(l.linhasK[x]); });
if (u.length !== j.linhas.length) { l.linhas = u; if (l.linhasK) l.linhasK = v; }
}
if (l) { delete l.ocultarUd; delete l.ocultarLinha; }
if (l && a.BimVisual) { try { this._anotarVisual(i, j, l); } catch (w) { try { console.warn("[modelo de vista]", w); } catch (x) {} } }
return l;
},
_anotarVisual: function (i, j, k) {
if (i.tipo !== "corte" || !j.quadro) return;
var l = this.estilo(i.id), m = l.visual ? a.BimVisual.ler(l.visual, l.visualTipo) : null;
if (m && l.visualTipo === "elevacao" && !k.chao) {
var n = this._chaoFachada(), o = n != null && b().caixa({ cortes: j.cortes, linhas: j.linhas }); if (o) k.chao = { segs: [[o.x0, j.quadro.O[1] - n, o.x1, j.quadro.O[1] - n]], tira: [] };
}
if (!m || !i.corte || i.elev || l.visualTipo === "elevacao" || (!m.secao.noCorte && !m.ambiente.noCorte)) return;
var p = j.quadro, q = i.corte, r = [q.ax, q.az], s = [q.bx - q.ax, q.bz - q.az], t = this;
function u(C) { return (r[0] + s[0] * C - p.O[0]) * p.r[0] + (r[1] + s[1] * C - p.O[2]) * p.r[2]; }
function v(C, D) { var E = D[0] - C[0], F = D[1] - C[1], G = s[0] * F - s[1] * E; if (Math.abs(G) < 1e-9) return null; var H = ((C[0] - r[0]) * F - (C[1] - r[1]) * E) / G, I = ((C[0] - r[0]) * s[1] - (C[1] - r[1]) * s[0]) / G; return { t: H, u: I }; }
if (m.secao.noCorte) {
var w = this.estado().cortes.map(function (C) { return { id: C.id, letra: C.letra, l: C, vista: t.idCorte(C.id) }; }), x = this._p6(), y = x ? x.estado().vistas : {};
Object.keys(y).forEach(function (C) { var D = y[C]; if (D && D.tipo === "corte" && D.linha && !D.detalhe && !w.some(function (E) { return E.vista === C; })) w.push({ id: C, letra: D.marca || "?", l: D.linha, vista: C }); });
k.cortesCruzados = w.filter(function (C) { return C.vista !== i.id && C.l !== q; }).map(function (C) {
var D = v([C.l.ax, C.l.az], [C.l.bx, C.l.bz]); if (!D || D.t < 0 || D.t > 1 || D.u < 0 || D.u > 1) return null;
var E = C.l.bz - C.l.az, F = C.l.ax - C.l.bx, G = (E * p.r[0] + F * p.r[2]) * (C.l.inv ? -1 : 1), H = t._p6FolhaDe(C.vista);
return { id: C.id, letra: C.letra, folha: H ? H.folha : "", x: u(D.t), olha: G < 0 ? -1 : 1 };
}).filter(function (C) { return C; });
}
var z = a.BimAmbienteUI;
if (m.ambiente.noCorte && z && z.anotarPlanta) {
var A = this.niveis(), B = [];
A.forEach(function (C) {
var D = z.anotarPlanta({ id: i.id, tipo: "planta", nome: "", nivel: C, altura: 1.2, abaixo: 0.05 }, l, A);
((D && D.itens) || []).forEach(function (E) {
var F = E.pts || [], G = [], H; for (H = 0; H < F.length; H++) { var I = v(F[H], F[(H + 1) % F.length]); if (I && I.u >= 0 && I.u < 1 && I.t >= 0 && I.t <= 1) G.push(I.t); }
G.sort(function (L, M) { return L - M; });
for (H = 0; H + 1 < G.length; H += 2) { var J = u(G[H]), K = u(G[H + 1]); if (Math.abs(K - J) > 0.6) B.push({ nome: String(E.linha1 || ""), x0: Math.min(J, K), x1: Math.max(J, K), y: -C.y, cota: C.y }); }
});
});
k.comodosCorte = B;
}
},
_chaoFachada: function () { var i = this.niveis().map(function (j) { return j.y; }).filter(function (j) { return isFinite(j); }); return i.length ? Math.min.apply(null, i) - 0.1 : null; },
fotoVisual: function (i, j, k, l) {
var m = k && k.visual && a.BimVisual ? a.BimVisual.ler(k.visual, k.visualTipo) : null, n = c(), o = this._p6(); if (!m || !m.fundo || !j || !j.quadro || !n || !n.fundoVista) return null;
var p = j.p6Recorte || b().caixa({ cortes: j.cortes, linhas: j.linhas }); if (!p || !(p.x1 - p.x0 > 0.05)) return null;
var q = o && o.estado().vistas[i], r = q ? o.efetivo(q, o.estado()) : null, s = o ? o.defExtracao(i).p6Ocultar : null, t = r && o._ocultaDeDisciplina ? o._ocultaDeDisciplina(r) : null, u = l || {};
u.escala = k.escala; u.papel = m.papel; u.oculta = function (w) { return !!((s && s(w)) || (t && t(String(w.tipo || ""), w.expressID != null ? w.mid + ":" + w.expressID : ""))); };
if (j.chao && j.chao.segs && j.chao.segs.length) u.chaoY = j.quadro.O[1] - Math.max.apply(null, j.chao.segs.map(function (w) { return Math.max(w[1], w[3]); }));
else if (k.visualTipo === "elevacao" && this._chaoFachada() != null) u.chaoY = this._chaoFachada();
u.aguaCortada = !!(j.chao && j.chao.segs && j.chao.segs.some(function (w) { return w[4]; }));
var v = n.fundoVista(j.quadro, { x0: p.x0, y0: p.y0, x1: p.x1, y1: p.y1 }, m.fundo, u); return v && v.ok ? v : null;
},
_fundoTela: function (i) {
var j = this._cache[i], k = this, l = this.estilo(i), m = l.visual && a.BimVisual ? a.BimVisual.ler(l.visual, l.visualTipo) : null; if (!j) return;
function n(v) { if (v && v.url) { try { a.URL.revokeObjectURL(v.url); } catch (w) { } } }
if (!m || !m.fundo || !j.dados) { n(j._fd); j._fd = null; return; }
var o = m.id + "|" + l.visualTipo + "|" + l.escala, p = j.dados, q = j._fd;
function r(v) {
var w = j.svg, x = w && w.querySelectorAll(".d2-papel,.d2-vs-chao"), y; if (!x || !x.length) return; x = x[x.length - 1];
y = w.querySelector(".d2-fundo-img") || a.document.createElementNS("http://www.w3.org/2000/svg", "image");
y.setAttribute("class", "d2-fundo-img"); y.setAttribute("x", v.x); y.setAttribute("y", v.y); y.setAttribute("width", v.w); y.setAttribute("height", v.h); y.setAttribute("preserveAspectRatio", "none"); y.setAttribute("style", "pointer-events:none"); y.setAttribute("href", v.url);
if (y.parentNode !== x.parentNode) x.parentNode.insertBefore(y, x.nextSibling);
}
if (q && q.url && q.ch.indexOf(m.id + "|") === 0) r(q);
if (q && q.dados === p && q.ch === o) return;
if (j._fdPed && j._fdPed.dados === p && j._fdPed.ch === o) return;
var s = j._fdPed = { dados: p, ch: o }, t = c();
function u() { return j._fdPed === s && k._cache[i] === j && j.dados === p; }
(t && t.fundoPreparar ? t.fundoPreparar(m.fundo) : Promise.resolve()).then(function () { return new Promise(function (v) { setTimeout(v, 60); }); }).then(function () {
if (!u()) return; var v = k.fotoVisual(i, p, k.estilo(i), { tela: true }); if (!v) { j._fdPed = null; return; }
v.tela.toBlob(function (w) { if (!u() || !w) return; n(j._fd); j._fd = { dados: p, ch: o, url: a.URL.createObjectURL(w), x: v.x, y: v.y, w: v.w, h: v.h }; j._fdPed = null; r(j._fd); });
}).catch(function (v) { j._fdPed = null; try { console.warn("[modelo de vista] o fundo não saiu", v); } catch (w) {} });
},
_rotulosInst: function (i, j, k, l, m) {
var n = a.BimInstNivel; if (!n || !n.rotular || !k || !k.textos || !k.textos.length) return;
var o = (this.estilo(i.id).escala || 50) / 1000, p = 1.8 * o;
var q = [], r = j.linhas || [], s = j.linhasUd || [], t = j.linhasIfc || [];
var u = Object.create(null);
for (var v = 0; v < r.length; v++) {
var w = String(t[v] || ""), x = u[w]; if (x === undefined) x = u[w] = /^IFC(PIPE|FLOW|DUCT|CABLE|VALVE)/.test(w);
var y = (s[v] && s[v].inst) || x;
q.push({ seg: r[v], peso: y ? 10 : 1 });
}
(j.cortes || []).forEach(function (J) {
if (!J || !J.pts || !(J.inst || (J.k && String(J.k).indexOf("|inst:") >= 0))) return;
for (var K = 0; K < J.pts.length; K++) { var L = J.pts[K], M = J.pts[(K + 1) % J.pts.length]; q.push({ seg: [L[0], L[1], M[0], M[1]], peso: 10 }); }
});
var z = null, A = j.p6Recorte || null;
if (s.length) { z = {}; s.forEach(function (J) { if (J && J.u) z[String(J.u)] = 1; }); }
(j.cortes || []).forEach(function (J) { if (J && J.u) { if (!z) z = {}; z[String(J.u)] = 1; } });
var B = function (J) {
if (!J) return false;
if (z) return !!z["edit:" + J.id];
if (!A) return true;
var K = J.seg, L = (K[0] + K[2]) / 2, M = (K[1] + K[3]) / 2;
return L >= Math.min(A.x0, A.x1) && L <= Math.max(A.x0, A.x1) && M >= Math.min(A.y0, A.y1) && M <= Math.max(A.y0, A.y1);
};
var C = [], D = k.textos.filter(function (J) { return J.legenda; });
k.textos.forEach(function (J) {
if (J.legenda) return;
var K = l[Math.round(J.x * 1000) + "|" + Math.round(J.y * 1000)] || null;
if (!B(K)) return;
var L = K.seg;
if (A) {
var M = Math.min(A.x0, A.x1), N = Math.max(A.x0, A.x1), O = Math.min(A.y0, A.y1), P = Math.max(A.y0, A.y1);
var Q = L[2] - L[0], R = L[3] - L[1], S = 0, T = 1, U = true;
[[-Q, L[0] - M], [Q, N - L[0]], [-R, L[1] - O], [R, P - L[1]]].forEach(function (V) {
if (!U) return; if (Math.abs(V[0]) < 1e-12) { if (V[1] < 0) U = false; return; }
var W = V[1] / V[0]; if (V[0] < 0) { if (W > S) S = W; } else if (W < T) T = W;
});
if (!U || T - S < 1e-6) return;
L = [L[0] + Q * S, L[1] + R * S, L[0] + Q * T, L[1] + R * T];
}
C.push({ t: J.t, x: (L[0] + L[2]) / 2, y: (L[1] + L[3]) / 2, rot: +J.rot || 0, cor: J.cor, seg: L, id: K.id, sistema: J.sistema });
});
var E = a.BimInst;
(m || []).forEach(function (J) {
var K = n.rotuloPeca ? n.rotuloPeca(J) : null; if (!K) return;
if (z ? !z["edit:" + J.id] : (A && !(J.x >= Math.min(A.x0, A.x1) && J.x <= Math.max(A.x0, A.x1) && J.z >= Math.min(A.y0, A.y1) && J.z <= Math.max(A.y0, A.y1)))) return;
var L = (E && E.PECAS && E.PECAS[J.peca]) || {}, M = L.forma === "caixa" ? (L.w || 0.1) / 2 : (L.r || 0.05);
C.push({ t: K, x: J.x, y: J.z, rot: 0, cor: "#c00000", seg: [J.x, J.z, J.x, J.z], raio: M, id: J.id, peca: true });
});
k.textos.forEach(function (J) {
if (!J.livre) return;
if (A && !(J.x >= Math.min(A.x0, A.x1) && J.x <= Math.max(A.x0, A.x1) && J.y >= Math.min(A.y0, A.y1) && J.y <= Math.max(A.y0, A.y1))) return;
C.push({ t: J.t, x: J.x, y: J.y, rot: 0, cor: J.cor, seg: [J.x, J.y, J.x, J.y], raio: 0.05, id: J.id, peca: true, sistema: J.sistema });
});
var F = a.BimInst, G = {};
try { var H = c() && c().editarEstado ? c().editarEstado() : null; ((H && H.estado && H.estado.instalacoes && H.estado.instalacoes.trechos) || []).forEach(function (J) { G[J.id] = J; }); } catch (J) {}
C.forEach(function (J) {
var K = G[J.id], L = false;
if (K && F && F.inclinacaoMinima && F.SISTEMAS && F.SISTEMAS[K.sistema] && F.SISTEMAS[K.sistema].gravidade) {
var M = Math.sqrt((K.p2.x - K.p1.x) * (K.p2.x - K.p1.x) + (K.p2.z - K.p1.z) * (K.p2.z - K.p1.z));
if (M > 1e-6) { var N = Math.abs(K.p2.y - K.p1.y) / M * 100;
L = F.abaixoDaMinima ? F.abaixoDaMinima(K.sistema, K.dn, N) : N < F.inclinacaoMinima(K.sistema, K.dn) - 1e-6; }
} else if (/(^|\s)i=0(,0+)?%/.test(J.t)) L = true;
if (L) { J.cor = "#c00000"; J.aviso = true; }
});
var I = n.rotular(C, q, { h: p, larg: 0.58 });
I.forEach(function (J) { if (J && J.chamada) (k.linhas = k.linhas || []).push({ seg: J.chamada, cor: J.cor || "#000000", chamada: true, id: J.id, sistema: J.sistema }); });
k.textos = I.filter(Boolean).map(function (J) {
var K = (+J.rot || 0) * Math.PI / 180, L = -0.35 * p;
return { t: J.t, cor: J.cor, rot: J.rot, x: J.x + Math.sin(K) * L, y: J.y - Math.cos(K) * L + 0.6 * o, semLugar: J.semLugar, aviso: !!J.aviso, id: J.id, sistema: J.sistema };
}).concat(D);
},
_eleSimbolos: function (i, j, k, l, m) {
var n = a.EleSimbolos, o = c(), p = o && o.editarEstado ? o.editarEstado() : null, q = a.BimInst;
if (!n || !p || !p.estado) return;
var r = null;
try { if (q && ((p.estado.instalacoes || {}).pecas || []).length) r = (q.redeDesenho && o.familiaVersao) ? q.redeDesenho(p.estado, o.familiaAvaliar, o.familiaVersao()) : q.rede(p.estado, o.familiaAvaliar); } catch (v) { r = null; }
var s = n.naVista({ estado: p.estado, ligacoes: r && r.ligacoes, linhas: j.linhas, linhasUd: j.linhasUd,
itens: k.eleRef ? k.eleRef.itens : [], pecas: m && m.pecas, poses: m && m.poses, desenhando: !!(m && m.desenhando) });
if (k.eleRef) k.eleRef.itens = s.itens;
k.ocultarUd = s.ocultar;
if (!l) {
var t = this._cache[i.id], u = t && t.dados ? t.dados : j;
u.eleHit = s.hit; u.eleAlias = s.alias;
}
},
_bancadasTracejadas: function (i, j) {
var k = b(), l = c(), m = i.linhasUd, n = i.linhas; if (!k.Acima.bancada || !m || !n || m.length !== n.length || !l || !l.editarEstado) return;
var o = (l.editarEstado() || {}).estado, p = {}, q = false;
((o && o.familias) || []).forEach(function (w) { if (w && /bancada/i.test(String(w.famId) + " " + String(w.nome || ""))) { p["edit:" + w.id] = []; q = true; } });
if (!q) return;
for (var r = 0; r < m.length; r++) { var s = m[r] && m[r].u != null ? String(m[r].u) : ""; if (p[s]) p[s].push(r); }
var t = {}, u = 0, v = [];
Object.keys(p).forEach(function (w) { var x = p[w]; if (x.length < 3) return; var y = k.Acima.bancada(w, x.map(function (z) { return n[z]; })); if (!y) return; v.push(y.item); y.tira.forEach(function (z) { t[x[z]] = 1; u++; }); });
if (!v.length) return;
j.acima = (j.acima || []).concat(v); if (j.acimaRotulo == null) j.acimaRotulo = "fundo";
if (!u) return;
j.ocultarLinha = t;
},
_anotarBase: function (i, j, k) {
var l = this, m = { tipo: j.tipo, cortes: j.cortes, linhas: j.linhas };
if (j.chao) m.chao = j.chao;
if (j.area) m.area = j.area;
if (j.instImagens) { m.instImagens = j.instImagens; if (j.instClip) m.instClip = j.instClip; }
if (j.portas && j.portas.length) m.portas = j.portas;
if (j.escadas && j.escadas.length) m.escadas = j.escadas;
if (j.subj && i.tipo === "planta" && !k) m.subj = j.subj;
if (i.tipo === "planta" && j.acima && j.acima.length && this.acimaCfg(i.id).on) {
var n = b().Acima, o = this._p6 ? this._p6() : null, p = ""; try { if (o) p = (o.efetivo(o.estado().vistas[i.id] || o.vistaPadrao("planta"), o.estado()) || {}).disciplina || ""; } catch (Ba) { p = ""; }
m.acima = n.soPedidas ? n.soPedidas(j.acima, p, this.acimaCfg(i.id).quais) : j.acima; m.acimaRotulo = this.acimaCfg(i.id).rotulo;
}
if (i.tipo === "planta" && this.acimaCfg(i.id).on) this._bancadasTracejadas(j, m);
if (i.tipo === "planta") {
m.cad = this._cadDesenho(i.nivel.id);
try {
var q = c(), r = a.BimInst;
if (r && q && q.editarEstado) {
var s = q.editarEstado();
if (s && s.estado && s.estado.instalacoes && (s.estado.instalacoes.trechos.length || s.estado.instalacoes.pecas.length || (s.estado.instalacoes.referencias || []).length))
m.inst = r.planta(s.estado, Object.assign(this._opcInst(i, s.estado), { yFundo: i.nivel.y - Math.max(i.abaixo, 0.8), yCorte: i.nivel.y + i.altura, yTopo: this.instTopo(i), rede: (r.redeDesenho && q.familiaVersao) ? r.redeDesenho(s.estado, q.familiaAvaliar, q.familiaVersao()) : r.rede(s.estado, q.familiaAvaliar),
legenda: !!(a.BimInstUI && a.BimInstUI.legendaLigada && a.BimInstUI.legendaLigada()) }));
if (m.inst && a.EleSimbolos) {
var t = {}; Object.keys(m.inst).forEach(function (Ba) { t[Ba] = m.inst[Ba]; });
t.textos = (m.inst.textos || []).map(function (Ba) {
var Ca = Ba && Ba.livre && Ba.sistema === "eletrica" ? /^S(?:3w|4w)?(?:\+S(?:3w|4w)?)*(?: +|$)/.exec(String(Ba.t)) : null;
if (!Ca) return Ba;
var Da = {}; Object.keys(Ba).forEach(function (Ea) { Da[Ea] = Ba[Ea]; }); Da.t = String(Ba.t).slice(Ca[0].length); return Da;
}).filter(function (Ba) { return !Ba || Ba.t !== ""; });
m.inst = t;
}
try {
var u = this._p6(), v = m.inst && u && u.ocultaDeSistema ? u.ocultaDeSistema(i.id, !!k) : null;
if (v) {
var w = function (Ba) { return !Ba || Ba.legenda || !v(Ba.sistema); }, x = {};
Object.keys(m.inst).forEach(function (Ba) { x[Ba] = m.inst[Ba]; });
x.linhas = (m.inst.linhas || []).filter(w); x.simbolos = (m.inst.simbolos || []).filter(w); x.textos = (m.inst.textos || []).filter(w);
if (m.inst.setas) x.setas = m.inst.setas.filter(w);
m.inst = x;
}
} catch (Ba) { }
var y = j.info && j.info.nivelInst ? j.info.nivelInst.usado : null;
if (m.inst && y) {
var z = {};
(m.inst.linhas || []).forEach(function (Ba) { if (!Ba.legenda && Ba.seg) z[Math.round((Ba.seg[0] + Ba.seg[2]) * 500) + "|" + Math.round((Ba.seg[1] + Ba.seg[3]) * 500)] = { seg: Ba.seg, id: Ba.id }; });
m.inst.linhas = (m.inst.linhas || []).filter(function (Ba) { return Ba.legenda || Ba.ref; });
m.inst.simbolos = [];
try { this._rotulosInst(i, j, m.inst, z, s.estado.instalacoes.pecas); } catch (Ba) {}
}
}
} catch (Ba) {}
try {
var A = this._eleRefCfg(i, k), B = a.EleCircuitosUI;
if (!k) { if (A) { this._eleSusp = this._eleSusp || {}; this._eleSusp[i.id] = !!A.suspenso; } else if (this._eleSusp) delete this._eleSusp[i.id]; }
if (A && A.como && B && B.primitivasVista) {
var C = this, D = i.id;
var E = B.primitivasVista(i.nivel.y, this.estilo(i.id).escala, k ? null : { assincrono: true, quem: D,
aoPronto: function () { try { C.redesenhar(D, false); } catch (Ba) {} },
aoComecar: function () { try { C._eleDes = C._eleDes || {}; C._eleDes[D] = true; C._marcaDesenhando(D); } catch (Ba) {} },
visivel: function () {
var Ba = C._cache && C._cache[D], Ca = C.def(D), Da = Ca ? C._eleRefCfg(Ca) : null;
if (!Ba || !Ba.el || !Da || !Da.como) return false;
if (Ba.el.isConnected === false) return false;
return !Ba.el.getClientRects || Ba.el.getClientRects().length > 0;
} });
if (!k) { this._eleDes = this._eleDes || {}; this._eleDes[D] = !!(E && E.desenhando); }
var F = !k && !!(E && E.desenhando);
if (E && E.ok) {
var G = { eletrodutos: A.eletrodutos, simbolos: true, fiacao: A.fiacao, textos: A.textos, ambientes: A.textos, arquitetura: false };
m.eleRef = { itens: (E.itens || []).filter(function (Ba) { return G[Ba.camada] !== false; }), avisos: E.avisos || [], escala: E.escala, pav: E.pav };
if (m.inst) {
var H = {}, I = function (Ba) { return !Ba || Ba.legenda || Ba.sistema !== "eletrica"; };
var J = function (Ba) { if (I(Ba)) return Ba; var Ca = {}; Object.keys(Ba).forEach(function (Da) { Ca[Da] = Ba[Da]; }); Ca.fundo = true; return Ca; };
Object.keys(m.inst).forEach(function (Ba) { H[Ba] = m.inst[Ba]; });
H.linhas = F ? (m.inst.linhas || []).filter(function (Ba) { return I(Ba) || !Ba.chamada; }).map(J) : (m.inst.linhas || []).filter(I);
H.simbolos = F ? (m.inst.simbolos || []).map(J) : (m.inst.simbolos || []).filter(I);
H.textos = (m.inst.textos || []).filter(I);
m.inst = H;
}
} else if (E && E.motivo) m.eleRefMotivo = E.motivo;
} else if (!k && this._eleDes) this._eleDes[i.id] = false;
} catch (Ba) { }
try { this._eleSimbolos(i, j, m, k, m.eleRef ? E : null); } catch (Ba) { }
try {
var K = a.BimTelhado, L = c(), M = L && L.editarEstado ? L.editarEstado() : null, N = this.estilo(i.id), O = null;
try { var P = this._p6(); O = P && P.estado ? P.estado().vistas[i.id] : null; } catch (Ba) { O = null; }
var Q = typeof N.caimentoTelha === "boolean" ? N.caimentoTelha : (K && K.caimentoAuto ? K.caimentoAuto(i.nome + " " + (i.nivel && i.nivel.nome), O && O.modeloId) : false);
if (Q && K && K.caimentosPlanta && M && M.estado && M.estado.telhados && M.estado.telhados.length) {
var R = K.caimentosPlanta(M.estado, {});
if (R.length) m.caimentos = R;
}
} catch (Ba) { }
try { var S = this.marcasEsquadrias(i); if (S.length) { m.esquadrias = S; this._aplicarRotulos(i, m); } } catch (Ba) { }
try {
var T = a.WoodFrameQuadro, U = c() && c().editarEstado ? c().editarEstado() : null;
if (T && U && U.estado && (U.estado.caixas || []).some(function (Ba) { return T.ehWf(Ba); })) {
var V = T.vaosDasParedes(U.estado, {}), W = j.yCorte != null ? j.yCorte : i.nivel.y + i.altura, X = [];
U.estado.caixas.forEach(function (Ba) { if (!T.ehWf(Ba)) return; var Ca = T.planta(Ba, V[Ba.id] ? V[Ba.id].aceitos : [], W); if (Ca) X.push(Ca); });
if (X.length) m.wf = X;
}
} catch (Ba) { }
try {
var Y = a.ParedeCamadas, Z = a.BimArq, _ = c() && c().editarEstado ? c().editarEstado() : null;
if (Y && Z && Z.pecasParede && _ && _.estado && (_.estado.caixas || []).some(function (Ba) { return Y.ehCamadas(Ba); })) {
var $ = a.WoodFrameQuadro, aa = $ && $.vaosDasParedes ? $.vaosDasParedes(_.estado, {}) : {};
var ba = j.yCorte != null ? j.yCorte : i.nivel.y + i.altura, ca = {}, da = [];
_.estado.caixas.forEach(function (Ba) { if (Ba && Ba.tipo === "parede") ca[Ba.id] = Ba; });
var ea = null; try { var fa = a.BimModeloVista, ga = fa && fa.ativo && fa.ativo() ? fa.estado().vistas[i.id] : null; ea = ga ? fa._faseDe(fa.efetivo(ga, fa.estado())) : null; } catch (Ba) { ea = null; }
_.estado.caixas.forEach(function (Ba) {
if (!Y.ehCamadas(Ba)) return;
var Ca = aa[Ba.id] ? aa[Ba.id].aceitos : [], Da = Z.pecasParede(Ba, Ca);
var Ea = Da && Da.pecas ? Y.planta(Ba, Da.pecas, ba, ca) : null;
if (Ea && a.ParedeSeca && ParedeSeca.ehSeca(Ba)) { var Fa = ParedeSeca.paraParede(Ba, Ca); if (Fa && Fa.ok) Ea.itens = Ea.itens.concat(ParedeSeca.plantaPerfis(Fa, ba)); }
if (Ea && ea && ea("edit:" + Ba.id) && ea("edit:" + Ba.id).status === "existente") Ea.existente = true;
if (Ea) da.push(Ea);
});
if (da.length) m.wf = (m.wf || []).concat(da);
}
} catch (Ba) { }
try { if (this._blocoUlt) delete this._blocoUlt[i.id]; var ha = this._blocosPlanta(i, j); if (ha) { m.blocos = ha; m.blocosX = this._blocoExtras; } } catch (Ba) { try { console.warn("[blocos na planta]", Ba); } catch (Ca) {} }
try { var ia = this._telasPlanta(i, j, m.blocos); if (ia) m.telas = ia; } catch (Ba) { try { console.warn("[tela de amarração]", Ba); } catch (Ca) {} }
m.marcas = this.estado().cortes.map(function (Ba) {
var Ca = Ba.bx - Ba.ax, Da = Ba.bz - Ba.az, Ea = Math.sqrt(Ca * Ca + Da * Da) || 1, Fa = Da / Ea, Ga = -Ca / Ea;
if (Ba.inv) { Fa = -Fa; Ga = -Ga; }
return { id: Ba.id, letra: Ba.letra, a: [Ba.ax, Ba.az], b: [Ba.bx, Ba.bz], olhar: [Fa, Ga] };
});
try {
var ja = c(), ka = (a.BimPrevia && a.BimPrevia.modelador() && ja && ja.editarEstado) ? ja.editarEstado() : null;
m.cotasModelo = ((ka && ka.estado && ka.estado.cotas) || []).map(function (Ba) { return { id: Ba.id, a: [Ba.a.x, Ba.a.z], b: [Ba.b.x, Ba.b.z], off: Ba.off, valor: Ba.valor }; });
} catch (Ba) { m.cotasModelo = []; }
try { if (a.MetalCriarUI && a.MetalCriarUI.cotasEixosPlanta) m.cotasModelo = m.cotasModelo.concat(a.MetalCriarUI.cotasEixosPlanta()); } catch (Ba) {}
try {
var la = a.BimAmbienteUI;
if (la && la.anotarPlanta) { var ma = la.anotarPlanta(i, this.estilo(i.id), this.niveis()); if (ma) { m.ambientes = ma; this._aplicarRotulos(i, m); } }
} catch (Ba) {}
try {
var na = a.BimAnot, oa = {}; (m.esquadrias || []).forEach(function (Ba) { oa[Ba.id] = Ba.marca; });
if (na && na.anotarPlanta) { var pa = na.anotarPlanta(i, this.estilo(i.id), { marcadas: oa }); if (pa) m.anotacao = pa; }
} catch (Ba) {}
try { if (a.BimTerrenoUI && a.BimTerrenoUI.ativo()) m.cad = (m.cad || []).concat(a.BimTerrenoUI.anotarPlanta(i, this.niveis())); } catch (Ba) {}
} else {
m.niveis = this.niveis().map(function (Ba) { return { nome: Ba.nome, y: -Ba.y, cota: Ba.y }; });
try { var qa = this._alvMontagem(i, j); if (qa) m.alvMontagem = qa; } catch (Ba) { try { console.warn("[alvenaria no corte]", Ba); } catch (Ca) {} }
}
var ra = [];
try { var sa = c() && c().editarEstado ? c().editarEstado() : null; ra = (sa && sa.estado && sa.estado.eixos) || []; } catch (Ba) { ra = []; }
if (ra.length) {
if (i.tipo === "planta") m.eixos = ra.map(function (Ba) { return { id: Ba.id, nome: Ba.nome, a: [Ba.x0, Ba.z0], b: [Ba.x1, Ba.z1] }; });
else {
var ta = i.corte, ua = ta.bx - ta.ax, va = ta.bz - ta.az, wa = Math.sqrt(ua * ua + va * va) || 1, xa = va / wa, ya = -ua / wa;
if (ta.inv) { xa = -xa; ya = -ya; }
m.eixos = [];
ra.forEach(function (Ba) {
var Ca = Ba.x1 - Ba.x0, Da = Ba.z1 - Ba.z0, Ea = ua * Da - va * Ca; if (Math.abs(Ea) < 1e-9) return;
var Fa = ((Ba.x0 - ta.ax) * va - (Ba.z0 - ta.az) * ua) / Ea; if (Fa < -1e-6 || Fa > 1 + 1e-6) return;
var Ga = Ba.x0 + Fa * Ca, Ha = Ba.z0 + Fa * Da;
m.eixos.push({ id: Ba.id, nome: Ba.nome, x: (Ga - ta.ax) * (-ya) + (Ha - ta.az) * xa });
});
}
}
try { var za = a.BimAnot2DUI; if (za && za.anotarVista) { var Aa = za.anotarVista(i); if (Aa) m.anotP7 = Aa; } } catch (Ba) {}
try { var o = a.BimModeloVista; if (o && o.posAnotacao && o.ativo && o.ativo()) o.posAnotacao(i.id, m); } catch (Ba) {}
return m;
},
montar: function (i, j) {
if (/^d2t-/.test(String(j))) return !!(a.BimTabelaUI && a.BimTabelaUI.montar(i, j));
var k = this.def(j); if (!i || !k) return false;
var l = this._cache[j] || (this._cache[j] = {});
l.tela = i;
var m = i.querySelector(".d2-vista-tela");
if (!m) { m = document.createElement("div"); m.className = "d2-vista-tela"; i.appendChild(m); }
l.el = m;
this._ligarInteracao(m, j);
var n = !!l.sujo; l.sujo = false;
if (n && l.dados) { var o = l.vb ? f(l.vb) : null, p = this._redesenhar(j, true, true); if (p && o) this._aplicarVb(j, o); return p; }
if (!l.dados && !n) { var q = this._usarAntes(j); if (q) { l.dados = q; l.info = q.info; } }
return this._redesenhar(j, !l.dados, true);
},
visivel: function (i) { var j = this._cache[i]; if (!j || !j.el) return false; try { return j.el.getClientRects().length > 0; } catch (k) { return true; } },
descartar: function () {
this._cache = {}; this._est = null; this._cadMem = {}; this._cadPedido = {}; this._pre = {}; this._pick = null; this._ger++;
if (this._fila) { try { this._fila.limpar(); } catch (i) {} }
},
desmontar: function (i) { if (/^d2t-/.test(String(i)) && a.BimTabelaUI) a.BimTabelaUI.desmontar(i); delete this._cache[i]; if (this._pick && this._pick.id === i) this._pick = null; },
_ger: 0,
_pre: {},
_fila: null,
ANTES_MAX: 3,
QUIETO_FUNDO_MS: 20000,
mudou: function () { this._ger++; this._agendarFundo(); },
sujar: function (i) { var j = this._cache[i]; if (j) j.sujo = true; this.mudou(); },
_filaObj: function () {
if (this._fila) return this._fila;
var i = a.BimFluidez; if (!i || !i.Fila || typeof setTimeout !== "function") return null;
var j = this, k = a.document;
this._fila = new i.Fila({
agora: function () { return Date.now(); },
agendar: function (n, o) { return setTimeout(function () { if (typeof a.requestIdleCallback === "function") a.requestIdleCallback(n, { timeout: 3000 }); else n(); }, o); },
cancelar: function (n) { clearTimeout(n); },
ocupado: function () {
try {
if (k && k.body && !k.body.classList.contains("bim-app")) return true;
var n = c(); return !!(n && n.cameraParadaMs && n.cameraParadaMs() < 600);
} catch (o) { return false; }
},
log: function (n, o) { try { if (a.console && console.warn) console.warn("[bim2d] " + n, o && o.message ? o.message : o || ""); } catch (p) {} }
});
if (k && k.addEventListener) {
var l = this._fila, m = function () { l.entrada(); };
["pointerdown", "pointermove", "wheel", "keydown"].forEach(function (n) { try { k.addEventListener(n, m, { capture: true, passive: true }); } catch (o) {} });
}
return this._fila;
},
_idsAntes: function () {
var i = [], j = this.niveis(), k = j.filter(function (p) { return !/terreno|funda|sondag/i.test(p.nome || ""); })[0] || j[0];
if (k) i.push(this.idPlanta(k.id));
var l = this.estado().cortes; if (l.length) i.push(this.idCorte(l[0].id));
var m = this._p6();
if (m) { try { var n = m.estado().vistas || {}, o = Object.keys(n).filter(function (p) { return n[p] && n[p].tipo === "elevacao"; })[0]; if (o) i.push(o); } catch (p) {} }
return i.slice(0, this.ANTES_MAX);
},
_chaveAntes: function (i) {
var j = c(), k = this.def(i); if (!j || !j.assinaturaVista || !k) return null;
var l = null; try { l = j.assinaturaVista(); } catch (s) { l = null; } if (!l) return null;
var m = a.BimFluidez && a.BimFluidez.Hash ? new a.BimFluidez.Hash() : null; if (!m) return null;
try {
var n = this._p6(), o = a.BimInstUI;
m.txt(JSON.stringify(k)).txt(JSON.stringify(this.acimaCfg(i))).txt(this._temConvencao(k) ? "cv" : "").txt(JSON.stringify(this.estado().area || null));
if (n) {
var p = n.estado(), q = p.vistas[i] || n.vistaPadrao(/^d2c-/.test(String(i)) ? "corte" : "planta"), r = n.efetivo(q, p);
if (r && r.filtros && Object.keys(r.filtros).length) return null;
m.txt(JSON.stringify(r)).txt(JSON.stringify(p.vistas[i] || null)).num(n.dados && n.dados().prontos ? 1 : 0).txt((n.realceNaTela && n.realceNaTela(i)) || "");
} else m.txt("-");
m.txt(JSON.stringify([o ? o._nivelFeito || "" : "", o && o._previaHidro ? !!o._previaHidro() : null, a.HidSombra ? a.HidSombra.ligada !== false : null, o ? o.modoCor || "" : ""]));
} catch (s) { return null; }
return this._ger + "|" + l + "|" + m.valor();
},
_usarAntes: function (i) {
var j = this._pre[i]; if (!j) return null;
delete this._pre[i];
var k = this._chaveAntes(i);
return k && k === j.chave ? j.dados : null;
},
antesProntas: function () { var i = this; return Object.keys(this._pre).filter(function (j) { return i._pre[j] && i._pre[j].chave === i._chaveAntes(j); }); },
soltarAntes: function () { this._pre = {}; },
_agendarFundo: function () {
var i = this._filaObj(); if (!i) return;
var j = this;
Object.keys(this._cache).forEach(function (k) {
var l = j._cache[k]; if (!l || !l.sujo || !l.el || !j.ehVista2d(k)) return;
i.pedir("refazer:" + k, function () { j._refazerFundo(k); }, 2, j.QUIETO_FUNDO_MS);
});
if (a.BimPropsUI && a.BimPropsUI.ativo && a.BimPropsUI.ativo()) i.pedir("propriedades", function () { a.BimPropsUI.contextoTela(); }, 3);
this.agendarAntes();
},
agendarAntes: function () {
var i = this._filaObj(); if (!i) return;
var j = this;
i.pedir("antes", function () {
j._idsAntes().forEach(function (k) { if (!j._cache[k]) i.pedir("antes:" + k, function () { j._antesFundo(k); }, 1, j.QUIETO_FUNDO_MS); });
}, 1, j.QUIETO_FUNDO_MS);
},
_refazerFundo: function (i) {
var j = this._cache[i]; if (!j || !j.sujo || !j.el || this.visivel(i)) return false;
j.sujo = false;
this._fundo = true;
var k = a.HidSombra; if (k) k.prioAgora = 0;
try { this.atualizar(i); } finally { this._fundo = false; if (k) k.prioAgora = 1; }
j.camadaPend = true;
return true;
},
_antesFundo: function (i) {
if (this._cache[i]) return false;
var j = this.def(i); if (!j) return false;
var k = this._chaveAntes(i); if (!k) return false;
if (this._pre[i] && this._pre[i].chave === k) return false;
var l = this, m = a.BimMateriaisUI, n = null;
var o = a.HidSombra, p = function () { if (o) o.prioAgora = 0; try { return l._extrairTela(j); } finally { if (o) o.prioAgora = 1; } };
n = m && m.emLote ? m.emLote(p) : p();
if (!n || !n.ok) return false;
var q = this._chaveAntes(i); if (!q) return false;
this._pre[i] = { chave: q, dados: n, em: Date.now() };
var r = Object.keys(this._pre); if (r.length > this.ANTES_MAX) { r.sort(function (s, t) { return l._pre[s].em - l._pre[t].em; }); delete this._pre[r[0]]; }
return true;
},
_camadas: function (i) {
try { if (a.BimPlantaModelar && a.BimPlantaModelar.aposDesenhar) a.BimPlantaModelar.aposDesenhar(i); } catch (j) {}
try { if (a.BimSelecao && a.BimSelecao.aposDesenhar) a.BimSelecao.aposDesenhar(i); } catch (j) {}
try { if (a.InfCercaUI && a.InfCercaUI.aposDesenhar) a.InfCercaUI.aposDesenhar(i); } catch (j) {}
try { if (a.BimMarcaCorte && a.BimMarcaCorte.aposDesenhar) a.BimMarcaCorte.aposDesenhar(i); } catch (j) {}
},
_extrairTela: function (i) {
this._ligarSombra();
this._assinc = true;
try { return this._extrair(i); } finally { this._assinc = false; }
},
revestPronto: function () {
var i = this, j = 0; function k(l) { return !!(l && l.info && l.info.revestPendente); }
Object.keys(i._pre).forEach(function (l) { if (k(i._pre[l].dados)) delete i._pre[l]; });
Object.keys(i._cache).forEach(function (l) {
var m = i._cache[l]; if (!m || !m.el || (!k(m.dados) && !k(m._pend))) return;
if (i.visivel && !i.visivel(l)) { m.sujo = true; j++; return; }
i._fundo = true; try { i.atualizar(l); } catch (n) { } finally { i._fundo = false; }
});
if (j) { try { i._agendarFundo(); } catch (l) { } }
},
esvaziou: function () {
var i = this;
this._pre = {};
clearTimeout(this._esvT);
this._esvT = setTimeout(function () {
Object.keys(i._cache).forEach(function (j) {
var k = i._cache[j]; if (!k || !k.el) return;
if (i.visivel && !i.visivel(j)) { k.sujo = true; return; }
try { i.atualizar(j); } catch (l) { }
});
}, 30);
},
_desenhandoDe: function (i) { try { var j = i && i.info && i.info.nivelInst && i.info.nivelInst.sombra; return !!(j && j.desenhando); } catch (k) { return false; } },
_ligarSombra: function () {
var i = a.HidSombra, j = this; if (!i || i._b2Ligado) return;
i._b2Ligado = true;
i.aoPronto = function () {
Object.keys(j._pre).forEach(function (l) { if (j._desenhandoDe(j._pre[l].dados)) delete j._pre[l]; });
var k = 0;
Object.keys(j._cache).forEach(function (l) {
var m = j._cache[l]; if (!m || !m.el) return;
if (m._pend) { clearTimeout(m._pendT); m.dados = m._pend; m.info = m._pend.info; m._pend = null; }
if (!j._desenhandoDe(m.dados)) return;
if (j.visivel && !j.visivel(l)) { m.sujo = true; k++; return; }
var n = false; try { n = j._aplicarSombra(l); } catch (o) { n = false; try { if (a.console) console.warn("[bim2d] a sombra pronta não entrou direto; extraindo de novo", o && o.message); } catch (p) {} }
if (n) return;
j._fundo = true;
try { j.atualizar(l); } catch (o) {} finally { j._fundo = false; }
});
if (k) { try { j._agendarFundo(); } catch (l) {} }
};
},
_aplicarSombra: function (i) {
var j = this, k = a.BimMateriaisUI;
if (k && typeof k.emLote === "function") return k.emLote(function () { return j._aplicarSombraCorpo(i); });
return this._aplicarSombraCorpo(i);
},
_aplicarSombraCorpo: function (i) {
var j = this._cache[i], k = a.HidSombra; if (!j || !j.dados || !k || !k.pronto) return false;
var l = j.dados._bruto || j.dados, m = l.info && l.info.nivelInst, n = m && m.sombra, o = n && n._patch;
if (!o || o.forro || !l.linhas) return false;
var p = k.pronto(o.assin); if (!p) return false;
var q = this.def(i); if (!q) return false;
var r = [], s = [], t = [];
p.arestas.forEach(function (z) {
var A = o.ifc[z.id] || "IFCPIPESEGMENT";
r.push(z.seg.slice()); s.push(A);
if (o.tag) t.push({ t: A, u: "edit:" + z.id, inst: z.papel === "louca" ? { k: "p5louca", pena: 1, cor: "#8c8c8c", padrao: "continua" } : (z.sil ? { k: "p5silhueta", pena: 1, cor: "#1c1c1c", padrao: "continua" } : { k: "p5aresta", pena: 1, cor: "#1c1c1c", padrao: "continua" }) });
});
var u = function (z, A) { return z.slice(0, o.ini).concat(A, z.slice(o.ini + o.n)); };
l.linhas = u(l.linhas, r);
if (l.linhasIfc) l.linhasIfc = u(l.linhasIfc, s);
if (o.tag && l.linhasUd) l.linhasUd = u(l.linhasUd, t);
var v = p.imagens.map(function (z) { var A = z.href || z._href || (z._href = k.pngDe(z)); return { x: z.x, y: z.y, w: z.w, h: z.h, ang: z.ang, href: A, u: "edit:" + z.id, papel: z.papel }; }).filter(function (z) { return !!z.href; });
l.instImagens = v.length ? v : undefined;
m.imagens = v; n.desenhando = false; n._patch = null; n.imagens = v.length; n.arestas = p.arestas.length; m.linhas = (m.linhas || 0) - o.n + r.length;
var w = this._p6(), x = l;
if (j.dados._bruto && w) { try { x = w.posExtracao(q.id, l, q.p6 === "chamada" ? q.ret : null); } catch (z) { return false; } }
else if (w && j.dados === l) { try { x = w.posExtracao(q.id, l, q.p6 === "chamada" ? q.ret : null); } catch (z) { return false; } }
j.dados = x; j.info = x.info;
var y = j.vb ? f(j.vb) : null;
this.redesenhar(i, false);
if (y) this._aplicarVb(i, y);
return true;
},
_marcaDesenhando: function (i) {
var j = this._cache[i], k = a.document; if (!j || !j.el || !k) return;
var l = j.el.querySelector(".d2-desenhando"), m = this._desenhandoDe(j.dados), n = !!(this._eleDes && this._eleDes[i]);
if (!m && !n) { if (l) l.parentNode.removeChild(l); return; }
if (!l) { l = k.createElement("div"); l.className = "d2-desenhando"; l.setAttribute("role", "status"); j.el.appendChild(l); }
l.setAttribute("data-d2-desenhando", m ? "inst" : "ele");
l.textContent = m ? "Desenhando as instalações…" : "Desenhando a planta elétrica…";
l.title = "A planta das instalações está sendo desenhada em segundo plano: a tela continua livre e o desenho aparece aqui quando ficar pronto.";
},
redesenhar: function (i, j) { return this._redesenhar(i, j, false); },
_redesenhar: function (i, j, k) {
if (j && !k && !this._fundo) this._ger++;
var l = this, m = a.BimMateriaisUI;
if (m && typeof m.emLote === "function") return m.emLote(function () { return l._redesenharCorpo(i, j); });
return this._redesenharCorpo(i, j);
},
_redesenharCorpo: function (i, j) {
var k = this.def(i), l = this._cache[i]; if (!k || !l || !l.el) return false;
if (!j && l._pend) return true;
l.camadaPend = false;
if (j || !l.dados) {
var m = this._extrairTela(k);
if (m && m.ok) { try { var n = this._p6 ? this._p6() : null; m._temp = !!(n && n.temporarioAtivo && n.temporarioAtivo()); } catch (v) { m._temp = false; } }
if (!m || !m.ok) { l.el.innerHTML = '<div class="d2-vazio">' + ((m && m.erro) || "Não consegui gerar o desenho.") + "</div>"; l.dados = null; l._pend = null; return false; }
if (l.dados && !this._desenhandoDe(l.dados) && this._desenhandoDe(m) && m.info.nivelInst.sombra.provisoria) {
var o = this; clearTimeout(l._pendT); l._pend = m;
l._pendT = setTimeout(function () { if (l._pend !== m) return; l._pend = null; l.dados = m; l.info = m.info; o.redesenhar(i, false); }, this.ADIAR_MS || 6000);
return true;
}
l._pend = null; clearTimeout(l._pendT);
l.dados = m; l.info = m.info;
}
var p = { titulo: k.nome }, q = this._p6(); if (q) q.extraSvg(i, l.dados, p);
var r = l.dados;
try { if (a.BimCoresCatUI) r = a.BimCoresCatUI.aplicar2D(i, l.dados, p) || l.dados; } catch (v) { r = l.dados; }
try { if (a.HidVistaCalcUI && a.HidVistaCalcUI.ligada) r = a.HidVistaCalcUI.aplicar2D(i, r, p) || r; } catch (v) { }
var s = b().svg(this._anotar(k, r), this.estilo(i), p);
var t = l.vb;
l.el.innerHTML = s.svg;
l.svg = l.el.querySelector("svg");
l.vbTotal = s.vb;
if (q && q.instLeve && q.instLeve(i)) l.el.setAttribute("data-d2-leve", "1"); else l.el.removeAttribute("data-d2-leve");
l.svgN = (this._nSvg = (this._nSvg || 0) + 1);
if (a.BimVisual) {
var u = l.svg && l.svg.getAttribute && l.svg.getAttribute("data-d2-visual") ? l.svg.style.getPropertyValue("--d2-papel") : ""; if (l.el && l.el.style) l.el.style.background = u || "";
try { this._fundoTela(i); } catch (v) { try { console.warn("[modelo de vista]", v); } catch (w) {} }
}
if (l._ocultosJa || l._fixosJa) this._aplicarOcultos(l);
if (t && !j) this._aplicarVb(i, t); else this._aplicarVb(i, s.vb);
if (this._pick && this._pick.id === i) l.el.setAttribute("data-d2-pick", "1");
this._marcaDesenhando(i);
this._alvBotao(i);
this._camadas(i);
if (a.DetalheIsoUI && a.DetalheIsoUI.camada) { try { a.DetalheIsoUI.camada(i); } catch (v) {} }
if (a.InfMapaPlantaUI) { try { a.InfMapaPlantaUI.aplicar(i); } catch (v) {} }
return true;
},
_aplicarVb: function (i, j) {
var k = this._cache[i]; if (!k || !k.svg) return;
k.vb = { x: j.x, y: j.y, w: j.w, h: j.h };
k._vbStr = j.x + " " + j.y + " " + j.w + " " + j.h;
k.svg.setAttribute("viewBox", k._vbStr);
this._penasZoom(i);
if (a.InfMapaPlantaUI) { try { a.InfMapaPlantaUI.agendar(i); } catch (l) {} }
},
_penasZoom: function (i) {
var j = this._cache[i], k = a.BimPenasZoom; if (!j || !j.svg || !k || j._pzAg) return;
if (j._sz && !(j._sz.w > 0 && j._sz.h > 0)) return;
var l = this, m = a.requestAnimationFrame || function (n) { return a.setTimeout(n, 16); };
j._pzAg = true;
m(function () {
j._pzAg = false;
try { var n = l.estilo ? l.estilo(i) : null; if (j.svg) k.aplicar(j.svg, { escala: n && n.escala, escalaTela: l.escalaTela(i), modelo: !!(n && n.visual) }); } catch (o) {}
});
},
escalaTela: function (i) {
var j = this._cache[i]; if (!j || !j.svg || !j.svg.getScreenCTM) return 0;
var k = j._sz, l = j.vb;
if (k && k.w > 0 && k.h > 0 && l && l.w > 0 && l.h > 0 && j.svg.getAttribute("viewBox") === j._vbStr) {
var m = Math.min(k.w / l.w, k.h / l.h), n = j._k;
if (n && n.svg === j.svg && n.sz === k) return m * n.v;
if (n && n.sz === k && n.id === (j.svg.getAttribute("preserveAspectRatio") || "")) { j._k = { svg: j.svg, sz: k, v: n.v, id: n.id }; return m * n.v; }
var o = j.svg.getScreenCTM();
if (o && o.a > 0) { j._k = { svg: j.svg, sz: k, v: o.a / m, id: j.svg.getAttribute("preserveAspectRatio") || "" }; return o.a; }
return 0;
}
var p = j.svg.getScreenCTM(); return p && p.a > 0 ? p.a : 0;
},
ajustar: function (i) { var j = this._cache[i]; if (j && j.vbTotal) this._aplicarVb(i, j.vbTotal); },
atualizar: function (i) {
var j = this._cache[i]; if (!j || !j.el) return false;
var k = j.vb ? f(j.vb) : null, l = this.redesenhar(i, true);
if (l && k) this._aplicarVb(i, k);
return l;
},
ocultarJa: function (i) {
var j = this, k = (i || []).map(String).filter(function (m) { return /^edit:/.test(m); });
if (!k.length) return function () {};
var l = [];
Object.keys(this._cache).forEach(function (m) {
var n = j._cache[m]; if (!n || !n.el || !n.dados) return;
if (n._ocultosDe !== n.dados) { n._ocultosJa = {}; n._ocultosDe = n.dados; }
k.forEach(function (o) { n._ocultosJa[o] = 1; });
j._aplicarOcultos(n); l.push(m);
});
return function () {
l.forEach(function (m) { var n = j._cache[m]; if (!n) return; n._ocultosJa = null; n._ocultosDe = null; try { j.redesenhar(m, false); } catch (o) {} });
};
},
fixarJa: function (i, j) {
var k = this._cache[i]; if (!k || !k.svg || !k.dados || !j) return false;
if (k._fixosDe !== k.dados) { k._fixosJa = []; k._fixosDe = k.dados; }
j.setAttribute("data-d2-provisorio", "1"); j.setAttribute("pointer-events", "none");
k._fixosJa.push(j); k.svg.appendChild(j); this._fixosN = (this._fixosN || 0) + 1;
var l = this; clearTimeout(k._fixosT); k._fixosT = setTimeout(function () { if (!k._fixosJa) return; k._fixosJa.forEach(function (m) { if (m.parentNode) m.parentNode.removeChild(m); }); k._fixosJa = null; k._fixosDe = null; }, 10000);
return true;
},
_aplicarOcultos: function (i) {
if (!i || !i.el) return;
if (i._fixosJa) {
if (i._fixosDe !== i.dados) { i._fixosJa = null; i._fixosDe = null; }
else if (i.svg) i._fixosJa.forEach(function (l) { if (l.parentNode !== i.svg) i.svg.appendChild(l); });
}
if (!i._ocultosJa) return;
if (i._ocultosDe !== i.dados) { i._ocultosJa = null; i._ocultosDe = null; return; }
var j = i.el.querySelectorAll ? i.el.querySelectorAll("image[data-d2-inst-img]") : [];
for (var k = 0; k < j.length; k++) if (i._ocultosJa[j[k].getAttribute("data-d2-inst-img")]) j[k].setAttribute("visibility", "hidden");
},
plantasAbertas: function () { var i = this; return Object.keys(this._cache).filter(function (j) { return i.ehPlanta(j); }); },
_ptSvg: function (i, j) {
var k = this._cache[i]; if (!k || !k.svg || !k.svg.getScreenCTM) return null;
var l = k._ptM, m = j && j.type === "pointermove" && !j.buttons, n = m ? Date.now() : 0;
if (!(l && l.svg === k.svg && l.vb === k._vbStr && l.sz === k._sz && (l.ev === j || (m && n - l.t < 200 && n >= l.t)))) {
var o = k.svg.getScreenCTM(); if (!o) return null;
o = o.inverse(); l = k._ptM = { svg: k.svg, vb: k._vbStr, sz: k._sz, t: n, a: o.a, b: o.b, c: o.c, d: o.d, e: o.e, f: o.f };
}
l.ev = j;
return [l.a * j.clientX + l.c * j.clientY + l.e, l.b * j.clientX + l.d * j.clientY + l.f];
},
_ligarInteracao: function (i, j) {
if (i._d2Ligado) return; i._d2Ligado = true;
var k = this, l = null, m = null, n = null;
i.addEventListener("pointerup", function (r) {
var s = n; n = null;
if (!s || Math.abs(r.clientX - s.x) > 4 || Math.abs(r.clientY - s.y) > 4) return;
var t = k._ptSvg(j, r); if (t) k.alternarGraute(j, t);
});
try { if (a.ResizeObserver) new a.ResizeObserver(function (r) { var s = k._cache[j]; if (!s) return; if (r && r.length) { var t = r[r.length - 1].contentRect, u = !(s._sz && s._sz.w > 0) && t.width > 0; s._sz = { w: t.width, h: t.height };
if (u && k.visivel(j)) try { if (a.BimSelecao) a.BimSelecao.desenhar(j); } catch (v) {} }
if (!k.visivel(j)) return; if (s.sujo) { s.sujo = false; k._fundo = true; try { k.atualizar(j); } finally { k._fundo = false; } } else if (s.camadaPend) { s.camadaPend = false; k._camadas(j); } k._penasZoom(j); }).observe(i); } catch (r) {}
i.addEventListener("wheel", function (r) {
var s = k._cache[j]; if (!s || !s.vb) return;
r.preventDefault();
var t = k._ptSvg(j, r); if (!t) return;
var u = a.BimZoomSuave;
if (!u) { var v = r.deltaY > 0 ? 1.18 : 1 / 1.18, w = s.vb; k._aplicarVb(j, { x: t[0] - (t[0] - w.x) * v, y: t[1] - (t[1] - w.y) * v, w: w.w * v, h: w.h * v }); return; }
if (!s._zs) s._zs = u.animador({
agora: function () { return a.performance && performance.now ? performance.now() : Date.now(); },
quadro: function (x) { return (a.requestAnimationFrame || function (y) { return setTimeout(y, 16); })(x); },
aplicar: function (x, y) {
var z = k._cache[j]; if (!z || !z.vb) { y.resto = 0; return; }
var A = Math.exp(x), B = z.vb, C = y.p;
k._aplicarVb(j, { x: C[0] - (C[0] - B.x) * A, y: C[1] - (C[1] - B.y) * A, w: B.w * A, h: B.h * A });
}
});
s._zs.somar({ resto: u.logFator(r, 1.18, i.clientHeight), p: t });
}, { passive: false });
var o = "text/x-nativbim-acervo";
var p = function (r) { var s = r.dataTransfer && r.dataTransfer.types; return !!s && [].indexOf.call(s, o) >= 0; };
i.addEventListener("dragover", function (r) { if (p(r) && k.ehPlanta(j)) { r.preventDefault(); r.dataTransfer.dropEffect = "copy"; } });
i.addEventListener("drop", function (r) {
if (!p(r)) return;
r.preventDefault(); r.stopPropagation();
var s = function (B) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(B); } catch (C) {} };
if (!k.ehPlanta(j)) { s("Solte a peça do Acervo na planta baixa ou no 3D."); return; }
var t = a.AcervoUI, u = t && t.pecaDoArrasto ? t.pecaDoArrasto(r.dataTransfer.getData(o)) : null, v = a.BIM;
if (!u) { s("Não reconheci a peça arrastada do Acervo."); return; }
if (!v || !v.editarArmarFamilia || !v.editarArmarFamilia(u.famId, u.tipoId)) { s("Esta peça do Acervo não está na biblioteca deste BIM."); return; }
var w = a.BimPlantaModelar, x = k._ptSvg(j, r), y = v.editarOps ? v.editarOps().length : 0;
var z = !!(w && w.clique2d && x && w.clique2d(j, { button: 0, clientX: r.clientX, clientY: r.clientY, target: r.target, shiftKey: false, ctrlKey: false, metaKey: false }, x));
var A = v.editarOps ? v.editarOps().length > y : z;
try { v.editarArmar(null); } catch (B) {}
s(A ? "Peça do Acervo colocada. Arraste outra, ou use “Colocar no modelo” na ficha para pôr várias." : "Não consegui colocar a peça neste ponto da planta.");
});
i.addEventListener("pointerdown", function (r) {
try { k._eleConfereModelar(j); } catch (R) {}
var s = k._cache[j]; if (!s || !s.vb) return;
if (s._zs) s._zs.concluir();
if (k._pick && k._pick.id === j && r.button === 0) { k._clicarPick(j, r); return; }
var t = a.DetalheIsoUI;
if (t && t.down && r.button === 0 && t.down(j, r, k._ptSvg(j, r))) { r.preventDefault(); try { i.setPointerCapture(r.pointerId); } catch (R) {} return; }
var u = a.BimContaGotas;
if (u && u.down2d && r.altKey && r.button === 0 && u.down2d(j, r, k._ptSvg(j, r))) { r.preventDefault(); r.stopPropagation(); return; }
var v = a.BimRecorteArr;
if (v && v.down(j, r, k._ptSvg(j, r))) { r.preventDefault(); r.stopPropagation(); try { i.setPointerCapture(r.pointerId); } catch (R) {} return; }
var w = a.BimAnot2DUI;
if (w && w.clique2d && r.button === 0 && w.clique2d(j, r, k._ptSvg(j, r))) return;
var x = a.BimPlantaModelar;
if (x && x.clique2d && r.button === 0 && x.clique2d(j, r, k._ptSvg(j, r))) return;
n = null;
if (r.button === 0 && !r.ctrlKey && !r.shiftKey && !r.altKey && k.estilo(j).blocosGraute && k._blocoUlt && k._blocoUlt[j] && a.AlvPlanta) {
var y = k._ptSvg(j, r);
if (y && a.AlvPlanta.celulaDe(k._blocoUlt[j].ls, y[0], y[1], 0)) { n = { x: r.clientX, y: r.clientY }; r.preventDefault(); return; }
}
var z = k._p6();
if (z && r.button === 0) {
if (z.clique2d(j, r, k._ptSvg(j, r))) return;
var A = r.target && r.target.closest ? r.target.closest("[data-d2-vista]") : null;
if (A) { k.abrir(A.getAttribute("data-d2-vista")); return; }
}
var B = r.button === 0 && r.target && r.target.closest ? r.target.closest("[data-d2-rotulo]") : null;
if (!B && r.button === 0 && typeof document !== "undefined" && document.elementsFromPoint) {
try { var C = document.elementsFromPoint(r.clientX, r.clientY) || []; for (var D = 0; D < C.length && D < 12 && !B; D++) { var E = C[D]; if (E && E.closest && /d2-amb-(tx|alvo)/.test(E.getAttribute && E.getAttribute("class") || "")) B = E.closest(".d2-amb-tag[data-d2-rotulo]"); } } catch (R) {}
}
var F = a.BimAmbienteUI;
if (B && !(a.BimPlantaModelar && a.BimPlantaModelar.ocupado && a.BimPlantaModelar.ocupado()) && !(F && F.ferramenta && F.ferramenta() === "separador")) {
var G = B.getAttribute("data-d2-rotulo"), H = k._ptSvg(j, r), I = k.rotuloOff(j, G);
if (!I) { var J = String(B.getAttribute("data-d2-auto") || "").split(" ").map(Number); if (J.length === 2 && isFinite(J[0]) && isFinite(J[1])) I = { dx: J[0], dz: J[1] }; }
if (H) {
m = { chave: G, el: B, p0: H, x: r.clientX, y: r.clientY, o0: I || { dx: 0, dz: 0 }, moveu: false, dx: 0, dz: 0 };
try { i.setPointerCapture(r.pointerId); } catch (R) {}
return;
}
}
try { var K = a.InfCercaUI; if (K && K.down2d && r.button === 0 && r.pointerType !== "touch" && !(a.BimSelecao && a.BimSelecao.mao && a.BimSelecao.mao()) && K.down2d(j, r, k._ptSvg(j, r), a.BimSelecao && a.BimSelecao._escala ? 7 / a.BimSelecao._escala(j) : 0.35)) return; } catch (R) {}
var L = a.BimAmbienteUI;
if (L && L.clique2d && r.button === 0 && L.clique2d(j, r, k._ptSvg(j, r))) return;
var M = a.BimAnot;
if (M && M.clique2d && r.button === 0 && M.clique2d(j, r, k._ptSvg(j, r))) return;
var N = r.target && r.target.closest ? r.target.closest("[data-d2-nivel]") : null;
if (N && r.button === 0) { k._menuNivel(j, N.getAttribute("data-d2-nivel"), r); return; }
var O = r.target && r.target.closest ? r.target.closest("[data-d2-corte]") : null;
if (O && r.button === 0) { k.abrir(k.idCorte(O.getAttribute("data-d2-corte"))); return; }
var P = a.BimSelecao;
if (P && P.down2d && P.down2d(j, r, k._ptSvg(j, r))) return;
if (P ? !P.panPlanta(r) : (r.button !== 0 && r.button !== 1)) return;
var Q = s.svg.getScreenCTM(); if (!Q) return;
l = { x: r.clientX, y: r.clientY, vb: f(s.vb), s: 1 / Q.a, toque: r.pointerType === "touch" };
try { i.setPointerCapture(r.pointerId); } catch (R) {}
i.setAttribute("data-d2-arrasta", "1");
});
i.addEventListener("mousedown", function (r) { if (r.button === 1) r.preventDefault(); });
i.addEventListener("auxclick", function (r) { if (r.button === 1) r.preventDefault(); });
i.addEventListener("pointermove", function (r) {
try { k._eleConfereModelar(j); } catch (y) {}
if (a.DetalheIsoUI && a.DetalheIsoUI.move && a.DetalheIsoUI._arr && a.DetalheIsoUI.move(j, r, k._ptSvg(j, r))) return;
if (!l && !m && a.BimRecorteArr && a.BimRecorteArr.move(j, r, k._ptSvg(j, r), i)) return;
if (m) {
if (!m.moveu && Math.abs(r.clientX - m.x) + Math.abs(r.clientY - m.y) < 4) return;
var s = k._ptSvg(j, r); if (!s) return;
m.moveu = true; m.dx = s[0] - m.p0[0]; m.dz = s[1] - m.p0[1];
try { m.el.setAttribute("transform", "translate(" + m.dx + " " + m.dz + ")"); } catch (y) {}
return;
}
var t = a.BimSelecao;
if (!l && t && t.move2d && t.move2d(j, r, k._ptSvg(j, r))) return;
if (k._pick && k._pick.id === j && k._pick.pts.length === 1) k._mostrarPick(j, r);
var u = k._p6(); if (!l && u && u.mover2d) u.mover2d(j, r, k._ptSvg(j, r));
var v = a.BimAmbienteUI;
if (!l && v && v.mover2d) v.mover2d(j, r, k._ptSvg(j, r));
if (!l && a.BimAnot2DUI && a.BimAnot2DUI._f) a.BimAnot2DUI.mover2d(j, r, k._ptSvg(j, r));
else if (!l && a.BimAnot2DUI && a.BimAnot2DUI.realce2d) a.BimAnot2DUI.realce2d(j, r);
if (!l && a.BimPlantaModelar && a.BimPlantaModelar.mover2d) a.BimPlantaModelar.mover2d(j, r, k._ptSvg(j, r));
if (!l) return;
var w = (r.clientX - l.x) * l.s, x = (r.clientY - l.y) * l.s;
k._aplicarVb(j, { x: l.vb.x - w, y: l.vb.y - x, w: l.vb.w, h: l.vb.h });
});
function q(r) {
if (r && a.BimRecorteArr && a.BimRecorteArr.up(j, r, r.type === "pointercancel")) return;
if (r && a.DetalheIsoUI && a.DetalheIsoUI.up && a.DetalheIsoUI.up(j, r, k._ptSvg(j, r), r.type === "pointercancel")) return;
var s = k._p6(); if (s && s.solta2d && r && r.type === "pointerup" && s.solta2d(j, r, k._ptSvg(j, r))) return;
if (m) {
var t = m; m = null;
if (t.moveu && r && r.type === "pointerup") { k.rotuloMover(j, t.chave, t.o0.dx + t.dx, t.o0.dz + t.dz); k.redesenhar(j, false); }
else if (t.moveu) { try { t.el.removeAttribute("transform"); } catch (v) {} }
else if (r && r.type === "pointerup" && a.BimAmbienteUI && a.BimAmbienteUI.ferramenta && a.BimAmbienteUI.ferramenta() && a.BimAmbienteUI.clique2d) a.BimAmbienteUI.clique2d(j, r, k._ptSvg(j, r));
else if (r && r.type === "pointerup" && /^amb:/.test(t.chave) && a.BimAmbienteUI && a.BimAmbienteUI.selecionar) a.BimAmbienteUI.selecionar(t.chave.slice(4));
return;
}
var u = a.BimSelecao;
if (l && l.toque && r && r.type === "pointerup" && u && u.clique2d && Math.abs(r.clientX - l.x) + Math.abs(r.clientY - l.y) < 8) u.clique2d(j, r, k._ptSvg(j, r));
else if (!l && u && u.up2d && r) u.up2d(j, r, k._ptSvg(j, r), r.type === "pointercancel");
l = null; i.removeAttribute("data-d2-arrasta");
}
i.addEventListener("pointerup", q); i.addEventListener("pointercancel", q);
i.addEventListener("dblclick", function (r) {
var s = r.target && r.target.closest ? r.target.closest("[data-d2-rotulo]") : null;
if (s && k.rotuloRedefinir(j, s.getAttribute("data-d2-rotulo"))) { k.redesenhar(j, false); e("Rótulo na posição automática."); return; }
if (a.BimPlantaModelar && a.BimPlantaModelar.ocupado && a.BimPlantaModelar.ocupado()) return;
try { var t = a.BimPaginacaoUI, u = k._cache[j]; if (t && t.duploDoDesenho && u && u.svg && t.duploDoDesenho(u.svg, r, k._ptSvg(j, r))) { r.preventDefault(); return; } } catch (y) {}
try { var v = a.BimSelecao, w = a.MetalComponenteUI, x = v && v.pecaEm && r ? v.pecaEm(j, k._ptSvg(j, r)) : null; if (x && a.HidPerfilUI && a.HidPerfilUI.duplo(x)) { r.preventDefault(); return; } if (x && w && w.duplo && w.duplo(x)) return; if (x && a.MetalElementoUI && a.MetalElementoUI.duplo(x)) return; } catch (y) {}
k.ajustar(j);
});
},
tracarCorte: function (i) {
var j = this._cache[i]; if (!j || !j.el) return false;
this._pick = { id: i, pts: [] };
j.el.setAttribute("data-d2-pick", "1");
var k = b().proximaLetra(this.estado().cortes.map(function (m) { return m.letra; }));
e("Corte " + k + ": clique o 1º ponto na planta (Esc cancela; Shift solta o ângulo).");
var l = this;
if (!this._escPick) {
this._escPick = function (m) { if (m.key === "Escape" && l._pick) { l.cancelarTraco(); m.stopPropagation(); } };
document.addEventListener("keydown", this._escPick, true);
}
return true;
},
cancelarTraco: function (i) {
if (!this._pick) return;
var j = this._cache[this._pick.id]; if (j && j.el) { j.el.removeAttribute("data-d2-pick"); var k = j.el.querySelector(".d2-pick"); if (k) k.parentNode.removeChild(k); }
var l = this._pick.modo === "cad", m = this._pick.modo === "linhas";
this._pick = null; if (!i) e(m ? "Escolha de linhas do desenho cancelada." : (l ? "Alinhamento cancelado." : "Corte cancelado."));
},
_travar: function (i, j, k) {
if (k) return j;
var l = j[0] - i[0], m = j[1] - i[1];
return Math.abs(l) >= Math.abs(m) ? [j[0], i[1]] : [i[0], j[1]];
},
_mostrarPick: function (i, j) {
var k = this._cache[i], l = this._ptSvg(i, j); if (!k || !l || !k.svg) return;
var m = this._pick.pts[0], n = this._pick.modo === "cad" ? l : this._travar(m, l, j.shiftKey);
var o = k.svg.querySelector(".d2-pick");
if (!o) { o = document.createElementNS("http://www.w3.org/2000/svg", "line"); o.setAttribute("class", "d2-pick"); o.setAttribute("vector-effect", "non-scaling-stroke"); k.svg.appendChild(o); }
o.setAttribute("x1", m[0]); o.setAttribute("y1", m[1]); o.setAttribute("x2", n[0]); o.setAttribute("y2", n[1]);
},
_clicarPick: function (i, j) {
if (this._pick.modo === "linhas") { var k = this._ptSvg(i, j); if (k && typeof this._pick.cb === "function") this._pick.cb({ x: k[0], y: k[1] }, j); return; }
if (this._pick.modo === "cad") { this._clicarPickCad(i, j); return; }
var l = this._ptSvg(i, j); if (!l) return;
var m = this._pick;
if (!m.pts.length) { m.pts.push(l); e("Agora o 2º ponto (Shift solta o ângulo)."); return; }
var n = m.pts[0], o = this._travar(n, l, j.shiftKey);
this.cancelarTraco(true);
if (Math.sqrt((o[0] - n[0]) * (o[0] - n[0]) + (o[1] - n[1]) * (o[1] - n[1])) < 0.3) { d("Corte curto demais: clique dois pontos mais afastados.", "aviso"); return; }
this.criarCorte(n[0], n[1], o[0], o[1]);
},
criarCorte: function (i, j, k, l, m) {
var n = this.estado();
var o = b().proximaLetra(n.cortes.map(function (r) { return r.letra; }));
var p = { id: "c" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), letra: o, ax: i, az: j, bx: k, bz: l, inv: !!(m && m.inv), prof: 0 };
if (m && m.letra && n.cortes.every(function (r) { return r.letra !== m.letra; })) p.letra = o = String(m.letra);
if (m && m.pvAuto) p.pvAuto = true;
n.cortes.push(p); this._gravar();
var q = this; Object.keys(this._cache).forEach(function (r) { if (q.ehPlanta(r)) q.redesenhar(r, false); });
this._avisarMudou();
if (m && m.silencioso) return p;
this.abrir(this.idCorte(p.id));
d("Corte " + o + " criado. Ele está em Navegador de projeto › Cortes.", "ok");
e("Corte " + o + " criado e aberto. A marca dele está na planta; os parâmetros, em Propriedades.");
return p;
},
moverCorte: function (i, j, k, l, m, n) {
var o = null; this.estado().cortes.forEach(function (r) { if (r.id === i) o = r; });
if (!o || ![j, k, l, m].every(function (r) { return isFinite(r); })) return false;
o.ax = j; o.az = k; o.bx = l; o.bz = m; if (n) o.pvAuto = true;
this._gravar();
var p = this, q = this.idCorte(i);
Object.keys(this._cache).forEach(function (r) { if (r === q || p.ehPlanta(r)) p.redesenhar(r, false); });
this._avisarMudou();
return true;
},
corteRapido: function (i) {
var j = c() && c().pavimentos2d ? c().pavimentos2d() : null;
if (!j || !j.caixa) { d("Abra um modelo primeiro.", "aviso"); return null; }
var k = j.caixaEdif || j.caixa;
var l = k.min, m = k.max, n = m[0] - l[0], o = m[2] - l[2], p = (l[0] + m[0]) / 2, q = (l[2] + m[2]) / 2, r = 1;
var s = (i === "longitudinal") === (n >= o);
return s ? this.criarCorte(l[0] - r, q, m[0] + r, q) : this.criarCorte(p, m[2] + r, p, l[2] - r);
},
excluirCorte: function (i) {
var j = this.estado(), k = j.cortes.length, l = this;
j.cortes = j.cortes.filter(function (m) { return m.id !== i; });
if (j.cortes.length === k) return false;
delete j.estilos[this.idCorte(i)];
try { if (a.BimCoresCatUI) a.BimCoresCatUI.vistaSaiu(this.idCorte(i)); } catch (m) {}
this._gravar();
Object.keys(this._cache).forEach(function (m) { if (l.ehPlanta(m)) l.redesenhar(m, false); });
this._avisarMudou();
return true;
},
abrir: function (i) { if (this._cfg.abrir) this._cfg.abrir(i, (this.def(i) || {}).nome || i); },
MAX_CAD_SEG: 20000,
_cadMem: {},
_cadChave: function (i) { return "orcapro:bim:cad:" + this._cfg.obraKey + ":" + i; },
cadLista: function (i) { var j = this.estado().cad || {}; return (j[i] || []).slice(); },
_cadDados: function (i) {
if (this._cadMem[i]) return this._cadMem[i];
var j = this._cadChave(i), k = null;
try { k = JSON.parse(localStorage.getItem(j) || "null"); } catch (l) { k = null; }
if (k && Array.isArray(k.s)) { this._cadMem[i] = k; this._cadNoBanco(j, k, true)["catch"](function () {}); return k; }
this._cadBuscar(i);
return null;
},
cadCarregar: function () {
var i = this, j = a.Idb, k = {}, l = [];
try { k = this.estado().cad || {}; } catch (m) { k = {}; }
Object.keys(k).forEach(function (m) { (k[m] || []).forEach(function (n) {
if (!n || !n.id || i._cadMem[n.id]) return;
var o = null; try { o = JSON.parse(localStorage.getItem(i._cadChave(n.id)) || "null"); } catch (p) { o = null; }
if (o && Array.isArray(o.s)) i._cadMem[n.id] = o; else l.push(n.id);
}); });
if (!l.length || !j || !j.disponivel || !j.disponivel()) return Promise.resolve(0);
return Promise.all(l.map(function (m) {
var n = i._cadChave(m);
return j.get(n).then(function (o) { if (o && Array.isArray(o.s) && i._cadChave(m) === n) i._cadMem[m] = o; }, function () {});
})).then(function () { return l.length; });
},
_cadBuscar: function (i) {
var j = a.Idb, k = this, l = this._cadChave(i);
if (!j || !j.disponivel || !j.disponivel()) return;
if (!this._cadPedido) this._cadPedido = {};
if (this._cadPedido[l]) return;
this._cadPedido[l] = 1;
j.get(l).then(function (m) {
if (!m || !Array.isArray(m.s)) { k._cadPedido[l] = 2; return; }
delete k._cadPedido[l];
if (k._cadChave(i) !== l) return;
k._cadMem[i] = m;
Object.keys(k._cache).forEach(function (n) { var o = k.def(n); if (o && o.tipo === "planta") k.redesenhar(n, false); });
}, function () { k._cadPedido[l] = 2; });
},
_cadNoBanco: function (i, j, k) {
var l = a.Idb; if (!l || !l.disponivel || !l.disponivel()) return Promise.reject(new Error("sem banco"));
var m = JSON.stringify(j);
return l.set(i, j).then(function () { return l.get(i); }).then(function (n) {
if (!n || JSON.stringify(n) !== m) throw new Error("o banco devolveu outro conteúdo");
if (k) { try { localStorage.removeItem(i); } catch (o) {} }
return true;
});
},
_cadGuardar: function (i, j, k, l) {
var m = this._cadChave(i);
this._cadMem[i] = j;
if (this._cadPedido) delete this._cadPedido[m];
function n() { try { localStorage.setItem(m, JSON.stringify(j)); return true; } catch (q) { return false; } }
var o = a.Idb; if (!o || !o.disponivel || !o.disponivel()) return n();
var p = null; try { p = this._cadNoBanco(m, j, true); } catch (q) { p = null; }
if (!p) return n();
p.then(function () { if (l) l(); }, function () { if (!n()) { if (k) k(); } else if (l) l(); });
this._cadPendente = true;
return true;
},
vincularCad: function (i, j, k, l) {
l = l || {};
var m = this.def(i); if (!m || m.tipo !== "planta") return { ok: false, erro: "O vínculo CAD vai numa planta baixa: abra uma planta primeiro." };
var n = (k && k.segmentos) || [], o = k && k.extents;
if (!n.length || !o) return { ok: false, erro: "O desenho não tem linhas." };
var p = n.length > this.MAX_CAD_SEG; if (p) n = n.slice(0, this.MAX_CAD_SEG);
function q(L) { return Math.round(L * 1000) / 1000; }
var r = []; n.forEach(function (L) { r.push(q(L.x1 - o.x0), q(L.y1 - o.y0), q(L.x2 - o.x0), q(L.y2 - o.y0)); });
var s = (k.textos || []).slice(0, 3000).filter(function (L) { return isFinite(L.x) && isFinite(L.y) && L.txt; })
.map(function (L) { return [q(L.x - o.x0), q(L.y - o.y0), String(L.txt).slice(0, 120)]; });
var t = o.x1 - o.x0, u = o.y1 - o.y0, v = 0, w = u;
var x = c() && c().pavimentos2d ? c().pavimentos2d() : null;
if (x && x.caixa) { v = (x.caixa.min[0] + x.caixa.max[0]) / 2 - t / 2; w = (x.caixa.min[2] + x.caixa.max[2]) / 2 + u / 2; }
if (l.pos && isFinite(+l.pos.dx) && isFinite(+l.pos.dy)) { v = +l.pos.dx; w = +l.pos.dy; }
this._cadSeq = (this._cadSeq || 0) + 1;
var y = "cad" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36) + this._cadSeq.toString(36);
var z = [], A = {}, B = [], C = [];
n.forEach(function (L) { var M = String(L.layer == null ? "0" : L.layer); if (A[M] == null) { A[M] = B.length; B.push(M); } z.push(A[M]); C.push((L.bloco ? 1 : 0) + (L.curva ? 2 : 0)); });
var D = ((k && k.inserts) || []).slice(0, 2000).filter(function (L) { return L && !L.nivel && isFinite(L.cx != null ? L.cx : L.x); }).map(function (L) {
return [q((L.cx != null ? L.cx : L.x) - o.x0), q((L.cy != null ? L.cy : L.y) - o.y0), String(L.nome || "").slice(0, 60), String(L.layer || "").slice(0, 40), q(+L.w || 0), q(+L.h || 0), q(+L.rot || 0), L.espelhado ? 1 : 0];
});
var E = { s: r, t: s, ly: z, L: B, fl: C, b: D };
var F = null, G = this;
this._cadPendente = false;
var H = this._cadGuardar(y, E, function () {
if (F) { F.temp = true; G._gravar(); }
if (!l.calado) d("O desenho é grande para guardar neste aparelho: ele fica só até fechar o OrçaPRO.", "aviso");
}, function () { if (F && F.temp) { F.temp = false; G._gravar(); } });
var I = this._cadPendente;
var J = this.estado(); if (!J.cad || typeof J.cad !== "object") J.cad = {};
var K = J.cad[m.nivel.id] || (J.cad[m.nivel.id] = []);
F = { id: y, nome: String(j || "Desenho CAD").slice(0, 80), w: q(t), h: q(u), dx: q(v), dy: q(w), rot: 0, vis: true, n: r.length / 4, nt: s.length, cortado: p, temp: !H || I };
if (l.grupo) F.grupo = String(l.grupo).slice(0, 40);
K.push(F);
this._gravar(); this._avisarMudou();
if (!H && !l.calado) d("O desenho é grande para guardar neste aparelho: ele fica só até fechar o OrçaPRO.", "aviso");
return { ok: true, id: y, segmentos: r.length / 4, textos: s.length, cortado: p, gravou: H, dx: F.dx, dy: F.dy };
},
_cadDoGrupo: function (i) {
if (!i.grupo || i.junto === false) return [i];
var j = this.estado().cad || {}, k = [];
Object.keys(j).forEach(function (l) { (j[l] || []).forEach(function (m) { if (m.grupo === i.grupo) k.push(m); }); });
return k.length ? k : [i];
},
moverCad: function (i, j, k) {
var l = this._cadAchar(i); if (!l || !isFinite(j) || !isFinite(k)) return 0;
var m = this._cadDoGrupo(l), n = this;
m.forEach(function (o) { o.dx = Math.round(((+o.dx || 0) + j) * 1000) / 1000; o.dy = Math.round(((+o.dy || 0) + k) * 1000) / 1000; });
this._gravar();
Object.keys(this._cache).forEach(function (o) { var p = n.def(o); if (p && p.tipo === "planta") n.redesenhar(o, false); });
return m.length;
},
alinharCad: function (i, j) {
var k = this._cache[i], l = this._cadAchar(j); if (!k || !k.el || !l) return false;
if (this._pick) this.cancelarTraco(true);
this._pick = { id: i, pts: [], modo: "cad", lid: j };
k.el.setAttribute("data-d2-pick", "1");
e("Alinhar desenho: clique um ponto do desenho CAD (um canto de parede). Esc cancela.");
var m = this;
if (!this._escPick) {
this._escPick = function (n) { if (n.key === "Escape" && m._pick) { m.cancelarTraco(); n.stopPropagation(); } };
document.addEventListener("keydown", this._escPick, true);
}
return true;
},
escolherLinhasCad: function (i, j) {
var k = this._cache[i]; if (!k || !k.el) return false;
if (this._pick) this.cancelarTraco(true);
this._pick = { id: i, pts: [], modo: "linhas", cb: j };
k.el.setAttribute("data-d2-pick", "1");
var l = this;
if (!this._escPick) {
this._escPick = function (m) { if (m.key === "Escape" && l._pick) { l.cancelarTraco(); m.stopPropagation(); } };
document.addEventListener("keydown", this._escPick, true);
}
return true;
},
_cadPonta: function (i, j, k, l) {
var m = null, n = l * l;
this._cadDesenho(i).forEach(function (o) {
if (o.id !== j) return;
for (var p = 0; p + 1 < o.seg.length; p += 2) { var q = o.seg[p] - k[0], r = o.seg[p + 1] - k[1], s = q * q + r * r; if (s < n) { n = s; m = [o.seg[p], o.seg[p + 1]]; } }
});
return m || k;
},
_clicarPickCad: function (i, j) {
var k = this._ptSvg(i, j), l = this._pick, m = this.def(i); if (!k || !m) return;
if (!l.pts.length) {
var n = this._cache[i], o = 0.3;
try { var p = n.svg.getScreenCTM(); if (p && p.a) o = Math.max(0.02, 12 / Math.abs(p.a)); } catch (t) {}
l.pts.push(this._cadPonta(m.nivel.id, l.lid, k, o));
e("Agora clique ONDE esse ponto deve ficar (no modelo ou na planta). Esc cancela.");
return;
}
var q = l.pts[0], r = l.lid;
this.cancelarTraco(true);
var s = this.moverCad(r, k[0] - q[0], k[1] - q[1]);
e("Desenho alinhado" + (s > 1 ? ": os " + s + " pavimentos do mesmo arquivo andaram juntos." : "."));
},
_cadAchar: function (i) {
var j = this.estado().cad || {}, k = null;
Object.keys(j).forEach(function (l) { (j[l] || []).forEach(function (m) { if (m.id === i) k = m; }); });
return k;
},
excluirCad: function (i) {
var j = this.estado().cad || {}, k = false;
Object.keys(j).forEach(function (m) { var n = (j[m] || []).length; j[m] = (j[m] || []).filter(function (o) { return o.id !== i; }); if (j[m].length !== n) k = true; });
if (!k) return false;
delete this._cadMem[i];
var l = this._cadChave(i);
try { localStorage.removeItem(l); } catch (m) {}
try { if (a.Idb && a.Idb.disponivel()) a.Idb.del(l)["catch"](function () {}); } catch (m) {}
this._gravar(); this._avisarMudou();
return true;
},
_cadDesenho: function (i) {
var j = this, k = [];
this.cadLista(i).forEach(function (l) {
if (!l.vis) return;
var m = j._cadDados(l.id); if (!m) return;
var n = (+l.rot || 0) * Math.PI / 180, o = Math.cos(n), p = Math.sin(n), q = +l.dx || 0, r = +l.dy || 0;
var s = new Array(m.s.length);
for (var t = 0; t + 3 < m.s.length; t += 4) {
var u = m.s[t], v = m.s[t + 1], w = m.s[t + 2], x = m.s[t + 3];
s[t] = q + u * o - v * p; s[t + 1] = r - (u * p + v * o);
s[t + 2] = q + w * o - x * p; s[t + 3] = r - (w * p + x * o);
}
k.push({ id: l.id, seg: s, tx: (m.t || []).map(function (y) { return [q + y[0] * o - y[1] * p, r - (y[0] * p + y[1] * o), y[2]]; }) });
});
return k;
},
cadGeometria: function (i, j, k) {
var l = this, m = { segs: [], textos: [], ins: [], ids: [], semCamadas: false };
this.cadLista(i).forEach(function (n) {
if (!n.vis && !j) return;
if (k != null && String(n.id) !== String(k)) return;
var o = l._cadDados(n.id); if (!o) return;
m.ids.push(n.id);
if (!o.ly) m.semCamadas = true;
var p = (+n.rot || 0) * Math.PI / 180, q = Math.cos(p), r = Math.sin(p), s = +n.dx || 0, t = +n.dy || 0;
function u(z, A) { return s + z * q - A * r; } function v(z, A) { return t - (z * r + A * q); }
for (var w = 0, x = 0; w + 3 < o.s.length; w += 4, x++) {
var y = { x1: u(o.s[w], o.s[w + 1]), y1: v(o.s[w], o.s[w + 1]), x2: u(o.s[w + 2], o.s[w + 3]), y2: v(o.s[w + 2], o.s[w + 3]), layer: o.ly && o.L ? o.L[o.ly[x]] : "" };
if (o.fl) { if (o.fl[x] & 1) y.bloco = true; if (o.fl[x] & 2) y.curva = true; }
m.segs.push(y);
}
(o.t || []).forEach(function (z) { m.textos.push({ x: u(z[0], z[1]), y: v(z[0], z[1]), txt: z[2] }); });
(o.b || []).forEach(function (z) { m.ins.push({ nome: z[2], layer: z[3], x: u(z[0], z[1]), y: v(z[0], z[1]), w: z[4], h: z[5], rot: -(z[6] || 0) - (+n.rot || 0), espelhado: !!z[7] }); });
});
return m;
},
props: function (i) {
if (/^d2t-/.test(String(i))) return a.BimTabelaUI ? a.BimTabelaUI.propsVista(i) : null;
var j = this, k = this.def(i); if (!k) return null;
var l = this._p6(); if (l && k.tipo === "desenho") return l.propsDesenho(i, k);
var m = this.estilo(i), n = b(), o = this._cache[i] || {};
function p(E) { return Object.keys(E).map(function (F) { return { id: F, rotulo: typeof E[F] === "string" ? E[F] : E[F].rotulo }; }); }
var q = [
{ nome: "Gráficos", params: [
{ id: "escala", rotulo: "Escala", tipo: "lista", valor: String(m.escala), opcoes: n.ESCALAS.map(function (E) { return { id: String(E), rotulo: "1:" + E }; }) },
{ id: "pena", rotulo: "Espessura das linhas", tipo: "lista", valor: m.pena, opcoes: p(n.PENAS) },
{ id: "preenchimento", rotulo: "Preenchimento do corte", tipo: "lista", valor: m.preenchimento, opcoes: p(n.PREENCHIMENTOS) },
{ id: "titulo", rotulo: "Título da vista", tipo: "sim-nao", valor: m.titulo },
{ id: "convencao", rotulo: "Convenção de reforma", tipo: "lista", valor: m.convencao || "padrao", opcoes: p(n.CONVENCOES) },
{ id: "padraodet", rotulo: "Padrão da empresa", tipo: "botao", rotuloBotao: "Aplicar Padrão de detalhamento", fn: function () { j.aplicarPadraoDet(i); } }
].concat(k.tipo === "planta" ? [{ id: "marcasCorte", rotulo: "Marcas de corte", tipo: "sim-nao", valor: m.marcasCorte },
{ id: "marcaEsquadrias", rotulo: "Mostrar marca de esquadrias", tipo: "sim-nao", valor: this._marcaEsqLigada(k) },
{ id: "blocosPlanta", rotulo: "Blocos na planta", tipo: "lista", valor: m.blocosPlanta || "", opcoes: [{ id: "", rotulo: "Desligado" }, { id: "1", rotulo: "1ª fiada" }, { id: "2", rotulo: "2ª fiada" }, { id: "12", rotulo: "As duas (2ª tracejada)" }] },
{ id: "blocosCotas", rotulo: "Medidas nas amarrações", tipo: "sim-nao", valor: !!m.blocosCotas },
{ id: "blocosGraute", rotulo: "Graute e ferragem (clique no alvéolo)", tipo: "sim-nao", valor: !!m.blocosGraute },
{ id: "telaAmarracao", rotulo: "Tela de amarração (alvenaria estrutural)", tipo: "sim-nao", valor: m.telaAmarracao !== false },
{ id: "setaEscoamento", rotulo: "Mostrar seta de escoamento (esgoto e pluvial)", tipo: "sim-nao", valor: this._setaLigada(k) },
{ id: "cotaFundo", rotulo: "Mostrar cota de fundo do esgoto (CF)", tipo: "sim-nao", valor: this._cotaFundoLigada(k) },
{ id: "caimentoTelha", rotulo: "Mostrar caimento e telha", tipo: "sim-nao", valor: typeof m.caimentoTelha === "boolean" ? m.caimentoTelha : !!(a.BimTelhado && a.BimTelhado.caimentoAuto && a.BimTelhado.caimentoAuto(k.nome + " " + (k.nivel && k.nivel.nome), null)) }]
: [{ id: "niveis", rotulo: "Níveis", tipo: "sim-nao", valor: m.niveis }].concat(this.alvTem(i) || m.alvMontagem ? [{ id: "alvMontagem", rotulo: "Alvenaria como no caderno de montagem", tipo: "sim-nao", valor: !!m.alvMontagem }] : [])) },
{ nome: "Cotas", params: [
{ id: "cotas", rotulo: "Mostrar cotas", tipo: "sim-nao", valor: m.cotas },
{ id: "cotaParcial", rotulo: "Cota em cadeia", tipo: "sim-nao", valor: m.cotaParcial },
{ id: "marcaCota", rotulo: "Marca da cota", tipo: "lista", valor: m.marcaCota, opcoes: p(n.MARCAS_COTA) },
{ id: "textoCota", rotulo: "Altura do texto", unidade: "mm", tipo: "numero", passo: 0.5, valor: m.textoCota },
{ id: "unidade", rotulo: "Unidade", tipo: "lista", valor: m.unidade, opcoes: p(n.UNIDADES) },
{ id: "casas", rotulo: "Casas decimais", tipo: "lista", valor: String(m.casas), opcoes: [{ id: "0", rotulo: "0" }, { id: "1", rotulo: "1" }, { id: "2", rotulo: "2" }, { id: "3", rotulo: "3" }] },
{ id: "corCotas", rotulo: "Cor das cotas desta vista", tipo: "lista", valor: m.corCotas || "", opcoes: n.opcoesCor(m.corCotas) },
{ id: "corCotas-outra", rotulo: "Outra cor", tipo: "botao", rotuloBotao: "Escolher outra cor…", fn: function () { n.escolherCor(m.corCotas, function (E) { j._mudar(i, "corCotas", E); try { a.BimShell.pintarProps(j.props(i)); } catch (F) {} }); } }
] }
];
var r = k.tipo === "planta" ? this._eleRefCfg(k) : null;
if (r) {
var s = [{ id: "eleComoProjeto", rotulo: "Como no projeto elétrico", tipo: "sim-nao", valor: r.escolha }];
if (r.suspenso) s.push({ id: "eleRefSusp", rotulo: "Planta do projeto", leitura: true, valor: "Suspensa enquanto uma ferramenta de modelar está armada nesta planta (volta ao desarmar)." });
if (r.escolha) s.push({ id: "eleEletrodutos", rotulo: "Eletrodutos (ligações em arco)", tipo: "sim-nao", valor: r.eletrodutos },
{ id: "eleFiacao", rotulo: "Fiação (marcas e chamadas)", tipo: "sim-nao", valor: r.fiacao },
{ id: "eleTextos", rotulo: "Textos (rótulos e ambientes)", tipo: "sim-nao", valor: r.textos });
if (r.como) { try { var t = a.EleCircuitosUI && a.EleCircuitosUI.primitivasVista ? a.EleCircuitosUI.primitivasVista(k.nivel.y, m.escala, { assincrono: true }) : null;
if (t && !t.ok && t.motivo) s.push({ id: "eleRefInfo", rotulo: "Planta do projeto", leitura: true, valor: t.motivo });
else if (t && t.ok && t.avisos && t.avisos.length) s.push({ id: "eleRefInfo", rotulo: "Planta do projeto", leitura: true, valor: t.avisos.join(" · ") }); } catch (E) {} }
q.splice(1, 0, { nome: "Planta elétrica", params: s });
}
if (k.tipo !== "planta" && o.dados) {
var u = n.niveisDaVista(o.dados, m);
if (u.length) q.push({ nome: "Níveis (mostrar nesta vista)", params: u.map(function (E) {
return { id: "nv:" + E.chave, rotulo: E.nome + " " + n.fmtCota(E.cota), tipo: "sim-nao", valor: !E.oculto };
}).concat([
{ id: "nv-todos", rotulo: "Níveis", tipo: "botao", rotuloBotao: "Mostrar todos", fn: function () { j._niveisTodos(i, true); try { a.BimShell.pintarProps(j.props(i)); } catch (E) {} } },
{ id: "nv-nenhum", rotulo: "Níveis", tipo: "botao", rotuloBotao: "Ocultar todos", fn: function () { j._niveisTodos(i, false); try { a.BimShell.pintarProps(j.props(i)); } catch (E) {} } }
]) });
}
if (k.tipo === "planta") {
q.push({ nome: "Extensões (faixa de vista)", params: [
{ id: "altura", rotulo: "Altura do corte", unidade: "m", tipo: "numero", passo: 0.05, valor: k.altura },
{ id: "abaixo", rotulo: "Ver abaixo do piso", unidade: "m", tipo: "numero", passo: 0.05, valor: k.abaixo },
{ id: "instAcima", rotulo: "Instalações acima do corte", tipo: "lista", valor: this.instAcimaModo(k), opcoes: [{ id: "nivel", rotulo: "Até o nível de cima" }, { id: "3m", rotulo: "Até 3 m acima do corte" }] }
] });
} else {
q.push({ nome: "Extensões", params: [
{ id: "prof", rotulo: "Profundidade de vista (0 = tudo)", unidade: "m", tipo: "numero", passo: 0.5, valor: k.corte.prof || 0 },
{ id: "inv", rotulo: "Olhar para o outro lado", tipo: "sim-nao", valor: !!k.corte.inv }
] });
}
if (this._acimaVale(k)) {
var v = this.acimaCfg(i), w = b().Acima, x = o.dados && o.dados.acima ? o.dados.acima.length : 0;
var y = [
{ id: "acima:on", rotulo: "Mostrar acima do corte", tipo: "sim-nao", valor: v.on },
{ id: "acima:modo", rotulo: "Faixa acima do corte", tipo: "lista", valor: v.modo, opcoes: p(w.MODOS) }
];
if (v.modo === "altura") y.push({ id: "acima:altura", rotulo: "Topo da faixa (do piso)", unidade: "m", tipo: "numero", passo: 0.1, valor: v.altura });
y.push({ id: "acima:quais", rotulo: "Projeções", tipo: "lista", valor: v.quais || "so", opcoes: p(w.QUAIS) });
y.push({ id: "acima:rotulo", rotulo: "Rótulo das peças acima", tipo: "lista", valor: v.rotulo, opcoes: p(w.ROTULOS) });
if (v.on) y.push({ id: "acima:info", rotulo: "Peças acima", leitura: true, valor: x + (x === 1 ? " peça tracejada" : " peças tracejadas") + (o.dados && o.dados.acimaTopo != null ? " (até " + b().fmtCota(o.dados.acimaTopo) + ")" : "") });
q.push({ nome: "Acima do plano de corte", params: y });
}
try { var z = a.BimCoresCatUI ? a.BimCoresCatUI.secaoVista(i) : null; if (z) q.push(z); } catch (E) {}
if (k.tipo === "planta" && a.BimAmbienteUI && a.BimAmbienteUI.secaoVista) {
try { var A = a.BimAmbienteUI.secaoVista(m); if (A) q.push(A); } catch (E) {}
}
if (k.tipo === "planta") {
var B = [];
this.cadLista(k.nivel.id).forEach(function (E) {
var F = "cad-" + E.id + "-";
B.push({ id: F + "nome", rotulo: "Desenho", leitura: true, valor: E.nome + " · " + E.n + " linhas" + (E.cortado ? " (limitado)" : "") + (E.temp ? " · não gravado" : "") });
B.push({ id: F + "vis", rotulo: "Mostrar", tipo: "sim-nao", valor: !!E.vis });
B.push({ id: F + "dx", rotulo: "Deslocamento X", unidade: "m", tipo: "numero", passo: 0.05, valor: E.dx });
B.push({ id: F + "dy", rotulo: "Deslocamento Y", unidade: "m", tipo: "numero", passo: 0.05, valor: E.dy });
B.push({ id: F + "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 1, valor: E.rot || 0 });
B.push({ id: F + "alinhar", rotulo: "Posição", tipo: "botao", rotuloBotao: "Alinhar por ponto…", fn: function () { j.alinharCad(i, E.id); } });
if (E.grupo) B.push({ id: F + "junto", rotulo: "Mover junto os outros pavimentos", tipo: "sim-nao", valor: E.junto !== false });
B.push({ id: F + "excluir", rotulo: "Vínculo", tipo: "botao", rotuloBotao: "Remover vínculo", fn: function () { j.excluirCad(E.id); j.redesenhar(i, false); e("Vínculo CAD removido."); } });
});
if (B.length && a.CadAmbientesUI) B.push({ id: "cad-ambientes", rotulo: "Projeto", tipo: "botao", rotuloBotao: "Paredes, ambientes e louças do desenho…", fn: function () { a.CadAmbientesUI.abrir(k.nivel.id); } });
if (this._cfg.vincular) B.push({ id: "cad-novo", rotulo: "DWG / DXF", tipo: "botao", rotuloBotao: "Vincular desenho CAD…", fn: function () { j._cfg.vincular(i); } });
if (B.length) q.push({ nome: "Vínculos CAD", params: B });
}
var C = [
{ id: "nome", rotulo: "Nome da vista", leitura: true, valor: k.nome },
{ id: "ajustar", rotulo: "Enquadrar", tipo: "botao", rotuloBotao: "Ajustar à tela", fn: function () { j.ajustar(i); } },
{ id: "atualizar", rotulo: "Modelo mudou?", tipo: "botao", rotuloBotao: "Atualizar desenho", fn: function () { j.redesenhar(i, true); e("Desenho refeito a partir do modelo."); } }
];
if (k.tipo === "planta") C.push({ id: "novo-corte", rotulo: "Corte", tipo: "botao", rotuloBotao: "Traçar corte nesta planta", fn: function () { j.tracarCorte(i); } });
else C.push({ id: "excluir", rotulo: "Corte", tipo: "botao", rotuloBotao: "Excluir este corte", fn: function () { j._pedirExclusao(k.corte); } });
if (o.info) C.push({ id: "info", rotulo: "Desenho", leitura: true, valor: (o.dados ? o.dados.cortes.length : 0) + " contornos · " + (o.dados ? o.dados.linhas.length : 0) + " linhas · " + o.info.ms + " ms" });
q.push({ nome: "Identidade", params: C });
var D = {
daVista: true, semEditarTipo: true, titulo: k.nome, icone: k.tipo === "planta" ? "planta" : "corte", secoes: q,
onMudar: function (E, F) { j._mudar(i, E, F); return j.props(i); }
};
return l ? l.estenderProps(i, k, D) : D;
},
_mudar: function (i, j, k) {
var l = this.def(i); if (!l) return;
if (/^cc:/.test(String(j)) && a.BimCoresCatUI && a.BimCoresCatUI.mudarVista(i, j, k)) return;
var m = this._p6(); if (m && m.mudar(i, j, k)) return;
var n = this.estado();
var o = /^cad-(\w+)-(vis|dx|dy|rot|junto)$/.exec(j);
if (o) {
var p = this._cadAchar(o[1]); if (!p) return;
if (o[2] === "dx" || o[2] === "dy") {
var q = g(k, +p[o[2]] || 0), r = q - (+p[o[2]] || 0);
var s = this.moverCad(p.id, o[2] === "dx" ? r : 0, o[2] === "dy" ? r : 0);
if (s > 1) e("Os " + s + " pavimentos do mesmo arquivo andaram juntos (para mover só este, desligue \"Mover junto os outros pavimentos\").");
return;
}
if (o[2] === "junto") { p.junto = !!k; this._gravar(); return; }
p[o[2]] = o[2] === "vis" ? !!k : g(k, p[o[2]] || 0);
this._gravar(); this.redesenhar(i, false); return;
}
var t = /^acima:(on|modo|altura|rotulo|quais)$/.exec(j);
if (t) {
var u = b().Acima, v = u.cfg(n.acima[i]);
if (t[1] === "on") v.on = !!k && k !== "false";
else if (t[1] === "modo") v.modo = u.MODOS[k] ? k : v.modo;
else if (t[1] === "altura") v.altura = g(k, v.altura);
else if (t[1] === "quais") v.quais = k;
else v.rotulo = u.ROTULOS[k] ? k : v.rotulo;
n.acima[i] = u.cfg(v);
this._gravar(); if (t[1] !== "rotulo") this.atualizar(i); else this.redesenhar(i, false);
e(v.on ? (t[1] === "rotulo" ? "Rótulo das peças acima do corte: " + u.ROTULOS[n.acima[i].rotulo] + "." : "Peças acima do corte em projeção tracejada, " + (n.acima[i].modo === "altura" ? "até " + b().fmtNum(n.acima[i].altura, 2) + " m do piso." : "até o nível de cima.")) : "Peças acima do corte escondidas nesta vista.");
return;
}
if (j === "instAcima" && l.nivel) {
var w = n.plantas[l.nivel.id] || (n.plantas[l.nivel.id] = {});
w.instAcima = k === "3m" ? "3m" : "nivel";
this._gravar(); this.redesenhar(i, true);
e(w.instAcima === "3m" ? "Instalações acima do corte: até 3 m — o que está no pavimento de cima aparece tracejado nesta planta." : "Instalações acima do corte: até o nível de cima — o que é do pavimento de cima fica na planta dele.");
return;
}
if (j === "altura" || j === "abaixo") {
var x = n.plantas[l.nivel.id] || (n.plantas[l.nivel.id] = {});
x[j] = Math.max(j === "altura" ? 0.1 : 0, g(k, j === "altura" ? 1.2 : 0.05));
this._gravar(); this.redesenhar(i, true); return;
}
if (j === "prof" || j === "inv") {
l.corte[j] = j === "inv" ? !!k : Math.max(0, g(k, 0));
this._gravar(); this.redesenhar(i, true);
var y = this; Object.keys(this._cache).forEach(function (C) { if (y.ehPlanta(C)) y.redesenhar(C, false); });
return;
}
var z = /^nv:(.+)$/.exec(String(j));
if (z) { this._nivelVisivel(i, z[1], k === true || k === "true" || k === 1 || k === "1"); return; }
var A = this._estiloGravar(i);
A[j] = (j === "escala" || j === "casas" || j === "textoCota") ? g(k, A[j]) : k;
if (j === "preenchimento") A.corteForcado = true;
if (j === "marcaEsquadrias") A.marcaEsquadrias = k === true || k === "true" || k === 1 || k === "1";
if (j === "caimentoTelha") A.caimentoTelha = k === true || k === "true" || k === 1 || k === "1";
n.estilos[i] = b().normEstilo(A);
if (j === "setaEscoamento" || j === "cotaFundo") A[j] = k === true || k === "true" || k === 1 || k === "1";
var B = /^ele(ComoProjeto|Eletrodutos|Fiacao|Textos)$/.test(String(j));
if (B) A[j] = k === true || k === "true" || k === 1 || k === "1";
n.estilos[i] = b().normEstilo(A);
this._gravar(); this.redesenhar(i, B || j === "caimentoTelha" || j === "marcaEsquadrias" || j === "setaEscoamento" || j === "cotaFundo" || j === "convencao");
if (j === "eleComoProjeto") { try { a.BimShell.pintarProps(this.props(i)); } catch (C) {} }
if (j === "convencao") { try { if (a.BimFolhaUI && a.BimFolhaUI._esquecerDesenhos) a.BimFolhaUI._esquecerDesenhos(i); } catch (C) {} }
},
_nivelVisivel: function (i, j, k) {
var l = this.estado(), m = this._estiloGravar(i), n = (m.niveisOcultos || []).filter(function (o) { return o !== j; });
if (!k) n.push(j);
m.niveisOcultos = n; l.estilos[i] = b().normEstilo(m);
this._gravar(); this.redesenhar(i, false);
},
_niveisTodos: function (i, j) {
var k = this._cache[i], l = this.estado(), m = this._estiloGravar(i);
m.niveisOcultos = j || !k || !k.dados ? [] : b().niveisDaVista(k.dados, { niveisOcultos: [] }).map(function (n) { return n.chave; });
l.estilos[i] = b().normEstilo(m); this._gravar(); this.redesenhar(i, false);
e(j ? "Todos os níveis aparecem nesta vista." : "Níveis ocultos nesta vista (Propriedades › Níveis para voltar).");
},
_menuNivel: function (i, j, k) {
var l = this, m = String(j).split("|")[0] || "nível"; this._fecharMenuNivel();
var n = document.createElement("div"); n.setAttribute("data-d2-menu-nivel", "1");
n.style.cssText = "position:fixed;z-index:9999;left:" + Math.round(k.clientX + 4) + "px;top:" + Math.round(k.clientY + 4) + "px;background:#fff;color:#111;border:1px solid #888;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.25);padding:4px;font:13px Arial,sans-serif";
var o = document.createElement("button"), p = document.createElement("button");
[o, p].forEach(function (q) { q.type = "button"; q.style.cssText = "display:block;width:100%;text-align:left;padding:6px 10px;border:0;background:none;cursor:pointer;font:inherit;color:inherit"; });
o.textContent = "Ocultar “" + m + "” nesta vista"; p.textContent = "Mostrar todos os níveis";
o.addEventListener("click", function () { l._fecharMenuNivel(); l._nivelVisivel(i, j, false); e("Nível “" + m + "” oculto nesta vista (Propriedades › Níveis para voltar)."); });
p.addEventListener("click", function () { l._fecharMenuNivel(); l._niveisTodos(i, true); });
n.appendChild(o); n.appendChild(p); document.body.appendChild(n); this._menuNv = n;
setTimeout(function () { var q = function (r) { if (l._menuNv && !l._menuNv.contains(r.target)) { l._fecharMenuNivel(); document.removeEventListener("pointerdown", q, true); } }; document.addEventListener("pointerdown", q, true); }, 0);
},
_fecharMenuNivel: function () { if (this._menuNv && this._menuNv.parentNode) this._menuNv.parentNode.removeChild(this._menuNv); this._menuNv = null; },
aplicarPadraoDet: function (i) {
var j = a.PadraoDet; if (!j || !this.def(i)) return false;
var k = (a.Auth && a.Auth.empresaId) ? a.Auth.empresaId() : null;
var l = j.estilo2D(j.ler(k)), m = this.estado();
var n = this._estiloGravar(i);
["escala", "marcaCota", "textoCota", "unidade", "casas"].forEach(function (o) { n[o] = l[o]; });
m.estilos[i] = b().normEstilo(n);
this._gravar(); this.redesenhar(i, false);
e("Padrão de detalhamento aplicado: cota em " + l.unidade + ", texto " + l.textoCota + " mm, 1:" + l.escala + ".");
return true;
},
_pedirExclusao: function (i) {
var j = this;
if (a.UI && UI.modal) {
UI.modal("Excluir o Corte " + i.letra + "?", "<p>A vista do corte e a marca dele na planta saem. O modelo não muda.</p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Excluir corte", classe: "danger", onClick: function () { UI.fecharModal(); if (j._cfg.fechar) j._cfg.fechar(j.idCorte(i.id)); j.excluirCorte(i.id); d("Corte " + i.letra + " excluído.", "ok"); } }
]);
}
},
_p6: function () { var i = a.BimModeloVista; return i && i.ativo && i.ativo() ? i : null; },
_p6Def: function (i, j) {
var k = this._p6(); if (!k || !/^d2v-/.test(String(i)) || (j || 0) > 4) return null;
var l = k.estado().vistas[i]; if (!l) return null;
if (l.tipo === "planta" || l.tipo === "forro" || l.tipo === "estrutural") {
var m = null; this.niveis().forEach(function (q) { if (String(q.id) === String(l.nivelId)) m = q; });
if (!m) return null;
var n = k.efetivo(l, k.estado()).faixa || k.FAIXA_PADRAO[l.tipo];
return { id: i, tipo: "planta", p6: l.tipo, nome: l.nome, nivel: m, altura: n.corte, abaixo: Math.max(0, -Math.min(n.inf, n.prof)), topo: n.sup };
}
if ((l.tipo === "corte" || l.tipo === "elevacao") && l.linha) {
return { id: i, tipo: "corte", p6: l.tipo, nome: l.nome, corte: { id: i, letra: l.marca || "", ax: l.linha.ax, az: l.linha.az, bx: l.linha.bx, bz: l.linha.bz, inv: !!l.linha.inv, prof: l.linha.prof || 0 } };
}
if (l.tipo === "chamada" && l.paiId && l.paiId !== i && l.ret) {
var o = /^d2v-/.test(l.paiId) ? this._p6Def(l.paiId, (j || 0) + 1) : this._defBase(l.paiId);
if (!o || o.tipo === "desenho") return null;
var p = {}; Object.keys(o).forEach(function (q) { p[q] = o[q]; });
p.id = i; p.p6base = o.p6 || null; p.p6 = "chamada"; p.nome = l.nome; p.pai = l.paiId; p.ret = l.ret; if (l.forma) { p.forma = l.forma; p.circ = l.circ; }
return p;
}
if (l.tipo === "desenho") return { id: i, tipo: "desenho", p6: "desenho", nome: l.nome };
return null;
},
_p6Extrair: function (i, j) {
var k = this._p6(); if (!k) return null;
if (i.tipo === "desenho") {
var l = k.estado().vistas[i.id] || {}, m = [], n = [], o = {};
Object.keys(l.linhas2d || {}).forEach(function (F) {
var G = l.linhas2d[F], H = "OST_Lines|p" + G.pena;
m.push([G.x1, G.y1, G.x2, G.y2]); n.push(H);
if (!o[H]) { o[H] = k.estiloCategoria("OST_Lines", k.vistaPadrao("desenho"), k.dados().estilos, null); o[H].proj = k.penaDaLinha ? k.penaDaLinha(G.pena) : G.pena; }
});
return { ok: true, tipo: "desenho", cortes: [], linhas: m, linhasK: n, p6Estilos: o, info: { ms: 0 } };
}
var p, q = k.defExtracao(i.id);
if (i.tipo === "planta") {
var r = i.p6 === "chamada" ? null : k.estado().vistas[i.id], s = r ? k.efetivo(r, k.estado()) : null, t = s && s.faixa;
var u = t ? t.corte : i.altura, v = t ? Math.min(t.inf, t.prof) : -i.abaixo, w = t ? t.sup : (i.topo != null ? i.topo : 2.3);
p = (i.p6 === "forro" || i.p6base === "forro") ? { tipo: "forro", yCorte: i.nivel.y + u, yTopo: i.nivel.y + Math.max(w, u + 0.1) }
: { tipo: "planta", yPiso: i.nivel.y, yCorte: i.nivel.y + u, yFundo: i.nivel.y + v, acimaTopo: this.acimaTopo(i, i.nivel.y + u), acimaTopoCob: this.acimaTopoCob(i, i.nivel.y + u) };
} else {
var x = i.corte;
p = { tipo: "corte", ax: x.ax, az: x.az, bx: x.bx, bz: x.bz, inv: !!x.inv, prof: x.prof > 0 ? x.prof : null };
}
Object.keys(q).forEach(function (F) { p[F] = q[F]; });
if (p.tipo === "planta" && q.semJuntaPiso && Math.abs(p.yFundo - p.yPiso + 0.05) < 1e-9 && this.niveis().some(function (F) { return F && g(F.y, 0) < i.nivel.y - 1.8; })) { p.telhadoAbaixo = 0.3; p.yFundo -= 0.3; }
try { var y = k.estado().vistas[i.id], z = y ? k.efetivo(y, k.estado()) : null; if (z && z.disciplina) p.disciplina = z.disciplina; var A = k.realceNaTela ? k.realceNaTela(i.id) : null; if (A && A !== "coordenacao") p.disciplina = A; } catch (F) {}
var B = k.estado().vistas[i.id]; if (B && B.detalhe) { p.instDetalhe = true; p.instFrente = B.detFrente || 0; }
if (B && B.iso) { var C = this._fotoDetalheIso(B); return k.posExtracao(i.id, C, B.iso.param ? C.area : null); }
if (B && B.tipo === "elevacao") { p.elevacao = true; if (B.interior) p.elevInterior = true; }
if (this._assinc) p.instAssinc = true;
var D = j.vista2d(p), E = k.posExtracao(i.id, D, i.p6 === "chamada" ? i.ret : null);
if (E && E !== D && this._desenhandoDe(D)) E._bruto = D;
return E;
},
_p6Anotar: function (i, j, k) {
var l = this._p6(); if (!l) return k;
k.linhasK = j.linhasK;
var m = this._p6Marcas(i), n = l.estado().vistas[i.id];
if (n && n.iso) k.detalhe = {};
if (n && j.p6Recorte && l.efetivo(n, l.estado()).recorte.visivel) { var o = j.p6Recorte; m.push({ tipo: "recorte", x0: o.x0, y0: o.y0, x1: o.x1, y1: o.y1 }); }
if (i.p6 === "chamada") {
k.marcas = []; k.eixos = [];
var p = i.ret;
if (k.ambientes && k.ambientes.itens) k.ambientes.itens = k.ambientes.itens.filter(function (s) { return s.x >= p.x0 && s.x <= p.x1 && s.y >= p.y0 && s.y <= p.y1; });
}
var q = a.DetalheCorte;
if (q && n && n.detalhe && !n.iso && n.linha && j.p6Recorte) {
try {
var r = c() && c().editarEstado ? c().editarEstado().estado : null;
k.detalhe = q.elementos({ cortes: j.cortes, recorte: j.p6Recorte, escala: l.efetivo(n, l.estado()).escala, estado: r, linha: n.linha, piso: n.detPiso || 0, acabado: !!n.detAcabado, estilos: j.p6Estilos,
corDe: (function () {
var s = {}, t = a.BimInst;
try { var u = t.rede(r, c().familiaAvaliar); (u.trechos || []).forEach(function (v) { var w = t.SISTEMAS[v.sistema]; if (w) s["edit:" + v.id] = w.cor; }); } catch (v) {}
return function (v) { return s[v] || null; };
})() });
} catch (s) { try { if (a.console) a.console.warn("[detalhe] " + (s && s.message)); } catch (t) {} }
}
if (m.length) k.marcasP6 = m;
return k;
},
_p6FolhaDe: function (i) {
try {
var j = a.BimFolhaUI, k = a.Prancha; if (!j || !k || !k.vistaEmFolha || !j.registros) return null;
var l = k.vistaEmFolha(j.registros().map(function (m) { return k.normalizar(m); }), i); if (!l) return null;
return { folha: String(k.numeroFolha(l.prancha, l.folha) || ""), detalhe: l.bloco && l.bloco.numeroDetalhe != null ? String(l.bloco.numeroDetalhe) : "" };
} catch (m) { return null; }
},
atualizarBolhasFolha: function () {
var i = this._p6(); if (!i) return false;
var j = this, k = [], l = {};
var m = i.estado().vistas || {};
Object.keys(m).forEach(function (o) { var p = m[o]; if (p && p.tipo === "chamada" && p.paiId) { var q = j._p6FolhaDe(o); k.push(o + "=" + (q ? q.folha + "/" + q.detalhe : "")); l[p.paiId] = 1; } });
var n = k.join("|"); if (n === this._sigFolhas) return false;
this._sigFolhas = n;
Object.keys(l).forEach(function (o) { if (j._cache[o]) j.redesenhar(o, false); });
return true;
},
_p6Marcas: function (i) {
var j = this._p6(), k = [], l = this; if (!j) return k;
var m = j.estado();
function n(o) { var p = o.bx - o.ax, q = o.bz - o.az, r = Math.sqrt(p * p + q * q) || 1, s = q / r, t = -p / r; return o.inv ? [-s, -t] : [s, t]; }
Object.keys(m.vistas).forEach(function (o) {
var p = m.vistas[o];
if (i.tipo === "planta" && i.p6 !== "chamada" && p.linha) {
if (p.tipo === "elevacao" && (!p.interior || String(p.nivelId) === String(i.nivel && i.nivel.id))) {
var q = p.linha, r = p.ponto ? p.ponto.x : (q.ax + q.bx) / 2, s = p.ponto ? p.ponto.z : (q.az + q.bz) / 2;
k.push({ tipo: "elevacao", id: o, x: r, y: s, dir: n(q), rotulo: p.numero || "" });
}
if (p.tipo === "corte" && !p.iso && (!p.detalhe || String(p.nivelId) === String(i.nivel && i.nivel.id))) k.push({ tipo: "corte", id: o, letra: p.marca || "?", a: [p.linha.ax, p.linha.az], b: [p.linha.bx, p.linha.bz], olhar: n(p.linha) });
}
if (p.tipo === "chamada" && p.paiId === i.id && p.ret) {
var t = l._p6FolhaDe(o);
k.push({ tipo: "chamada", id: o, x0: p.ret.x0, y0: p.ret.y0, x1: p.ret.x1, y1: p.ret.y1, rotulo: (t && t.detalhe) || p.numero || "", folha: t ? t.folha : "", forma: p.forma || "", circ: p.forma ? p.circ : null });
}
});
return k;
},
_p6Depois: function (i, j, k) {
var l = this;
Object.keys(this._cache).forEach(function (m) { var n = l.def(m); if (n && n.tipo !== "desenho") l.redesenhar(m, false); });
this._avisarMudou();
if (j !== false) this.abrir(i.id);
if (k) { d(k, "ok"); e(k); }
return i;
},
linhaElevacao: function (i, j) {
var k = j.min, l = j.max, m = k[0], n = l[0], o = k[2], p = l[2], q = 1.0;
var r = Math.max(2, 0.12 * Math.max(n - m, p - o)), s = n - m, t = p - o;
if (i === "sul") return { ax: m - q, az: p + r, bx: n + q, bz: p + r, inv: false, prof: t + r + 2 };
if (i === "norte") return { ax: n + q, az: o - r, bx: m - q, bz: o - r, inv: false, prof: t + r + 2 };
if (i === "leste") return { ax: n + r, az: p + q, bx: n + r, bz: o - q, inv: false, prof: s + r + 2 };
return { ax: m - r, az: o - q, bx: m - r, bz: p + q, inv: false, prof: s + r + 2 };
},
criarElevacao: function (i, j) {
var k = this._p6(); if (!k) return null;
var l = (j && j.caixa) ? { caixa: j.caixa } : (c() && c().pavimentos2d ? c().pavimentos2d() : null);
if (!l || !l.caixa) { d("Abra um modelo primeiro: a elevação é desenhada dele.", "aviso"); return null; }
if (["norte", "sul", "leste", "oeste"].indexOf(i) < 0) i = "sul";
var m = { norte: "Elevação Norte", sul: "Elevação Sul", leste: "Elevação Leste", oeste: "Elevação Oeste" };
var n = k.criar("elevacao", { nome: m[i], linha: this.linhaElevacao(i, l.caixaEdif || l.caixa), numero: { norte: "N", sul: "S", leste: "L", oeste: "O" }[i], pvDir: i, pvAuto: !!(j && j.pvAuto) });
return this._p6Depois(n, j && j.abrir, (j && j.silencioso) ? "" : "“" + n.nome + "” criada: a marca está nas plantas e a vista em Navegador › Elevações.");
},
criarElevacaoInterior: function (i, j) {
var k = this._p6(), l = this.def(i), m = this._cache[i];
if (!k || !l || l.tipo !== "planta" || !m || !m.dados) { d("A elevação interior é marcada numa planta aberta.", "aviso"); return null; }
var n = [[0, -1], [0, 1], [1, 0], [-1, 0]], o = null, p = Infinity;
n.forEach(function (A) { var B = k.raioAteCorte(m.dados.cortes, j, A); if (B < p) { p = B; o = A; } });
if (!o || !isFinite(p)) { d("Clique DENTRO de um cômodo fechado por paredes.", "aviso"); return null; }
var q = [-o[1], o[0]], r = k.raioAteCorte(m.dados.cortes, j, q), s = k.raioAteCorte(m.dados.cortes, j, [-q[0], -q[1]]);
if (!isFinite(s) || !isFinite(r)) { d("Não achei as paredes dos lados: clique dentro de um cômodo fechado.", "aviso"); return null; }
var t = [j[0] - q[0] * s, j[1] - q[1] * s], u = [j[0] + q[0] * r, j[1] + q[1] * r], v = l.nivel;
var w = this.niveis().filter(function (A) { return A.y > v.y + 0.5; }).map(function (A) { return A.y; }).sort(function (A, B) { return A - B; })[0];
var x = (w != null ? w : v.y + 3.0) + 0.15;
var y = Object.keys(k.estado().vistas).filter(function (A) { return k.estado().vistas[A].interior; }).length + 1;
var z = k.criar("elevacao", { nome: "Elevação interior " + y, interior: true, nivelId: v.id, ponto: { x: j[0], z: j[1] }, numero: String(y),
linha: { ax: t[0], az: t[1], bx: u[0], bz: u[1], inv: false, prof: p + 0.06 },
recorte: { ativo: true, visivel: false, x0: 0, y0: -x, x1: s + r, y1: -(v.y - 0.15) } });
return this._p6Depois(z, true, "“" + z.nome + "” criada, olhando para a parede a " + b().fmtNum(p, 2) + " m do clique.");
},
criarPlantaP6: function (i, j) {
var k = this._p6(); if (!k || !j) return null;
var l = i === "forro" ? "Planta de forro — " : i === "estrutural" ? "Planta estrutural — " : "Planta baixa — ";
var m = k.criar(i, { nome: l + j.nome, nivelId: j.id });
return this._p6Depois(m, true, "“" + m.nome + "” criada com o modelo de vista RA do tipo.");
},
criarPlantaCobertura: function (i, j) {
var k = this._p6Depois && this._p6(); if (!k || !i) return null;
var l = Number(i.elevacao) || 0, m = isFinite(Number(j)) ? Number(j) - l : 12;
var n = k.criar("planta", { nome: "Planta de cobertura — " + i.nome, nivelId: i.id, modeloId: "ra-planta-cobertura", faixa: { sup: Math.round((m + 1) * 100) / 100, corte: Math.round((m + 0.5) * 100) / 100, inf: 0, prof: 0 } });
return this._p6Depois(n, true, "“" + n.nome + "” criada: a planta olha o telhado de cima.");
},
criarDesenhoP6: function () {
var i = this._p6(); if (!i) return null;
var j = i.criar("desenho", { nome: "Vista de desenho" });
this._p6Depois(j, true, "“" + j.nome + "” criada. Em Propriedades: Desenhar linhas.");
try { i.armarPick(j.id, "linha"); } catch (k) {}
return j;
},
criarDetalheArea: function (i, j, k) {
var l = this._p6(), m = this.def(i), n = a.DetalheCorte, o = c();
k = k || {};
if (!l || !n || !m || m.tipo !== "planta") { d("O detalhe é marcado numa planta aberta.", "aviso"); return null; }
if (k.tipo === "iso" && a.DetalheIsoUI && a.DetalheIso) return a.DetalheIsoUI.criar(i, j, k);
var p = null; try { p = o.editarEstado().estado; } catch (D) { p = null; }
if (!p) { d("Abra um modelo primeiro.", "aviso"); return null; }
var q = a.BimInst, r = a.HidFichaPeca, s = a.BimAcabamento, t = null;
try { t = q ? q.rede(p, o.familiaAvaliar) : null; } catch (D) { t = null; }
var u = m.nivel.y, v = null;
this.niveis().forEach(function (D) { if (D.y > u + 0.5 && (v === null || D.y < v)) v = D.y; });
var w = k.tipo === "iso";
var x = n[w ? "planejarIso" : "planejar"]({ estado: p, R: t, ret: j, piso: u, teto: v === null ? u + 3 : v, olhar: k.olhar, escala: k.escala,
loucas: this._loucasDe(p),
fichaDe: function (D) { try { return r ? r.montar(p, o.familiaAvaliar, t, D, null) : null; } catch (E) { return null; } },
acabamento: function (D) { try { return s && s.ambienteNoPonto ? s.ambienteNoPonto(p, D) : null; } catch (E) { return null; } } });
if (!x.ok) { d(x.motivo, "aviso"); return null; }
var y = l.proximoDetalhe(), z = l.estado().vistas, A = w ? " - Isométrico" : "", B = {};
Object.keys(z).forEach(function (D) { B[String(z[D].nome || "").toLowerCase()] = 1; });
Object.keys(z).some(function (D) {
var E = z[D]; if (!E.detalhe || !!E.iso === w || !n.mesmoRet(E.detRet, j) || B[("Detalhe " + E.numero + A).toLowerCase()]) return false;
y = E.numero; return true;
});
var C = l.criarDetalhe({ nome: "Detalhe " + y + A, numero: String(y), marca: "D" + y, detalhe: true, detFrente: x.frente, detPiso: x.piso,
detRet: { x0: j.x0, z0: j.z0, x1: j.x1, z1: j.z1 }, iso: w ? x.iso : null,
detAcabado: x.chamadas.some(function (D) { return D.uid === "piso"; }),
nivelId: m.nivel.id, disciplina: "hidraulica", discExp: true, nivelDetalhe: "alto", escala: x.escala, semModelo: true,
linha: x.linha, recorte: { ativo: true, visivel: false, x0: x.recorte.x0, y0: x.recorte.y0, x1: x.recorte.x1, y1: x.recorte.y1 } },
function (D) { return h.opsDoDetalhe(D.id, x); });
return this._p6Depois(C, true, "“" + C.nome + "” criada (1:" + C.escala + "): está no Navegador › Vistas de detalhe; arraste para a folha.");
},
_fotoDetalheIso: function (i, j) {
var k = c(), l = i.iso, m = i.recorte, n = null;
var o = { ok: true, tipo: "corte", cortes: [], linhas: [], linhasIfc: [], info: {} };
try { n = k.editarEstado().estado; } catch (y) { n = null; }
if (!n || !k.fotoIso || !m) return o;
var p = null;
if (l.param && a.DetalheIsoUI) {
p = a.DetalheIsoUI.plano(i);
if (!p || !p.ok) { o.info.erroFoto = (p && p.motivo) || "sem plano"; o.area = { x0: m.x0, y0: m.y0, x1: m.x1, y1: m.y1 }; return o; }
l = p.iso; m = p.recorte;
}
if (!l.V) return o;
var q = a.BimInst, r = {}, s = this._loucasDe(n, !!p).map(function (y) { return String(y.id); });
Object.keys((q && q.SISTEMAS) || {}).forEach(function (y) { r[y] = a.DetalheCorte.corCheia(q.SISTEMAS[y].cor); });
var t = [(l.min[0] + l.max[0]) / 2, (l.min[1] + l.max[1]) / 2, (l.min[2] + l.max[2]) / 2];
var u = function (y) { return y[0] * t[0] + y[1] * t[1] + y[2] * t[2]; };
var v = (m.x1 - m.x0) / (i.escala || 10) * 1000;
var w = { paredes: l.paredes, loucas: s, cores: r };
if (p) { w.livre = true; w.sis = l.sis; w.tMin = l.tMin; w.tMax = l.tMax; w.pMin = l.pMin; w.pMax = l.pMax; w.contornos = p.parCortes; }
var x = k.fotoIso({ detalhe: w, R: l.R, U: l.U, V: l.V, T: t, uT: u(l.R), vT: -u(l.U),
u0: m.x0, u1: m.x1, v0: m.y0, v1: m.y1, min: l.min, max: l.max, largura: Math.round(v * 14), vetor: !!j });
o.area = { x0: m.x0, y0: m.y0, x1: m.x1, y1: m.y1 };
if (x && x.ok && x.url) o.instImagens = [{ x: m.x0, y: m.y0, w: m.x1 - m.x0, h: m.y1 - m.y0, ang: 0, href: x.url }];
else o.info.erroFoto = (x && x.erro) || "sem foto";
if (j && x && x.vetor) { o.linhas = x.vetor.map(function (y) { return y.seg; }); o.linhasIfc = x.vetor.map(function (y) { return y.ifc; }); o.linhasCor = x.vetor.map(function (y) { return y.cor; }); }
if (j && p && o.linhas.length) p.parCortes.forEach(function (y) {
var z = function (E, F, G) { var H = { x: E, y: F, z: G }; return [p.cam.x(H), p.cam.y(H)]; }, A = [y.x0, y.x1], B = [y.y0, y.y1], C = [y.z0, y.z1], D = function (E, F) { o.linhas.push([E[0], E[1], F[0], F[1]]); o.linhasIfc.push("IFCWALL"); o.linhasCor.push(null); };
B.forEach(function (E) { C.forEach(function (F) { D(z(A[0], E, F), z(A[1], E, F)); }); });
B.forEach(function (E) { A.forEach(function (F) { D(z(F, E, C[0]), z(F, E, C[1])); }); });
A.forEach(function (E) { C.forEach(function (F) { D(z(E, B[0], F), z(E, B[1], F)); }); });
});
return o;
},
detalheEmLinhas: function (i) {
var j = this._p6(), k = j ? j.estado().vistas[i] : null; if (!k || !k.iso) return null;
var l = this._fotoDetalheIso(k, true); return l.linhas.length ? l : null;
},
_loucasDe: function (i, j) {
var k = [], l = c(), m = a.BimInstNivel, n = a.FamiliaUI;
if (!l || !l.familiaAvaliar || !m || !n || !n.biblioteca) return k;
var o = {}; try { n.biblioteca().forEach(function (p) { o[p.id] = p.categoria; }); } catch (p) { return k; }
(i.familias || []).forEach(function (p) {
var q = m.classeDaCategoria(o[p.famId]) === "aparelho";
if (!q && !(j && o[p.famId] === "mobiliario")) return;
var r = null; try { r = l.familiaAvaliar(p.famId, p.tipoId, p.inst); } catch (x) { r = null; }
var s = r && r.caixa; if (!s || !isFinite(s.x0)) return;
if (!q && !(r.conectores && r.conectores.length)) return;
var t = Math.cos(p.rotY || 0), u = Math.sin(p.rotY || 0), v = [], w = [];
[[s.x0, s.z0], [s.x0, s.z1], [s.x1, s.z0], [s.x1, s.z1]].forEach(function (x) { v.push(p.x + x[0] * t + x[1] * u); w.push(p.z - x[0] * u + x[1] * t); });
k.push({ id: p.id, x0: Math.min.apply(null, v), x1: Math.max.apply(null, v), y0: p.y + s.y0, y1: p.y + s.y1, z0: Math.min.apply(null, w), z1: Math.max.apply(null, w), vazado: !q });
});
return k;
},
opsDoDetalhe: function (i, j) {
var k = a.BimAnotP7, l = []; if (!k) return l;
var m = "an-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e5).toString(36), n = j.escala / 1000, o = 0;
(j.chamadas || []).forEach(function (s) {
var t = k.opTexto({ id: m + "-" + (++o), vista: i, x: s.x, y: s.y, texto: s.texto, tipoTexto: "tdet", comLider: true, lx: s.ponto[0], ly: s.ponto[1], alinhH: s.lado === "esq" ? "Direita" : "Esquerda", cot: s.cot });
if (t.ok) l.push(t.op);
});
if (j.cotaH) {
var p = j.cotaH.x, q = p - 4 * n;
var r = k.opCota({ id: m + "-" + (++o), vista: i, cota: "linear", orient: "v", refs: [{ x: q, y: j.cotaH.yTopo }, { x: q, y: j.cotaH.yBase }], off: q - p, prefixo: "H = " });
if (r.ok) l.push(r.op);
}
return l;
},
criarChamada: function (i, j, k) {
var l = this._p6(), m = this.def(i); if (!l || !m || m.tipo === "desenho") return null;
var n = Object.keys(l.estado().vistas).filter(function (r) { return l.estado().vistas[r].tipo === "chamada"; }).length + 1;
var o = {}; Object.keys(l.estado().vistas).forEach(function (r) { var s = l.estado().vistas[r]; if (s.detalhe) o[s.numero] = 1; });
while (o[String(n)]) n++;
var p = { nome: "Detalhe " + n, paiId: i, ret: j, numero: String(n) };
if (k && k.forma === "circulo") { p.forma = "circulo"; p.circ = k.circ; }
var q = l.criar("chamada", p);
return this._p6Depois(q, true, "“" + q.nome + "” criada (1:" + q.escala + "): a marca está em " + m.nome + ".");
}
};
a.Bim2D = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
