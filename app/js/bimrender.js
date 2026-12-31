/*RA:1a3eecf9e651b227d27912d77e3e144a:78103e7545e453ec649ad53fe7d3e46f*/
(function (a) {
"use strict";
function b() { return a.RenderMat; }
function c() { return a.BIM; }
function d() { return a.BimTextura; }
function e(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
function f(v) { return v == null ? "" : String(v); }
function g(v, w) { if (v == null || v === "") return w; var x = Number(String(v).replace(",", ".")); return isFinite(x) ? x : w; }
function h(v) { return f(v).replace(/[&<>"']/g, function (w) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[w]; }); }
function i(v, w) { try { return a.Icones && a.Icones.get ? a.Icones.get(v, w || 15) : ""; } catch (x) { return ""; } }
function j(v, w, x) { try { if (a.UI && a.UI.toast) a.UI.toast(v, w || "info", x); } catch (y) {} }
function k(v) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(v); } catch (w) {} }
function l(v, w) { return (Math.round(g(v, 0) * Math.pow(10, w || 0)) / Math.pow(10, w || 0)).toLocaleString("pt-BR"); }
function m() { var v = new Date(); return v.getFullYear() + "-" + ("0" + (v.getMonth() + 1)).slice(-2) + "-" + ("0" + v.getDate()).slice(-2); }
var n = "orcapro:bim:render-cfg:", o = "orcapro:bim:render-materiais:";
var p = { IFCSPACE: 1, IFCOPENINGELEMENT: 1, IFCANNOTATION: 1, IFCGRID: 1, IFCVIRTUALELEMENT: 1, IFCZONE: 1 };
var q = { lat: -15.7939, lon: -47.8828 };
function r(v, w) { this.T = v; this.a = new v(Math.max(w || 0, 4096)); this.n = 0; }
r.prototype.reservar = function (v) { if (this.n + v <= this.a.length) return; var w = new this.T(Math.max(this.a.length * 2, this.n + v)); w.set(this.a.subarray(0, this.n)); this.a = w; };
r.prototype.final = function () { return this.a.slice(0, this.n); };
function s(v) {
var w = v[0], x = v[4], y = v[8], z = v[1], A = v[5], B = v[9], C = v[2], D = v[6], E = v[10];
var F = A * E - B * D, G = -(z * E - B * C), H = z * D - A * C, I = w * F + x * G + y * H;
if (Math.abs(I) < 1e-12) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
var J = 1 / I;
return [F * J, G * J, H * J, -(x * E - y * D) * J, (w * E - y * C) * J, -(w * D - x * C) * J, (x * B - y * A) * J, -(w * B - y * z) * J, (w * A - x * z) * J];
}
function t(v) {
this.o = v; this.grupos = {}; this.ordem = []; this.materiais = []; this.pecas = []; this.luzesIfc = {}; this.tri = 0; this.semUv = 0;
this.min = [Infinity, Infinity, Infinity]; this.max = [-Infinity, -Infinity, -Infinity]; this.yParede = Infinity; this.terreno = false;
}
t.prototype.grupo = function (v, w) {
var x = this.grupos[v];
if (!x) { x = this.grupos[v] = { mat: this.materiais.length, pos: new r(Float32Array), nor: new r(Float32Array), uv: new r(Float32Array), idx: new r(Uint32Array), nv: 0 }; if (w && w.vertice) x.cor = new r(Float32Array); this.materiais.push(w); this.ordem.push(v); }
return x;
};
t.prototype.malha = function (v, w, x) {
var y = v.geometry, z = y && y.attributes && y.attributes.position; if (!z) return 0;
var A = y.attributes.normal, B = y.index, C = x ? y.attributes.uv : null, D = y.attributes.color, E = x && x.length === 2 ? x : [1, 1];
var F = v.matrixWorld.elements, G = s(F), H = this.o, I = z.count;
var J = new Float64Array(I * 3), K = new Float32Array(I * 3), L = new Float32Array(I * 2), M = d(), N = [0, 0];
for (var O = 0; O < I; O++) {
var P = z.getX(O), Q = z.getY(O), R = z.getZ(O);
var S = F[0] * P + F[4] * Q + F[8] * R + F[12] - H[0], T = F[1] * P + F[5] * Q + F[9] * R + F[13] - H[1], U = F[2] * P + F[6] * Q + F[10] * R + F[14] - H[2];
J[O * 3] = S; J[O * 3 + 1] = T; J[O * 3 + 2] = U;
var V = A ? A.getX(O) : 0, W = A ? A.getY(O) : 1, X = A ? A.getZ(O) : 0;
var Y = G[0] * V + G[1] * W + G[2] * X, Z = G[3] * V + G[4] * W + G[5] * X, _ = G[6] * V + G[7] * W + G[8] * X, $ = Math.sqrt(Y * Y + Z * Z + _ * _) || 1;
K[O * 3] = Y / $; K[O * 3 + 1] = Z / $; K[O * 3 + 2] = _ / $;
if (C) { L[O * 2] = C.getX(O) * E[0]; L[O * 2 + 1] = C.getY(O) * E[1]; }
else if (M && M.uvPlanar) { M.uvPlanar(S, T, U, Y / $, Z / $, _ / $, 1, 1, N, 0); L[O * 2] = N[0]; L[O * 2 + 1] = N[1]; }
else { L[O * 2] = S; L[O * 2 + 1] = U; this.semUv++; }
}
var aa = B ? B.count / 3 : I / 3, ba = 0;
function ca(qa) { return B ? B.getX(qa) : qa; }
for (var da = 0; da < aa; da++) {
var ea = ca(da * 3), fa = ca(da * 3 + 1), ga = ca(da * 3 + 2);
var ha = w(K, ea, fa, ga); if (!ha) continue;
if (!ha.__m || ha.__m !== v.uuid) { ha.__m = v.uuid; ha.__mapa = {}; }
var ia = ha.__mapa, ja = [ea, fa, ga];
for (var ka = 0; ka < 3; ka++) {
var la = ja[ka], ma = ia[la];
if (ma == null) {
ma = ia[la] = ha.nv++;
ha.pos.reservar(3); ha.nor.reservar(3); ha.uv.reservar(2);
ha.pos.a[ha.pos.n++] = J[la * 3]; ha.pos.a[ha.pos.n++] = J[la * 3 + 1]; ha.pos.a[ha.pos.n++] = J[la * 3 + 2];
ha.nor.a[ha.nor.n++] = K[la * 3]; ha.nor.a[ha.nor.n++] = K[la * 3 + 1]; ha.nor.a[ha.nor.n++] = K[la * 3 + 2];
ha.uv.a[ha.uv.n++] = L[la * 2]; ha.uv.a[ha.uv.n++] = L[la * 2 + 1];
if (ha.cor) { ha.cor.reservar(3); ha.cor.a[ha.cor.n++] = D ? D.getX(la) : 1; ha.cor.a[ha.cor.n++] = D ? D.getY(la) : 1; ha.cor.a[ha.cor.n++] = D ? D.getZ(la) : 1; }
}
ha.idx.reservar(1); ha.idx.a[ha.idx.n++] = ma;
}
ba++;
}
this.tri += ba;
if (ba) for (var na = 0; na < I; na++) for (var oa = 0; oa < 3; oa++) { var pa = J[na * 3 + oa]; if (pa < this.min[oa]) this.min[oa] = pa; if (pa > this.max[oa]) this.max[oa] = pa; if (oa === 1 && this._parede && pa < this.yParede) this.yParede = pa; }
return ba;
};
t.prototype.caixa = function (v) {
var w = v.geometry, x = w && w.attributes && w.attributes.position, y = v.matrixWorld.elements, z = this.o;
var A = [Infinity, Infinity, Infinity], B = [-Infinity, -Infinity, -Infinity];
for (var C = 0; x && C < x.count; C++) {
var D = x.getX(C), E = x.getY(C), F = x.getZ(C), G = [y[0] * D + y[4] * E + y[8] * F + y[12] - z[0], y[1] * D + y[5] * E + y[9] * F + y[13] - z[1], y[2] * D + y[6] * E + y[10] * F + y[14] - z[2]];
for (var H = 0; H < 3; H++) { if (G[H] < A[H]) A[H] = G[H]; if (G[H] > B[H]) B[H] = G[H]; }
}
return { min: A, max: B };
};
t.prototype.final = function () {
var v = this;
return this.ordem.map(function (w) { var x = v.grupos[w]; return { mat: x.mat, pos: x.pos.final(), nor: x.nor.final(), uv: x.uv.final(), idx: x.idx.final(), cor: x.cor ? x.cor.final() : null, cortina: !!x.cortina , chao: !!x.chao }; })
.filter(function (w) { return w.idx.length >= 3; });
};
var u = {
_G: null, _cfg: null, _motor: null, _modMotor: null, _ultima: null, _n: 0, _ext: null, _cena: null, _abaId: null, _prog: null,
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && b()); } catch (v) { return false; } },
registrar: function (v, w) {
this._G = w || this._G;
var x = a.BimRibbon, y = this;
if (!this.ativo() || !x || !v) return false;
x.acrescentar("vista", "Vista", "Apresentação", [
{ id: "render-fisico", rotulo: "Render", icone: "camera", grande: true, dica: "Render fotorrealista calculado a partir do modelo (simulação da luz): reconhece os materiais (vidro, porcelanato, madeira, pintura…), as luminárias e o sol pela data, hora e local da obra. Confira os materiais, escolha a qualidade e renderize; o resultado abre numa aba, sai em PNG e vai para a prancha." }
]);
v["render-fisico"] = function () { y.abrir(); return true; };
return true;
},
obraKey: function () { try { return String((a.Gestao && a.Gestao._bimSel) || (c() && c().obraAtual && c().obraAtual()) || "geral"); } catch (v) { return "geral"; } },
_ler: function (v, w) { try { var x = JSON.parse(a.localStorage.getItem(v) || "null"); return x && typeof x === "object" ? x : w; } catch (y) { return w; } },
_gravar: function (v, w) { try { a.localStorage.setItem(v, JSON.stringify(w)); } catch (x) {} },
cfg: function () {
var v = n + this.obraKey();
if (!this._cfg || this._cfg._k !== v) {
var w = this._ler(v, {});
this._cfg = {
_k: v, estilo: b().ESTILOS[w.estilo] ? w.estilo : "dia", data: /^\d{4}-\d{2}-\d{2}$/.test(w.data || "") ? w.data : m(), hora: w.hora || "",
nuvens: g(w.nuvens, 0.15), expAuto: w.expAuto !== false, ev: g(w.ev, 12), comp: g(w.comp, 0), balanco: w.balanco == null ? "auto" : w.balanco,
tom: w.tom === "aces" || w.tom === "neutro" ? w.tom : "agx", qualidade: b().QUALIDADES[w.qualidade] ? w.qualidade : "padrao", resolucao: b().RESOLUCOES[w.resolucao] ? w.resolucao : "tela",
denoise: w.denoise !== false, chao: w.chao || "grama", vista: w.vista || "", dof: !!w.dof, fStop: g(w.fStop, 5.6), fuso: w.fuso == null ? null : g(w.fuso, -3), luzes: w.luzes && typeof w.luzes === "object" ? w.luzes : {}
};
}
return this._cfg;
},
salvarCfg: function () { var v = this.cfg(), w = {}; Object.keys(v).forEach(function (x) { if (x !== "_k") w[x] = v[x]; }); this._gravar(v._k, w); },
trocas: function () { return this._ler(o + this.obraKey(), {}); },
trocar: function (v, w) {
var x = this.trocas();
if (w) x[v] = w; else delete x[v];
this._gravar(o + this.obraKey(), x);
this._ext = null;
},
local: function () {
var v = c(), w = null, x = null;
try { w = v && v.editarEstado ? v.editarEstado() : null; x = w && w.estado && w.estado.terreno && w.estado.terreno.implantacao; } catch (A) {}
if (x && isFinite(+x.lat) && isFinite(+x.lon) && x.lat !== "" && x.lon !== "" && x.lat != null) return { lat: +x.lat, lon: +x.lon, norte: g(x.anguloNorte, 0), fonte: "implantação do projeto" };
try { var y = a.InfCena && a.InfCena.localGeo ? a.InfCena.localGeo() : null; if (y) return y; } catch (A) {}
try { var z = a.BimTerrenoUI && a.BimTerrenoUI.localObra ? a.BimTerrenoUI.localObra() : null; if (z) return { lat: +z.lat, lon: +z.lon, norte: g(z.anguloNorte, 0), fonte: "local da obra (Içamento)" }; } catch (A) {}
return { lat: q.lat, lon: q.lon, norte: 0, fonte: "PRESUMIDO (Brasília): a obra não tem local marcado", presumido: true };
},
fuso: function (v) { var w = this.cfg(); if (w.fuso != null) return w.fuso; return Math.max(-5, Math.min(-2, Math.round(v.lon / 15))); },
horaEfetiva: function (v) { var w = this.cfg(); return w.hora || b().horaDoEstilo(w.estilo, { lat: v.lat, lon: v.lon, data: w.data, fuso: this.fuso(v) }); },
ambiente: function () {
var v = this.cfg(), w = this.local(), x = b(), y = this.horaEfetiva(w), z = this.fuso(w);
var A = x.sol({ lat: w.lat, lon: w.lon, data: v.data, hora: y, fuso: z, norte: w.norte }) || { elevacao: 45, azimute: 0, direcao: [0, 0.7071, -0.7071] };
var B = x.iluminanciaSolar(A.elevacao, v.nuvens), C = x.corSolar(A.elevacao);
var D = x.ceu({ largura: 256, altura: 128, elevacao: A.elevacao, solDir: A.direcao, nuvens: v.nuvens });
return { local: w, hora: y, fuso: z, sol: { elevacao: A.elevacao, azimute: A.azimute, direcao: A.direcao, lux: B, cor: C.cor, K: C.K }, ceu: D };
},
_estadoEditor: function () { try { var v = c().editarEstado(); return v ? v.estado : null; } catch (w) { return null; } },
_facesParede: function (v) {
var w = {}, x = this._nomesProjeto(v);
e(v && v.caixas).forEach(function (y) {
if (!y || y.tipo !== "parede") return;
var z = { fora: "", dentro: "" }, A = y.tipoParede && e(y.tipoParede.camadas);
if (A && A.length) {
var B = A.filter(function (D) { return D.face === "fora"; }), C = A.filter(function (D) { return D.face === "dentro"; });
if (B.length) z.fora = f(B[0].material || B[0].rotulo || B[0].servico);
if (C.length) z.dentro = f(C[C.length - 1].material || C[C.length - 1].rotulo || C[C.length - 1].servico);
}
if (x[y.id]) { z.fora = x[y.id]; z.dentro = x[y.id]; }
w[y.id] = { fora: z.fora, dentro: z.dentro, rotY: g(y.rotY, 0), inv: !!y.inverterFaces };
});
e(v && v.ambientes).forEach(function (y) {
var z = f(y && y.acabParede).trim(); if (!z || !y.calc) return;
e(y.calc.lados).forEach(function (A) { var B = A && A.fonte; if (B && B.tipo === "parede" && w[B.id] && (B.face === "fora" || B.face === "dentro")) w[B.id][B.face] = z; });
});
return w;
},
_materiaisEditor: function (v) {
var w = {}, x = this._nomesProjeto(v);
Object.keys(v || {}).forEach(function (y) { var z = v[y]; if (!e(z).length) return; z.forEach(function (A) { if (A && A.id != null && typeof A.material === "string" && A.material.trim()) w[A.id] = A.material.trim(); }); });
Object.keys(x).forEach(function (y) { w[y] = x[y]; });
return w;
},
_nomesProjeto: function (v) { try { var w = a.BimMateriaisUI; return w && w.ativo() && w.nomesDasPecas ? w.nomesDasPecas(v) : {}; } catch (x) { return {}; } },
_projeto: function (v) { try { var w = a.BimMateriaisUI; return v && w && w.ativo() && w.renderDe ? w.renderDe(v) : null; } catch (x) { return null; } },
_peca: function (v, w, x, y) {
var z = v.userData.matOrig || v.material, A = [], B = x[v.userData.expressID];
if (w.mid === "edit" && y && y[v.userData.expressID]) A.push(y[v.userData.expressID]);
e(B && B.materiais).forEach(function (E) { var F = f(E && E.n).trim(); if (F && A.indexOf(F) < 0) A.push(F); });
var C = z && z.userData && z.userData.nomeMaterial; if (C && A.indexOf(C) < 0) A.push(C);
var D = z && z.userData && z.userData.rgba;
return { materiais: A, ifc: f(v.userData.tipo).toUpperCase(), alfa: z && z.transparent ? g(z.opacity, 1) : (D ? g(D[3], 1) : 1), cor: D && w.mid !== "edit" ? [D[0], D[1], D[2]] : null, cortina: this._cortinaMovel(B) };
},
_cortinaMovel: function (v) {
var w = v && v.familia; if (!w || !/cortina/i.test(String(w.famId || ""))) return false;
return !/persiana|rolo|romana/i.test(String(w.tipoId || "") + " " + String((v && v.nome) || ""));
},
_params: function (v, w, x) {
var y = b(), z = this._projeto(x) || y.parametros(v, { cor: w && w.cor, nome: x });
if (!z) return null;
z.espessuraVolume = z.id === "agua" ? z.espessura : 0;
var A = z.textura, B = d();
if (A && A.tipo === "cc0") {
var C = B && B.BIB && B.BIB[A.slug];
if (C) { A.arquivos = B.arquivos(A.slug, false); A.escala = C.m * (A.escalaProjeto > 0 ? A.escalaProjeto : 1); A.asp = C.asp || 1; var D = y.material(v); A.tinta = z.projeto || (D && (D.corDoModelo !== "nunca" || D.tintaBiblioteca)) ? B.tinta(z.corSrgb, A.slug) : [1, 1, 1];
A.alvoSrgb = z.corSrgb.slice(); A.mediaSrgb = C.media.slice(); A.natural = !!C.natural; A.metal = C.metal || 0;
var E = A.tinta;
if (E && !(E[0] === 1 && E[1] === 1 && E[2] === 1)) {
var F = B._lin, G = [0, 1, 2].map(function (J) { return F(z.corSrgb[J]) / Math.max(F(C.media[J]), 0.002); });
if (G.some(function (J) { return J < 0.2 || J > 5; })) {
var H = Math.max(0.2126 * F(C.media[0]) + 0.7152 * F(C.media[1]) + 0.0722 * F(C.media[2]), 0.002);
A.tinta = [0, 1, 2].map(function (J) { return Math.min(8, Math.max(0.004, F(z.corSrgb[J]) / H)); });
}
} }
else z.textura = null;
} else if (A && A.tipo === "rejunte") {
var I = [A.peca[0], A.peca[1], A.junta, z.corSrgb.map(function (J) { return J.toFixed(2); }).join(","), z.rugosidade].join("|");
this._rej = this._rej || {};
if (!this._rej[I]) this._rej[I] = y.rejunte({ peca: A.peca, junta: A.junta, corJunta: A.corJunta, corPeca: z.corSrgb, rugosidade: z.rugosidade, rugJunta: A.rugJunta, variacao: A.variacao, tamanho: 1024 });
A.mapas = this._rej[I];
}
return z;
},
_luzesFamilias: function (v, w, x, y, z, A) {
var B = this;
e(w && w.familias).forEach(function (C) {
var D = v.familiaCategoria ? v.familiaCategoria(C.famId) : null; if (D !== "luminaria") return;
var E = v.familiaAvaliar ? v.familiaAvaliar(C.famId, C.tipoId, C.inst) : null; if (!E || !E.valores) return;
var F = a.FamiliasRA && a.FamiliasRA.obter ? a.FamiliasRA.obter(C.famId, true) : null;
if (a.FamiliasLuz && a.FamiliasLuz.ehLuz(E.valores)) {
var G = (F ? F.nome : "Luminária") + (E.tipo ? " — " + E.tipo.nome : "") + " (" + C.id + ")";
var H = a.FamiliasLuz.luzes(E.valores, { x: C.x - x[0], y: C.y - x[1], z: C.z - x[2], rotY: C.rotY }, { id: "edit:" + C.id, nome: G }, y);
H.luzes.forEach(function (J) { J.famInst = C.id; z.push(J); });
if (H.pendente) A.push({ id: C.id, nome: G, pendente: H.pendente });
return;
}
var I = y.luzDaLuminaria(E.valores, { x: C.x - x[0], y: C.y - x[1], z: C.z - x[2], rotY: C.rotY }, { id: "edit:" + C.id, nome: (F ? F.nome : "Luminária") + (E.tipo ? " — " + E.tipo.nome : "") + " (" + C.id + ")" });
if (E.valores.Altura_montagem == null) I = B._luzNaPeca(I, C, E.valores, F ? F.nome : "", x, y);
z.push(I);
});
},
_luzNaPeca: function (v, w, x, y, z, A) {
var B = c(), C = B && B.renderFonte ? B.renderFonte() : null, D = String(w.id), E = Infinity, F = -Infinity; if (!C || !C.scene) return v;
C.scene.traverse(function (I) {
var J = I.isMesh && I.geometry && I.userData, K = J && J.expressID != null ? String(J.expressID) : ""; if (!K || K.indexOf(D) !== 0 || /[A-Za-z0-9]/.test(K.charAt(D.length))) return;
if (!I.geometry.boundingBox) I.geometry.computeBoundingBox(); var L = I.geometry.boundingBox, M = I.matrixWorld.elements, N;
for (N = 0; N < 8; N++) { var O = M[1] * (N & 1 ? L.max.x : L.min.x) + M[5] * (N & 2 ? L.max.y : L.min.y) + M[9] * (N & 4 ? L.max.z : L.min.z) + M[13] - z[1]; if (O < E) E = O; if (O > F) F = O; }
});
if (!(F >= E) || (v.posicao[1] > E - 0.35 && v.posicao[1] < F + 0.35)) return v;
var G = {}; Object.keys(x).forEach(function (I) { G[I] = x[I]; }); G.Tipo_luz = "pendente"; G.Altura_montagem = 0;
var H = A.luzDaLuminaria(G, { x: v.posicao[0], y: 0, z: v.posicao[2], rotY: v.rotY }, { id: v.id, nome: v.nome, circuito: v.circuito });
H.posicao = [v.posicao[0], /pendente|plafon|trilho/i.test(y) ? E - 0.02 : F - E > 0.3 ? F - 0.12 : (E + F) / 2, v.posicao[2]];
return H;
},
luzesDaCena: function () {
var v = c(), w = b(), x = [], y = this; if (!v || !w || !w.luzDaLuminaria) return x;
this._luzesFamilias(v, this._estadoEditor(), [0, 0, 0], w, x, []);
return x.filter(function (z) { return y.luzLigada(z.id); });
},
extrair: function (v) {
var w = (v && v.poses) || null;
var x = c(), y = x && x.renderFonte ? x.renderFonte() : null, z = b(), A = this;
if (!y || !z || !z.biblioteca()) return null;
try { if (y.modelRoot) y.modelRoot.updateMatrixWorld(true); } catch (fa) {}
var B = y.origem ? [y.origem[0], y.origem[1], y.origem[2]] : null;
if (!B) { var C = [0, 0, 0], D = 0; y.modelos.forEach(function (fa) { fa.grupo.children.forEach(function (ga) { if (ga.isMesh) { var ha = ga.matrixWorld.elements; C[0] += ha[12]; C[1] += ha[13]; C[2] += ha[14]; D++; } }); }); B = D ? C.map(function (fa) { return Math.round(fa / D); }) : [0, 0, 0]; }
var E = new t(B), F = this.trocas(), G = this._estadoEditor(), H = this._facesParede(G), I = this._materiaisEditor(G), J = [], K = [], L = {}, M = [];
var N = {};
function O(fa, ga, ha, ia) {
var ja = A._params(fa, ga, ha); if (!ja) return null;
var ka = fa + "|" + z.srgbParaHex(ja.corSrgb) + "|" + (ja.textura && ja.textura.tipo === "rejunte" ? ja.textura.peca.join("x") : "") + (ja.projeto ? "|proj:" + ja.projeto : "") + (ia || "");
N[ka] = 1;
return E.grupo(ka, ja);
}
function P(fa, ga) {
var ha = { materiais: ga ? [ga] : fa.materiais, ifc: fa.ifc, alfa: fa.alfa, cor: fa.cor, n: 1 };
var ia = z.mapear(ha, F); J.push(ha);
return { id: ia.id, nome: ga || (ha.materiais[0] || "") };
}
var Q = false; try { Q = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (fa) {}
y.modelos.forEach(function (fa) {
if (fa.visivel === false || !fa.grupo || fa.grupo.visible === false) return;
var ga = {}; e(fa.elementos).forEach(function (ha) { ga[ha.id] = ha; });
fa.grupo.children.forEach(function (ha) {
if (!ha.isMesh || ha.userData.expressID == null || ha.visible === false || ha.userData.marcador || ha.userData.desconexao) return;
if (w && w[ha.uuid]) ha = { isMesh: true, geometry: ha.geometry, material: ha.material, userData: ha.userData, uuid: ha.uuid, matrixWorld: { elements: w[ha.uuid] } };
var ia = f(ha.userData.tipo).toUpperCase(); if (p[ia]) return;
if (Q && fa.mid === "edit" && (ia === "IFCGEOGRAPHICELEMENT" || ia === "IFCSITE")) return;
var ja = ha.userData.matOrig || ha.material;
if (!ja || !(ja.isMeshStandardMaterial || ja.isMeshPhysicalMaterial || ja.isMeshLambertMaterial || ja.isMeshPhongMaterial)) return;
var ka = A._peca(ha, fa, ga, I);
if (ia === "IFCLIGHTFIXTURE" && fa.mid !== "edit") {
var la = fa.mid + ":" + ha.userData.expressID, ma = E.caixa(ha), na = L[la];
if (!na) L[la] = { min: ma.min, max: ma.max, nome: (ga[ha.userData.expressID] || {}).nome || "Luminária (IFC)", uid: la };
else for (var oa = 0; oa < 3; oa++) { na.min[oa] = Math.min(na.min[oa], ma.min[oa]); na.max[oa] = Math.max(na.max[oa], ma.max[oa]); }
}
if (ha.userData.revest) { A._revestimento(E, ha, ja, P, O, J); return; }
if (ja.map && ja.map.image && ha.geometry.attributes.uv && !(ja.userData && ja.userData.tex)) {
var pa = "proprio:" + ja.uuid;
if (!E.grupos[pa]) E.grupo(pa, { id: "proprio", nome: "Material do objeto importado", cor: [ja.color.r, ja.color.g, ja.color.b], corSrgb: [1, 1, 1], rugosidade: g(ja.roughness, 0.6), metalicidade: g(ja.metalness, 0), ior: 1.5, transmissao: 0, espessura: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5, relevo: 0, textura: { tipo: "imagem", imagem: ja.map.image, repeat: [ja.map.repeat.x, ja.map.repeat.y], offset: [ja.map.offset.x, ja.map.offset.y] } });
J.push({ materiais: ["Material do objeto importado"], ifc: ia, alfa: 1, n: 1, proprio: true });
E.malha(ha, function () { return E.grupos[pa]; }, true);
return;
}
E._parede = ia === "IFCWALL" || ia === "IFCWALLSTANDARDCASE";
if (ia === "IFCGEOGRAPHICELEMENT" || ia === "IFCSITE") E.terreno = true;
var qa = fa.mid === "edit" ? H[ha.userData.expressID] : null;
if (qa && (qa.fora || qa.dentro)) {
var ra = Math.sin(qa.rotY), sa = Math.cos(qa.rotY), ta = qa.inv ? -1 : 1;
var ua = P(ka, qa.fora || ka.materiais[0]), va = P(ka, qa.dentro || ka.materiais[0]);
var wa = O(ua.id, ka, ua.nome), xa = O(va.id, ka, va.nome);
E.malha(ha, function (Aa, Ba) { var Ca = (Aa[Ba * 3] * ra + Aa[Ba * 3 + 2] * sa) * ta; return Ca > 0.5 ? xa : wa; });
return;
}
var ya = P(ka, null), za = O(ya.id, ka, ya.nome, ka.cortina ? "|cortina" : "");
if (za && ka.cortina) za.cortina = true;
if (za) E.malha(ha, function () { return za; });
});
});
try {
y.scene.traverse(function (fa) {
if (!fa.isMesh || !fa.userData || fa.userData.p4Pintura == null || fa.visible === false) return;
var ga = e(G && G.caixas).filter(function (ma) { return ma.id === fa.userData.p4Pintura; })[0], ha = ga && ga.pinturas && ga.pinturas[fa.userData.face + "|" + fa.userData.regiao];
var ia = f(ha && ha.material) || f(fa.userData.matNome) || "Pintura acrílica", ja = { materiais: [ia], ifc: "IFCCOVERING", alfa: 1, cor: null };
var ka = P(ja, ia), la = O(ka.id, ja, ia);
if (la) E.malha(fa, function () { return la; });
});
} catch (fa) {}
try {
var R = function (fa, ga) { var ha = new Array(16), ia, ja, ka; for (ja = 0; ja < 4; ja++) for (ia = 0; ia < 4; ia++) { var la = 0; for (ka = 0; ka < 4; ka++) la += fa[ka * 4 + ia] * ga[ja * 4 + ka]; ha[ja * 4 + ia] = la; } return ha; };
y.scene.traverse(function (fa) {
if (!fa.isMesh || !fa.userData || !fa.userData.infSolido || fa.userData.infLimpa || fa.visible === false) return;
var ga = fa.parent, ha = false; while (ga) { if (ga.visible === false) { ha = true; break; } ga = ga.parent; } if (ha) return;
var ia = f(fa.userData.matNome) || "Concreto armado", ja = { materiais: [ia], ifc: "IFCCIVILELEMENT", alfa: 1, cor: null }, ka = P(ja, ia), la = O(ka.id, ja, ia);
if (!la) return;
if (fa.isInstancedMesh) {
var ma = fa.matrixWorld.elements, na = fa.instanceMatrix && fa.instanceMatrix.array, oa = Math.min(fa.count || 0, na ? na.length / 16 : 0), pa;
for (pa = 0; pa < oa; pa++) { var qa = R(ma, Array.prototype.slice.call(na, pa * 16, pa * 16 + 16)); E.malha({ geometry: fa.geometry, matrixWorld: { elements: qa }, uuid: fa.uuid + ":" + pa }, function () { return la; }); }
} else E.malha(fa, function () { return la; });
});
} catch (fa) {}
e(G && G.ambientes).forEach(function (fa) {
var ga = fa && fa.calc; if (!ga || !e(ga.contorno).length) return;
[["acabPiso", ga.base + 0.003, 1], ["acabForro", ga.topo - 0.003, -1]].forEach(function (ha) {
var ia = f(fa[ha[0]]).trim(); if (!ia) return;
if (a.BimRevestCena && a.BimRevestCena.volumeDoComodo && a.BimRevestCena.volumeDoComodo(fa, ha[0])) return;
if (ha[0] === "acabForro" && /c[eé]u\s*aberto|sem\s+forro|^aberto$|descoberto/i.test(ia)) return;
var ja = { materiais: [ia], ifc: "IFCCOVERING", alfa: 1, cor: null }, ka = P(ja, ia), la = O(ka.id, ja, ia);
var ma = ha[0] === "acabPiso" && a.BimRevestCena && a.BimRevestCena.pisoLivre ? a.BimRevestCena.pisoLivre(fa, []) : null;
if (la && ma) ma.forEach(function (na) { A._pelicula(E, la, na, [], ha[1], ha[2]); });
else if (la) A._pelicula(E, la, ga.contorno, ga.furos, ha[1], ha[2]);
});
});
this._luzesFamilias(x, G, B, z, K, M);
var S = this.cfg();
E._parede = false;
var T = false; try { T = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (fa) {}
if (T) E.terreno = true;
if (S.chao !== "nenhum" && !E.terreno && isFinite(E.min[0])) {
var U = z.material(S.chao) ? S.chao : "grama", V = (isFinite(E.yParede) ? E.yParede : E.min[1]) - 0.004;
var W = [(E.min[0] + E.max[0]) / 2, (E.min[2] + E.max[2]) / 2], X = Math.max(40, 5 * Math.max(E.max[0] - E.min[0], E.max[2] - E.min[2]));
var Y = { materiais: [], ifc: "", alfa: 1, cor: null }, Z = O(U, Y, "", "|chao");
var _ = [];
E.ordem.forEach(function (fa) {
var ga = E.grupos[fa], ha = E.materiais[ga.mat]; if (!ha || ha.id !== "agua" || !ga.pos.n) return;
var ia = ga.pos.a, ja = [Infinity, Infinity], ka = [-Infinity, -Infinity];
for (var la = 0; la < ga.pos.n; la += 3) { if (ia[la] < ja[0]) ja[0] = ia[la]; if (ia[la] > ka[0]) ka[0] = ia[la]; if (ia[la + 2] < ja[1]) ja[1] = ia[la + 2]; if (ia[la + 2] > ka[1]) ka[1] = ia[la + 2]; }
if (isFinite(ja[0])) _.push([{ x: ja[0] + B[0], z: ja[1] + B[2] }, { x: ka[0] + B[0], z: ja[1] + B[2] }, { x: ka[0] + B[0], z: ka[1] + B[2] }, { x: ja[0] + B[0], z: ka[1] + B[2] }]);
});
if (Z) Z.chao = true;
if (Z) A._pelicula(E, Z, [{ x: W[0] - X + B[0], z: W[1] - X + B[2] }, { x: W[0] + X + B[0], z: W[1] - X + B[2] }, { x: W[0] + X + B[0], z: W[1] + X + B[2] }, { x: W[0] - X + B[0], z: W[1] + X + B[2] }], _, V + B[1], 1);
E.chao = { id: U, y: V + B[1], raio: X };
}
Object.keys(L).forEach(function (fa) {
var ga = L[fa], ha = [];
try { e(x.propriedades(fa)).forEach(function (ia) { e(ia && ia.props).forEach(function (ja) { ha.push(ja); }); }); } catch (ia) {}
K.push(z.luzDeCaixa(ga, ha, { id: fa, nome: ga.nome }));
});
var $ = z.conferencia(J.filter(function (fa) { return !fa.proprio; }), F);
var aa = J.filter(function (fa) { return fa.proprio && !fa.revest; }).length, ba = {};
J.forEach(function (fa) { if (fa.revest) ba[fa.revest] = (ba[fa.revest] || 0) + 1; });
Object.keys(ba).sort().forEach(function (fa) { $.push({ chave: "revest:" + fa, modelo: fa, id: "revest", nome: "A aparência do próprio revestimento", fonte: "proprio", termo: "", casou: true, pecas: ba[fa], fixo: true }); });
E.ordem.forEach(function (fa) { var ga = E.grupos[fa], ha = E.materiais[ga.mat]; if (ga.cor && ga.cor.n) ha.corMedia = A._corMedia(ga.cor, ha); });
if (aa) $.push({ chave: "proprio", modelo: "Objetos importados com textura própria", id: "proprio", nome: "A aparência do próprio objeto", fonte: "proprio", termo: "", casou: true, pecas: aa, fixo: true });
$.forEach(function (fa) { var ga = fa.chave && fa.chave.indexOf("m:") === 0 ? A._projeto(fa.modelo) : null; if (ga) { fa.fonte = "projeto"; fa.casou = true; fa.nome = "Material do projeto: " + ga.nome; fa.projeto = ga.projeto; fa.fixo = true; } });
var ca = y.camera, da = y.alvo;
var ea = { tipo: "perspectiva", pos: [ca.position.x - B[0], ca.position.y - B[1], ca.position.z - B[2]], quat: [ca.quaternion.x, ca.quaternion.y, ca.quaternion.z, ca.quaternion.w],
fov: ca.fov || 50, near: ca.near, far: ca.far, aspecto: ca.aspect, alvo: da ? [da.x - B[0], da.y - B[1], da.z - B[2]] : null };
this._ext = { origem: B, grupos: E.final(), materiais: E.materiais, luzes: K, luzesPendentes: M , conferencia: $, camera: ea, triangulos: E.tri, chao: E.chao || null, infra: T };
return this._ext;
},
_revestimento: function (v, w, x, y, z, A) {
var B = w.userData.revest, C = w.geometry && w.geometry.rev, D = f(B.material) || "Revestimento", E = d(), F, G, H;
if (!B.item || !C) { var I = { materiais: [D], ifc: "IFCCOVERING", alfa: 1, cor: null }, J = y(I, D); G = z(J.id, I, D); if (G) v.malha(w, function () { return G; }); return; }
F = C.slug && E && E.BIB ? E.BIB[C.slug] : null; H = ["revest", C.slug || "", C.rug, C.met, C.ns, C.slug && F ? "" : x.color.getHexString()].join("|");
G = v.grupo(H, { id: "revest", nome: D, cor: F ? [1, 1, 1] : [x.color.r, x.color.g, x.color.b], corSrgb: [1, 1, 1], rugosidade: g(C.rug, 0.8), metalicidade: g(C.met, 0), ior: 1.5, transmissao: 0, espessura: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5,
relevo: g(C.ns, 1), vertice: true, slug: C.slug || "", textura: F ? { tipo: "cc0", slug: C.slug, arquivos: E.arquivos(C.slug, false), escala: F.m, asp: F.asp || 1, tinta: [1, 1, 1] } : null });
A.push({ materiais: [D], ifc: "IFCCOVERING", alfa: 1, n: 1, proprio: true, revest: D });
v.malha(w, function () { return G; }, F ? [F.m, F.m * (F.asp || 1)] : true);
},
_corMedia: function (v, w) {
var x = d(), y = w.slug && x && x.BIB ? x.BIB[w.slug] : null, z = [0, 0, 0], A = 0, B, C, D = 3 * Math.max(1, Math.floor(v.n / 3 / 4000));
for (B = 0; B + 2 < v.n; B += D) { for (C = 0; C < 3; C++) z[C] += v.a[B + C]; A++; }
return z.map(function (E, F) { return Math.min(0.9, Math.max(0.01, E / Math.max(1, A) * (y ? x._lin(y.media[F]) : w.cor[F]))); });
},
_pelicula: function (v, w, x, y, z, A) {
var B = e(x).map(function (I) { return [g(I.x, 0), g(I.z, 0)]; });
if (B.length < 3) return;
var C = this._triangular(B, e(y).map(function (I) { return e(I).map(function (J) { return [g(J.x, 0), g(J.z, 0)]; }); }));
if (!C) return;
var D = v.o, E = d(), F = [0, 0], G = w.nv, H = C.pts;
H.forEach(function (I) {
var J = I[0] - D[0], K = z - D[1], L = I[1] - D[2];
w.pos.reservar(3); w.nor.reservar(3); w.uv.reservar(2);
w.pos.a[w.pos.n++] = J; w.pos.a[w.pos.n++] = K; w.pos.a[w.pos.n++] = L;
w.nor.a[w.nor.n++] = 0; w.nor.a[w.nor.n++] = A; w.nor.a[w.nor.n++] = 0;
if (E && E.uvPlanar) { E.uvPlanar(J, K, L, 0, A, 0, 1, 1, F, 0); w.uv.a[w.uv.n++] = F[0]; w.uv.a[w.uv.n++] = F[1]; } else { w.uv.a[w.uv.n++] = J; w.uv.a[w.uv.n++] = L; }
w.nv++;
});
C.idx.forEach(function (I) { w.idx.reservar(1); w.idx.a[w.idx.n++] = G + I; });
v.tri += C.idx.length / 3;
},
_triangular: function (v, w) {
function x(U) { var V = 0; for (var W = 0; W < U.length; W++) { var X = U[W], Y = U[(W + 1) % U.length]; V += X[0] * Y[1] - Y[0] * X[1]; } return V / 2; }
var y = v.slice(); if (x(y) < 0) y.reverse();
e(w).forEach(function (U) {
if (U.length < 3) return; var V = U.slice(); if (x(V) > 0) V.reverse();
var W = 0; V.forEach(function ($, aa) { if ($[0] > V[W][0]) W = aa; });
var X = V[W], Y = 0, Z = Infinity; y.forEach(function ($, aa) { var ba = ($[0] - X[0]) * ($[0] - X[0]) + ($[1] - X[1]) * ($[1] - X[1]); if (ba < Z) { Z = ba; Y = aa; } });
var _ = V.slice(W).concat(V.slice(0, W + 1));
y = y.slice(0, Y + 1).concat(_, [y[Y]], y.slice(Y + 1));
});
var z = y.length, A = [], B = []; for (var C = 0; C < z; C++) B.push(C);
function D(U, V, W) { return (V[0] - U[0]) * (W[1] - U[1]) - (V[1] - U[1]) * (W[0] - U[0]); }
function E(U, V, W, X) { return D(V, W, U) >= -1e-12 && D(W, X, U) >= -1e-12 && D(X, V, U) >= -1e-12; }
var F = 0;
while (B.length > 3 && F++ < 20000) {
var G = false;
for (var H = 0; H < B.length; H++) {
var I = B[(H + B.length - 1) % B.length], J = B[H], K = B[(H + 1) % B.length], L = y[I], M = y[J], N = y[K];
if (D(L, M, N) <= 1e-12) continue;
var O = true;
for (var P = 0; P < B.length && O; P++) { var Q = B[P]; if (Q === I || Q === J || Q === K) continue; var R = y[Q]; if ((R[0] === L[0] && R[1] === L[1]) || (R[0] === M[0] && R[1] === M[1]) || (R[0] === N[0] && R[1] === N[1])) continue; if (E(R, L, M, N)) O = false; }
if (!O) continue;
A.push(I, J, K); B.splice(H, 1); G = true; break;
}
if (!G) break;
}
if (B.length === 3) A.push(B[0], B[1], B[2]);
for (var S = 0; S < A.length; S += 3) { var T = A[S + 1]; A[S + 1] = A[S + 2]; A[S + 2] = T; }
return A.length ? { pts: y, idx: A } : null;
},
abrir: function () {
var v = this, w = this._G || a.Gestao;
if (w && w._bimAbrirPainel) w._bimAbrirPainel("render");
var x = document.getElementById("bim-render-corpo");
if (x) x.innerHTML = '<p class="muted" style="font-size:12.5px">Lendo os materiais e as luzes do modelo…</p>';
return b().carregar().then(function () {
var y = v.extrair();
if (!y || (!y.grupos.length && !y.infra)) { if (x) x.innerHTML = '<p class="muted" style="font-size:12.5px">Não há o que renderizar: abra ou modele algo primeiro.</p>'; return false; }
v.renderPainel(); v.aquecer(); return true;
}, function (y) {
if (x) x.innerHTML = '<p style="color:#b91c1c;font-size:12.5px">' + i("alerta") + " A biblioteca de materiais do render não carregou: " + h(y && y.message || y) + "</p>";
return false;
});
},
renderPainel: function () {
var v = document.getElementById("bim-render-corpo"); if (!v) return;
var w = this, x = this.cfg(), y = b(), z = this._ext || this.extrair(), A = this.ambiente(), B = A.local;
var C = this._aparelho(), D = y.planoQualidade(x.qualidade, x.resolucao, C);
var E = '<div data-render="painel" style="font-size:12.5px;display:flex;flex-direction:column;gap:10px">';
E += '<p class="muted" style="margin:0;font-size:11.5px">Render calculado pela simulação da luz (path tracing) a partir do modelo: os materiais, as luminárias e o sol da data e hora da obra. Quanto mais amostras, menos granulado.</p>';
E += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + i("sol") + ' Luz do dia</b></legend><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">';
Object.keys(y.ESTILOS).forEach(function (I) { E += '<button type="button" class="btn sm' + (x.estilo === I ? " primary" : "") + '" data-rd-estilo="' + I + '">' + h(y.ESTILOS[I].nome) + "</button>"; });
E += '</div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><label>Data<br><input type="date" data-rd="data" value="' + h(x.data) + '"></label><label>Hora<br><input type="time" data-rd="hora" value="' + h(A.hora) + '" style="width:92px"></label>' +
'<label>Fuso (UTC)<br><input type="number" data-rd="fuso" value="' + A.fuso + '" min="-5" max="-2" step="1" style="width:56px"></label>' +
'<label style="flex:1;min-width:140px">Nuvens: <span data-rd-txt="nuvens">' + Math.round(x.nuvens * 100) + '%</span><br><input type="range" data-rd="nuvens" min="0" max="100" value="' + Math.round(x.nuvens * 100) + '" style="width:100%"></label></div>';
E += '<div data-rd="sol" style="margin-top:4px;font-size:11.5px">Sol a <b>' + l(A.sol.elevacao, 1) + "°</b> de elevação, azimute " + l(A.sol.azimute, 0) + "° (" + (A.sol.lux > 0 ? l(A.sol.lux / 1000, 0) + " mil lux direto" : "abaixo do horizonte") + ") · " +
(B.presumido ? '<span style="color:#b45309">' + i("alerta", 13) + " " + h(B.fonte) + " — marque o local em Massa e terreno › Implantação</span>" : h(B.fonte) + " (" + l(B.lat, 4) + ", " + l(B.lon, 4) + "; norte " + l(B.norte, 1) + "°)") + "</div>" +
'<div style="margin-top:4px"><label>Chão ao redor <select data-rd="chao">' + [["grama", "Grama"], ["terra", "Terra"], ["piso_intertravado", "Piso intertravado"], ["asfalto", "Asfalto"], ["concreto_estrutural", "Concreto"], ["nenhum", "Nenhum (o modelo já tem terreno)"]].map(function (I) { return '<option value="' + I[0] + '"' + (x.chao === I[0] ? " selected" : "") + ">" + I[1] + "</option>"; }).join("") + '</select></label>' + (z.chao ? ' <span class="muted" style="font-size:11px">na base das paredes, ' + Math.round(z.chao.raio) + " m em volta</span>" : "") + "</div>" + "</fieldset>";
E += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + i("camera") + ' Câmera</b></legend><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end">' +
'<label><input type="checkbox" data-rd="expAuto"' + (x.expAuto ? " checked" : "") + "> Exposição automática</label>" +
'<label>' + (x.expAuto ? "Compensação (EV)" : "EV100") + '<br><input type="number" step="0.5" data-rd="' + (x.expAuto ? "comp" : "ev") + '" value="' + (x.expAuto ? x.comp : x.ev) + '" style="width:64px"></label>' +
'<label>Balanço de branco<br><select data-rd="balanco">' + [["auto", "Automático (pelo estilo)"], ["6500", "6500 K (luz do dia)"], ["5000", "5000 K"], ["4000", "4000 K"], ["3000", "3000 K (luz quente)"]].map(function (I) { return '<option value="' + I[0] + '"' + (String(x.balanco) === I[0] ? " selected" : "") + ">" + I[1] + "</option>"; }).join("") + "</select></label>" +
'<label>Curva de tom<br><select data-rd="tom">' + [["agx", "AgX (natural)"], ["aces", "ACES (contraste)"], ["neutro", "Neutra (cor fiel)"]].map(function (I) { return '<option value="' + I[0] + '"' + (x.tom === I[0] ? " selected" : "") + ">" + I[1] + "</option>"; }).join("") + "</select></label>" +
'<label><input type="checkbox" data-rd="dof"' + (x.dof ? " checked" : "") + '> Profundidade de campo (f/<input type="number" data-rd="fStop" value="' + x.fStop + '" step="0.1" min="1" max="22" style="width:46px">, foco no centro da órbita)</label></div>' +
'<div style="margin-top:4px"><label>Câmera <select data-rd="vista"><option value="">a vista 3D atual</option>' + this._vistas().map(function (I) { return '<option value="' + h(I.id) + '"' + (x.vista === I.id ? " selected" : "") + ">Ponto de vista: " + h(I.nome || I.id) + "</option>"; }).join("") + "</select></label></div></fieldset>";
E += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + i("estrela") + ' Qualidade</b></legend><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end">' +
'<label>Qualidade<br><select data-rd="qualidade">' + Object.keys(y.QUALIDADES).map(function (I) { var J = y.QUALIDADES[I]; return '<option value="' + I + '"' + (x.qualidade === I ? " selected" : "") + ">" + h(J.nome) + " — " + J.amostras + " amostras</option>"; }).join("") + "</select></label>" +
'<label>Resolução<br><select data-rd="resolucao">' + Object.keys(y.RESOLUCOES).map(function (I) { return '<option value="' + I + '"' + (x.resolucao === I ? " selected" : "") + ">" + h(y.RESOLUCOES[I].nome) + "</option>"; }).join("") + "</select></label>" +
'<label><input type="checkbox" data-rd="denoise"' + (x.denoise ? " checked" : "") + "> Reduzir ruído</label></div>" +
'<div style="font-size:11.5px;margin-top:4px">' + D.w + " × " + D.h + " px, " + D.amostras + " amostras, " + D.quiques + " quiques de luz." + (D.aviso ? ' <span style="color:#b45309">' + h(D.aviso) + "</span>" : "") + "</div></fieldset>";
var F = y.lista(), G = z.conferencia.filter(function (I) { return !I.casou; }).length;
E += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + i("paleta") + " Materiais (" + z.conferencia.length + ")</b></legend>" +
(G ? '<div style="color:#b45309;margin-bottom:4px">' + i("alerta", 13) + " " + G + " material(is) do modelo não casaram com a biblioteca: ficam como pintura fosca na cor do modelo. Escolha o material certo.</div>" : '<div class="muted" style="margin-bottom:4px;font-size:11.5px">Todos os materiais do modelo casaram. Troque o que não estiver certo — a troca fica gravada nesta obra.</div>') +
'<table class="tbl" data-render="materiais" style="font-size:12px;width:100%"><thead><tr><th>No modelo</th><th>No render</th><th>Peças</th></tr></thead><tbody>';
z.conferencia.forEach(function (I) {
var J = I.fonte === "troca" ? "trocado por você" : (I.fonte === "nome" ? "pelo nome (“" + I.termo + "”)" : (I.fonte === "classe" ? "pela classe " + I.termo : (I.fonte === "transparencia" ? "peça transparente" : (I.fonte === "proprio" ? "textura do objeto" : (I.fonte === "projeto" ? "Materiais do projeto (Gerenciar)" : "não casou")))));
E += '<tr data-rd-linha="' + h(I.chave) + '"' + (I.casou ? "" : ' data-rd-naocasou="1" style="background:rgba(245,158,11,.12)"') + "><td>" + h(I.modelo) + '<div class="muted" style="font-size:10.5px">' + h(J) + "</div></td><td>" +
(I.fixo ? h(I.nome) : '<select data-rd-troca="' + h(I.chave) + '" style="max-width:190px">' + F.map(function (K) { return '<option value="' + K.id + '"' + (K.id === I.id ? " selected" : "") + ">" + h(K.nome) + "</option>"; }).join("") + '<option value="">— automático —</option></select>') +
"</td><td>" + I.pecas + "</td></tr>";
});
E += "</tbody></table></fieldset>";
E += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + i("lampada") + " Luminárias (" + z.luzes.length + ")</b></legend>";
if (z.luzesPendentes && z.luzesPendentes.length) E += '<div class="muted" style="font-size:11.5px;margin-bottom:4px">' + z.luzesPendentes.length + ' luminária(s) sem luz: ' + z.luzesPendentes.slice(0, 4).map(function (I) { return h(I.nome) + ' — ' + h(I.pendente); }).join('; ') + '. Troque o tipo (um com lâmpada do catálogo) em Propriedades.</div>';
if (!z.luzes.length) E += '<div class="muted" style="font-size:11.5px">Nenhuma luminária no modelo. Coloque em Instalações › Luminária (o fluxo e a temperatura de cor ficam nos parâmetros do tipo).</div>';
else {
var H = {}; z.luzes.forEach(function (I) { if (I.circuito) H[I.circuito] = 1; });
E += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px"><button type="button" class="btn sm" data-rd-luzes="1">Ligar todas</button><button type="button" class="btn sm" data-rd-luzes="0">Desligar todas</button>' +
Object.keys(H).map(function (I) { return '<button type="button" class="btn sm" data-rd-circ="' + h(I) + '">Circuito ' + h(I) + "</button>"; }).join("") + "</div>";
E += '<table class="tbl" data-render="luzes" style="font-size:12px;width:100%"><tbody>';
z.luzes.forEach(function (I) {
var J = w.luzLigada(I.id);
E += '<tr><td><label><input type="checkbox" data-rd-luz="' + h(I.id) + '"' + (J ? " checked" : "") + "> " + h(I.nome) + "</label></td><td>" + l(I.fluxo, 0) + " lm" + (I.origemFluxo !== "família" ? '<span class="muted" title="' + h(I.origemFluxo) + '">*</span>' : "") + "</td><td>" + I.K + " K</td><td>" + h(I.tipo) + "</td></tr>";
});
E += "</tbody></table>";
}
E += "</fieldset>";
E += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn primary" data-rd-acao="renderizar">' + i("camera") + " Renderizar</button>" +
'<button type="button" class="btn" data-rd-acao="parar">' + i("fechar") + " Parar</button></div>" +
'<div data-render="progresso" style="font-size:12px"></div></div>';
v.innerHTML = E;
this._ligarPainel(v);
this._pintarProgresso();
},
_vistas: function () { try { var v = this._G || a.Gestao; return v && v._bimVistaDaObra ? v._bimVistaDaObra().filter(function (w) { return w && w.id && w.camera; }) : []; } catch (w) { return []; } },
_aplicarVista: function () {
var v = this.cfg(), w = c(); if (!v.vista || !w || !w.aplicarVista) return Promise.resolve(false);
var x = this._vistas().filter(function (y) { return y.id === v.vista; })[0]; if (!x) return Promise.resolve(false);
try { w.aplicarVista(x); } catch (y) { return Promise.resolve(false); }
return new Promise(function (y) { setTimeout(function () { y(true); }, 600); });
},
luzLigada: function (v) { var w = this.cfg().luzes; return !Object.prototype.hasOwnProperty.call(w, v) || !!w[v]; },
_aparelho: function () {
var v = { memoria: 0, toque: false, telaMax: 0, telaW: 1280, telaH: 720 };
try { v.memoria = +navigator.deviceMemory || 0; } catch (x) {}
try { v.toque = !!(a.matchMedia && a.matchMedia("(pointer: coarse)").matches); } catch (x) {}
try { v.telaMax = Math.max(screen.width || 0, screen.height || 0); } catch (x) {}
var w = c() && c().canvasRect ? c().canvasRect() : null;
if (w && w.width > 10) { v.telaW = Math.round(w.width); v.telaH = Math.round(w.height); }
v.fraco = d() && d().aparelhoFraco ? d().aparelhoFraco(v) : false;
return v;
},
_ligarPainel: function (v) {
var w = this, x = this.cfg();
function y(C, D, E) { x[C] = D; w.salvarCfg(); if (E) w.renderPainel(); }
[].forEach.call(v.querySelectorAll("[data-rd-estilo]"), function (C) { C.onclick = function () { x.estilo = C.getAttribute("data-rd-estilo"); x.hora = ""; y("estilo", x.estilo, true); }; });
[].forEach.call(v.querySelectorAll("[data-rd]"), function (C) {
var D = C.getAttribute("data-rd"); if (D === "sol") return;
C.onchange = function () {
var E = C.type === "checkbox" ? C.checked : C.value;
if (D === "nuvens") E = g(E, 15) / 100;
if (D === "ev" || D === "comp" || D === "fStop") E = g(E, 0);
if (D === "fuso") E = Math.max(-5, Math.min(-2, Math.round(g(E, -3))));
if (D === "chao") { x.chao = E; w.salvarCfg(); w.extrair(); }
y(D, E, D !== "comp" && D !== "ev" && D !== "tom" && D !== "denoise");
var F = w._motor;
if (F && (D === "comp" || D === "ev")) F.definirExposicao(x.expAuto ? null : x.ev, x.expAuto ? x.comp : 0);
if (F && D === "tom") F.definirTom(x.tom);
if (F && D === "denoise") F.definirDenoise(x.denoise);
};
if (D === "nuvens") C.oninput = function () { var E = v.querySelector('[data-rd-txt="nuvens"]'); if (E) E.textContent = C.value + "%"; };
});
[].forEach.call(v.querySelectorAll("[data-rd-troca]"), function (C) { C.onchange = function () { w.trocar(C.getAttribute("data-rd-troca"), C.value); w.extrair(); w.renderPainel(); }; });
[].forEach.call(v.querySelectorAll("[data-rd-luz]"), function (C) { C.onchange = function () { var D = {}; D[C.getAttribute("data-rd-luz")] = C.checked; w.luzes(D); }; });
[].forEach.call(v.querySelectorAll("[data-rd-luzes]"), function (C) { C.onclick = function () { var D = C.getAttribute("data-rd-luzes") === "1", E = {}; (w._ext ? w._ext.luzes : []).forEach(function (F) { E[F.id] = D; }); w.luzes(E); w.renderPainel(); }; });
[].forEach.call(v.querySelectorAll("[data-rd-circ]"), function (C) { C.onclick = function () { var D = C.getAttribute("data-rd-circ"), E = (w._ext ? w._ext.luzes : []).filter(function (H) { return H.circuito === D; }), F = !E.every(function (H) { return w.luzLigada(H.id); }), G = {}; E.forEach(function (H) { G[H.id] = F; }); w.luzes(G); w.renderPainel(); }; });
var z = v.querySelector('[data-rd-acao="renderizar"]'); if (z) z.onclick = function () { w.renderizar(); };
if (z && a.BimRenderVivo && a.BimRenderVivo.ligado()) {
var A = document.createElement("button"); A.type = "button"; A.className = "btn"; A.setAttribute("data-rd-acao", "vivo");
A.innerHTML = i("caminhar") + " Render ao vivo"; A.title = "Andar pelo modelo com a imagem de render (parou a câmera, a foto física assume)";
z.parentNode.insertBefore(A, z.nextSibling); A.onclick = function () { a.BimRenderVivo.abrir(); };
}
var B = v.querySelector('[data-rd-acao="parar"]'); if (B) B.onclick = function () { w.parar(); };
},
luzes: function (v) {
var w = this.cfg(); Object.keys(v || {}).forEach(function (x) { w.luzes[x] = !!v[x]; }); this.salvarCfg();
if (this._motor && this._motor.luzesLigadas) { this._motor.luzesLigadas(v); this._motor.continuar(0); }
return true;
},
_carregarMotor: function () {
if (this._modMotor) return Promise.resolve(this._modMotor);
var v = this, w;
try { w = new URL("js/bimrendermotor.js", document.baseURI).href; } catch (x) { w = "js/bimrendermotor.js"; }
return import(w).then(function (x) { v._modMotor = x; return x; });
},
_aba: function () {
var v = this._G || a.Gestao, w = "render-" + (++this._n), x = "Render " + this._n, y = null;
if (v && v._bimVxCriarTela && v._bimVxEst && v._bimVxAtivar) {
y = v._bimVxCriarTela(w, x);
if (y) { y.classList.add("bim-tela-render"); v._bimVxEst().lista.push({ id: w, nome: x, janela: null, tipo: "render" }); v._bimVxAtivar(w); }
}
if (!y) {
y = document.createElement("div");
y.style.cssText = "position:fixed;inset:6vh 6vw;z-index:9000;background:#111;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)";
document.body.appendChild(y);
}
y.style.position = y.style.position || "relative";
y.innerHTML = '<div data-render="barra" style="position:absolute;left:8px;top:8px;right:8px;z-index:3;display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:12px">' +
'<button type="button" class="btn sm" data-rda="png">' + i("baixar") + ' PNG</button><button type="button" class="btn sm" data-rda="prancha">' + i("prancha") + ' Para a prancha</button>' +
'<button type="button" class="btn sm" data-rda="parar">' + i("fechar") + ' Parar</button><button type="button" class="btn sm" data-rda="mais">+ amostras</button>' +
'<span data-render="estado" style="background:rgba(0,0,0,.6);color:#fff;border-radius:6px;padding:3px 8px"></span></div>' +
'<div data-render="palco" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#1b1d20;overflow:hidden"><canvas data-render="canvas" style="max-width:100%;max-height:100%;object-fit:contain"></canvas></div>';
var z = this;
y.querySelector('[data-rda="png"]').onclick = function () { z.baixarPNG(); };
y.querySelector('[data-rda="prancha"]').onclick = function () { z.paraPrancha(); };
y.querySelector('[data-rda="parar"]').onclick = function () { z.parar(); };
y.querySelector('[data-rda="mais"]').onclick = function () { if (z._motor) z._motor.continuar(Math.max(64, Math.round(z._motor.alvo / 2))); };
this._abaId = w; this._tela = y;
return y;
},
_congelarAnterior: function () {
var v = this._tela, w = this._motor; if (!v || !w || !v.isConnected) return;
try {
var x = document.createElement("img"); x.src = w.imagem(); x.style.cssText = "max-width:100%;max-height:100%;object-fit:contain";
var y = v.querySelector('[data-render="canvas"]'); if (y && y.parentNode) y.parentNode.replaceChild(x, y);
var z = v.querySelector('[data-render="estado"]'); if (z) z.textContent = "Concluído — " + Math.floor(w.pt.samples) + " amostras";
["parar", "mais"].forEach(function (A) { var B = v.querySelector('[data-rda="' + A + '"]'); if (B) B.style.display = "none"; });
} catch (A) {}
},
plano: function () {
var v = this.cfg(), w = b(), x = this._ext, y = this._aparelho(), z = w.planoQualidade(v.qualidade, v.resolucao, y);
var A = this._amb || this.ambiente(), B = v.balanco === "auto" ? w.ESTILOS[v.estilo].balanco : g(v.balanco, 6500), C = w.balancoBranco(B);
var D = JSON.parse(JSON.stringify(x.camera));
if (v.dof && D.alvo) { var E = Math.sqrt(Math.pow(D.alvo[0] - D.pos[0], 2) + Math.pow(D.alvo[1] - D.pos[1], 2) + Math.pow(D.alvo[2] - D.pos[2], 2)); D.dof = { ligado: true, distancia: E, fStop: v.fStop }; }
return { amostras: z.amostras, quiques: z.quiques, w: z.w, h: z.h, tom: v.tom, ev: v.expAuto ? null : v.ev, comp: v.expAuto ? v.comp : 0, wb: [C[0][0], C[0][1], C[0][2], C[1][0], C[1][1], C[1][2], C[2][0], C[2][1], C[2][2]],
denoise: v.denoise, camera: D, qualidade: z.qualidade, aviso: z.aviso, balancoK: B, reduzido: !!z.reduzido, resolucao: z.resolucao };
},
_cenaDe: function (v, w) {
var x = this;
return { grupos: v.grupos, materiais: v.materiais, luzes: v.luzes.map(function (y) { var z = JSON.parse(JSON.stringify(y)); z.ligada = x.luzLigada(y.id); return z; }),
sol: w.sol.lux > 0 ? { direcao: w.sol.direcao, lux: w.sol.lux, cor: w.sol.cor } : null, ceu: { largura: w.ceu.largura, altura: w.ceu.altura, dados: w.ceu.dados }, infra: !!v.infra };
},
aquecer: function () {
var v = this;
if (this._aquecendo || this._motor || !this._ext || this._aparelho().fraco) return Promise.resolve(false);
this._aquecendo = true;
return this._carregarMotor().then(function (w) {
if (!w.suportado().ok || v._motor) return false;
var x = document.createElement("canvas"); x.setAttribute("data-render", "canvas"); x.style.cssText = "max-width:100%;max-height:100%;object-fit:contain";
v._motor = new w.MotorRender(x);
v._amb = v.ambiente();
return v._motor.preparar(v._cenaDe(v._ext, v._amb)).then(function () { if (!v._motor.ativo && !v._renderPedido) v._motor.aquecer(v.plano()); return true; });
})["catch"](function () { return false; }).then(function (w) { v._aquecendo = false; return w; });
},
renderizar: function (v) {
var w = this, x = v || {};
this._renderPedido = true;
return b().carregar().then(function () { return w._aplicarVista(); }).then(function () {
var y = w.extrair();
if (!y || (!y.grupos.length && !y.infra )) { j("Não há o que renderizar: abra ou modele algo primeiro.", "aviso"); return null; }
w._amb = w.ambiente();
return w._carregarMotor().then(function (z) {
var A = z.suportado();
if (!A.ok) { j("O render físico não roda neste aparelho: " + A.motivo + " Abra a obra no computador.", "erro", 8000); return null; }
var B = w.plano();
if (x.amostras) B.amostras = x.amostras;
if (x.w && x.h) { B.w = x.w; B.h = x.h; }
if (x.ev != null) { B.ev = x.ev; B.comp = 0; }
if (x.denoise != null) B.denoise = !!x.denoise;
if (x.luzes) { var C = w.cfg(); Object.keys(x.luzes).forEach(function (I) { C.luzes[I] = !!x.luzes[I]; }); }
w._congelarAnterior();
var D = w._aba(), E = D.querySelector('[data-render="canvas"]');
if (!w._motor) w._motor = new z.MotorRender(E);
else { var F = w._motor.canvas; E.parentNode.replaceChild(F, E); }
var G = w._cenaDe(y, w._amb);
var H = performance.now();
w._prog = { amostras: 0, alvo: B.amostras, ativo: true, pronto: false, compilando: true, ev: B.ev == null ? 12 : B.ev, evAuto: B.ev == null };
w._plano = B; w._pintarProgresso();
return w._motor.preparar(G).then(function (I) {
w._cena = { info: I, ms: Math.round(performance.now() - H), plano: B };
w._motor.iniciar(B, function (J) { w._prog = J; w._pintarProgresso(); });
k("Render: " + I.triangulos.toLocaleString("pt-BR") + " triângulos, " + y.materiais.length + " materiais, " + y.luzes.length + " luminária(s)." + (I.texturasFalharam ? " " + I.texturasFalharam + " textura(s) não carregaram: ficou a cor do material." : "") + " " + (B.aviso || ""));
return w._cena;
});
});
})["catch"](function (y) { j("O render falhou: " + (y && y.message || y), "erro", 8000); try { console.error(y); } catch (z) {} return null; });
},
parar: function () { if (this._motor) this._motor.parar(); this._pintarProgresso(); },
estado: function () { var v = this._prog; return v ? { amostras: v.amostras, alvo: v.alvo, pronto: !!v.pronto, ativo: !!v.ativo, compilando: !!v.compilando, msPorAmostra: v.msPorAmostra, ev: v.ev } : { amostras: 0, alvo: 0, pronto: false, ativo: false }; },
_pintarProgresso: function () {
var v = this._prog, w = b(), x;
if (!v) x = "";
else if (v.amostras < 1) x = "Preparando o motor de render nesta placa de vídeo… (na primeira vez em cada sessão pode levar de 1 a 2 minutos; depois as amostras vêm rápido)";
else { var y = w.estimativa(v.msPorAmostra, v.amostras, v.alvo); x = (v.pronto ? "Pronto: " : (v.ativo ? "" : "Parado: ")) + v.amostras + " de " + v.alvo + " amostras" + (v.pronto ? "" : " · " + y.texto) + " · EV100 " + (Math.round(v.ev * 10) / 10).toLocaleString("pt-BR") + (v.evAuto ? " (automática)" : ""); }
var z = document.querySelector('#bim-render-corpo [data-render="progresso"]');
if (z) z.innerHTML = v ? '<div style="height:6px;background:rgba(127,127,127,.25);border-radius:3px;overflow:hidden;margin-bottom:4px"><div style="height:100%;width:' + Math.round(100 * Math.min(1, v.amostras / Math.max(1, v.alvo))) + '%;background:#2FBF71"></div></div>' + h(x) : "";
var A = this._tela && this._tela.querySelector('[data-render="estado"]'); if (A) A.textContent = x;
},
imagemAtual: function () {
var v = this._motor; if (!v || !v.pt || !v.pt.samples) return null;
return { dataUrl: v.imagem("image/png"), largura: v.canvas.width, altura: v.canvas.height, amostras: Math.floor(v.pt.samples), pronto: v.pt.samples >= v.alvo, descritivo: this.descritivo() };
},
descritivo: function () {
var v = this._ext || this.extrair(), w = this._amb || this.ambiente(), x = this.cfg(), y = this._plano || this.plano(), z = this._motor, A = this;
var B = ""; try { var C = a.Store && a.Auth ? a.Store.obter(a.Auth.empresaId(), "obras", this.obraKey()) : null; B = (C && C.nome) || ""; } catch (D) {}
return b().descritivo({
obra: B, estilo: x.estilo, data: x.data, hora: w.hora, fuso: w.fuso, local: { lat: w.local.lat, lon: w.local.lon, fonte: w.local.fonte, norte: w.local.norte },
sol: { elevacao: w.sol.elevacao, azimute: w.sol.azimute, lux: w.sol.lux }, nuvens: x.nuvens, ev: z ? z.evEfetivo() : (x.expAuto ? null : x.ev), balanco: y.balancoK, tom: x.tom,
camera: { tipo: y.camera.tipo, fov: y.camera.fov, posicao: y.camera.pos.map(function (D, E) { return Math.round((D + v.origem[E]) * 1000) / 1000; }), alvo: y.camera.alvo ? y.camera.alvo.map(function (D, E) { return Math.round((D + v.origem[E]) * 1000) / 1000; }) : null, dof: !!(y.camera.dof && y.camera.dof.ligado) },
plano: y, amostras: z ? Math.floor(z.pt.samples) : 0, materiais: v.conferencia,
luzes: v.luzes.map(function (D) { return { id: D.id, nome: D.nome, tipo: D.tipo, fluxo: D.fluxo, K: D.K, circuito: D.circuito, ligada: A.luzLigada(D.id) }; })
});
},
_nomeArquivo: function () { var v = new Date(); return "render-" + this.obraKey().replace(/[^a-z0-9_-]+/gi, "") + "-" + v.getFullYear() + ("0" + (v.getMonth() + 1)).slice(-2) + ("0" + v.getDate()).slice(-2) + "-" + ("0" + v.getHours()).slice(-2) + ("0" + v.getMinutes()).slice(-2) + ".png"; },
baixarPNG: function () {
var v = this.imagemAtual(); if (!v) { j("Ainda não há render para salvar.", "aviso"); return false; }
var w = document.createElement("a"); w.href = v.dataUrl; w.download = this._nomeArquivo(); document.body.appendChild(w); w.click(); setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 0);
return true;
},
paraPrancha: function () {
var v = this.imagemAtual(), w = a.Prancha, x = this;
if (!v) { j("Ainda não há render para levar à prancha.", "aviso"); return Promise.resolve(false); }
if (!w || !a.Idb || !a.Store || !a.Auth) { j("O módulo de pranchas não carregou nesta tela.", "erro"); return Promise.resolve(false); }
var y = "render:" + this.obraKey() + ":" + Date.now();
return a.Idb.set(y, v.dataUrl).then(function () {
var z = a.Auth.empresaId(), A = (a.Store.listar(z, "bim_pranchas") || []).filter(function (J) { return J && String(J.obraId || "") === x.obraKey() && J.origem === "render"; });
var B = A[0] || { nome: "Renders", formato: "A3", orientacao: "paisagem", origem: "render", obraId: x.obraKey(), criadoEm: new Date().toISOString(), folhas: [], carimbo: {} };
var C = w.geometria(B.formato || "A3", B.orientacao || "paisagem"), D = C.area, E = v.largura / v.altura, F = D.w, G = F / E;
if (G > D.h - 12) { G = D.h - 12; F = G * E; }
var H = { tipo: "imagem", chave: y, x: Math.round(D.x + (D.w - F) / 2), y: Math.round(D.y + 4), w: Math.round(F), h: Math.round(G), titulo: "Render — " + new Date().toLocaleDateString("pt-BR"), subtitulo: v.amostras + " amostras" };
B.folhas = (B.folhas || []).concat([{ id: "f" + ((B.folhas || []).length + 1), conteudo: "Render", blocos: [H] }]);
if (!B.id) delete B.id;
var I = a.Store.salvar(z, "bim_pranchas", B);
j(I ? "Render na prancha “Renders” (folha " + B.folhas.length + "). Abra em Detalhar › Pranchas do projeto." : "Não consegui salvar a prancha.", I ? "ok" : "erro");
return !!I;
});
},
pixel: function (v, w) { return this._motor ? this._motor.pixel(v, w) : null; },
radiancia: function (v, w, x) { return this._motor ? this._motor.radiancia(v, w, x) : null; },
projetar: function (v, w, x) {
var y = this._ext, z = this._plano; if (!y || !z) return null;
var A = z.camera, B = y.origem, C = [v - B[0] - A.pos[0], w - B[1] - A.pos[1], x - B[2] - A.pos[2]];
var D = A.quat, E = -D[0], F = -D[1], G = -D[2], H = D[3];
var I = 2 * (F * C[2] - G * C[1]), J = 2 * (G * C[0] - E * C[2]), K = 2 * (E * C[1] - F * C[0]);
var L = C[0] + H * I + (F * K - G * J), M = C[1] + H * J + (G * I - E * K), N = C[2] + H * K + (E * J - F * I);
if (N >= 0) return null;
var O = 1 / Math.tan(A.fov * Math.PI / 360), P = z.w / z.h;
return { x: 0.5 + 0.5 * (L * O / P) / -N, y: 0.5 - 0.5 * (M * O) / -N };
}
};
a.BimRender = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
