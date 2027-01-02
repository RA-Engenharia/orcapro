/*RA:d2b45732c4dbbe7ea34d82517634494e:8411dba24196cdf613bc5b9d62b40d5c*/
(function (a) {
"use strict";
function b() { return a.RenderMat; }
function c() { return a.BIM; }
function d() { return a.BimTextura; }
function e(w) { var x = a.BimVeio, y = w && w.textura; return !x || !y ? null : y.tipo === "rejunte" ? { fibra: "", soPeca: false, junta: true } : y.slug ? x.tipoDe(y.slug) : null; }
function f(w) { return Object.prototype.toString.call(w) === "[object Array]" ? w : []; }
function g(w) { return w == null ? "" : String(w); }
function h(w, x) { if (w == null || w === "") return x; var y = Number(String(w).replace(",", ".")); return isFinite(y) ? y : x; }
function i(w) { return g(w).replace(/[&<>"']/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[x]; }); }
function j(w, x) { try { return a.Icones && a.Icones.get ? a.Icones.get(w, x || 15) : ""; } catch (y) { return ""; } }
function k(w, x, y) { try { if (a.UI && a.UI.toast) a.UI.toast(w, x || "info", y); } catch (z) {} }
function l(w) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(w); } catch (x) {} }
function m(w, x) { return (Math.round(h(w, 0) * Math.pow(10, x || 0)) / Math.pow(10, x || 0)).toLocaleString("pt-BR"); }
function n() { var w = new Date(); return w.getFullYear() + "-" + ("0" + (w.getMonth() + 1)).slice(-2) + "-" + ("0" + w.getDate()).slice(-2); }
var o = "orcapro:bim:render-cfg:", p = "orcapro:bim:render-materiais:";
var q = { IFCSPACE: 1, IFCOPENINGELEMENT: 1, IFCANNOTATION: 1, IFCGRID: 1, IFCVIRTUALELEMENT: 1, IFCZONE: 1 };
var r = { lat: -15.7939, lon: -47.8828 };
function s(w, x) { this.T = w; this.a = new w(Math.max(x || 0, 4096)); this.n = 0; }
s.prototype.reservar = function (w) { if (this.n + w <= this.a.length) return; var x = new this.T(Math.max(this.a.length * 2, this.n + w)); x.set(this.a.subarray(0, this.n)); this.a = x; };
s.prototype.final = function () { return this.a.slice(0, this.n); };
function t(w) {
var x = w[0], y = w[4], z = w[8], A = w[1], B = w[5], C = w[9], D = w[2], E = w[6], F = w[10];
var G = B * F - C * E, H = -(A * F - C * D), I = A * E - B * D, J = x * G + y * H + z * I;
if (Math.abs(J) < 1e-12) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
var K = 1 / J;
return [G * K, H * K, I * K, -(y * F - z * E) * K, (x * F - z * D) * K, -(x * E - y * D) * K, (y * C - z * B) * K, -(x * C - z * A) * K, (x * B - y * A) * K];
}
function u(w) {
this.o = w; this.grupos = {}; this.ordem = []; this.materiais = []; this.pecas = []; this.luzesIfc = {}; this.tri = 0; this.semUv = 0;
this.min = [Infinity, Infinity, Infinity]; this.max = [-Infinity, -Infinity, -Infinity]; this.yParede = Infinity; this.terreno = false; this.aguas = []; this.piscinas = {};
}
u.prototype.grupo = function (w, x) {
var y = this.grupos[w];
if (!y) { y = this.grupos[w] = { mat: this.materiais.length, pos: new s(Float32Array), nor: new s(Float32Array), uv: new s(Float32Array), idx: new s(Uint32Array), nv: 0, tipo: e(x) }; if (x && x.vertice) y.cor = new s(Float32Array); this.materiais.push(x); this.ordem.push(w); }
return y;
};
u.prototype.malha = function (w, x, y) {
var z = w.geometry, A = z && z.attributes && z.attributes.position; if (!A) return 0;
var B = z.attributes.normal, C = z.index, D = y ? z.attributes.uv : null, E = z.attributes.color, F = y && y.length === 2 ? y : [1, 1];
var G = w.matrixWorld.elements, H = t(G), I = this.o, J = A.count;
var K = new Float64Array(J * 3), L = new Float32Array(J * 3), M = new Float32Array(J * 2), N = d(), O = [0, 0], P = {};
for (var Q = 0; Q < J; Q++) {
var R = A.getX(Q), S = A.getY(Q), T = A.getZ(Q);
var U = G[0] * R + G[4] * S + G[8] * T + G[12] - I[0], V = G[1] * R + G[5] * S + G[9] * T + G[13] - I[1], W = G[2] * R + G[6] * S + G[10] * T + G[14] - I[2];
K[Q * 3] = U; K[Q * 3 + 1] = V; K[Q * 3 + 2] = W;
var X = B ? B.getX(Q) : 0, Y = B ? B.getY(Q) : 1, Z = B ? B.getZ(Q) : 0;
var _ = H[0] * X + H[1] * Y + H[2] * Z, $ = H[3] * X + H[4] * Y + H[5] * Z, aa = H[6] * X + H[7] * Y + H[8] * Z, ba = Math.sqrt(_ * _ + $ * $ + aa * aa) || 1;
L[Q * 3] = _ / ba; L[Q * 3 + 1] = $ / ba; L[Q * 3 + 2] = aa / ba;
if (D) { M[Q * 2] = D.getX(Q) * F[0]; M[Q * 2 + 1] = D.getY(Q) * F[1]; }
else if (N && N.uvPlanar) { N.uvPlanar(U, V, W, _ / ba, $ / ba, aa / ba, 1, 1, O, 0); M[Q * 2] = O[0]; M[Q * 2 + 1] = O[1]; }
else { M[Q * 2] = U; M[Q * 2 + 1] = W; this.semUv++; }
}
var ca = C ? C.count / 3 : J / 3, da = 0;
function ea(ua) { return C ? C.getX(ua) : ua; }
for (var fa = 0; fa < ca; fa++) {
var ga = ea(fa * 3), ha = ea(fa * 3 + 1), ia = ea(fa * 3 + 2);
var ja = x(L, ga, ha, ia); if (!ja) continue;
if (!ja.__m || ja.__m !== w.uuid) { ja.__m = w.uuid; ja.__mapa = {}; }
var ka = ja.__mapa, la = [ga, ha, ia], ma = M;
if (!D && ja.tipo && !A.isInterleavedBufferAttribute && !(B && (B.isInterleavedBufferAttribute || B.normalized))) { var na = ja.tipo.fibra + ja.tipo.soPeca + ja.tipo.junta; ma = P[na] || (P[na] = a.BimVeio.uv(A.array, B ? B.array : null, C ? C.array : null, G, { tipo: ja.tipo, escala: 1, asp: 1 }, I, { superficie: a.BimVeio.ehSuperficie(w.userData) })); }
for (var oa = 0; oa < 3; oa++) {
var pa = la[oa], qa = ka[pa];
if (qa == null) {
qa = ka[pa] = ja.nv++;
ja.pos.reservar(3); ja.nor.reservar(3); ja.uv.reservar(2);
ja.pos.a[ja.pos.n++] = K[pa * 3]; ja.pos.a[ja.pos.n++] = K[pa * 3 + 1]; ja.pos.a[ja.pos.n++] = K[pa * 3 + 2];
ja.nor.a[ja.nor.n++] = L[pa * 3]; ja.nor.a[ja.nor.n++] = L[pa * 3 + 1]; ja.nor.a[ja.nor.n++] = L[pa * 3 + 2];
ja.uv.a[ja.uv.n++] = ma[pa * 2]; ja.uv.a[ja.uv.n++] = ma[pa * 2 + 1];
if (ja.cor) { ja.cor.reservar(3); ja.cor.a[ja.cor.n++] = E ? E.getX(pa) : 1; ja.cor.a[ja.cor.n++] = E ? E.getY(pa) : 1; ja.cor.a[ja.cor.n++] = E ? E.getZ(pa) : 1; }
}
ja.idx.reservar(1); ja.idx.a[ja.idx.n++] = qa;
}
da++;
}
this.tri += da;
if (da) for (var ra = 0; ra < J; ra++) for (var sa = 0; sa < 3; sa++) { var ta = K[ra * 3 + sa]; if (ta < this.min[sa]) this.min[sa] = ta; if (ta > this.max[sa]) this.max[sa] = ta; if (sa === 1 && this._parede && ta < this.yParede) this.yParede = ta; }
return da;
};
u.prototype.caixa = function (w) {
var x = w.geometry, y = x && x.attributes && x.attributes.position, z = w.matrixWorld.elements, A = this.o;
var B = [Infinity, Infinity, Infinity], C = [-Infinity, -Infinity, -Infinity];
for (var D = 0; y && D < y.count; D++) {
var E = y.getX(D), F = y.getY(D), G = y.getZ(D), H = [z[0] * E + z[4] * F + z[8] * G + z[12] - A[0], z[1] * E + z[5] * F + z[9] * G + z[13] - A[1], z[2] * E + z[6] * F + z[10] * G + z[14] - A[2]];
for (var I = 0; I < 3; I++) { if (H[I] < B[I]) B[I] = H[I]; if (H[I] > C[I]) C[I] = H[I]; }
}
return { min: B, max: C };
};
u.prototype.final = function () {
var w = this;
return this.ordem.map(function (x) { var y = w.grupos[x]; return { mat: y.mat, pos: y.pos.final(), nor: y.nor.final(), uv: y.uv.final(), idx: y.idx.final(), cor: y.cor ? y.cor.final() : null, cortina: !!y.cortina , chao: !!y.chao }; })
.filter(function (x) { return x.idx.length >= 3; });
};
var v = {
_G: null, _cfg: null, _motor: null, _modMotor: null, _ultima: null, _n: 0, _ext: null, _cena: null, _abaId: null, _prog: null,
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && b()); } catch (w) { return false; } },
registrar: function (w, x) {
this._G = x || this._G;
var y = a.BimRibbon, z = this;
if (!this.ativo() || !y || !w) return false;
y.acrescentar("vista", "Vista", "Apresentação", [
{ id: "render-fisico", rotulo: "Render", icone: "camera", grande: true, dica: "Render fotorrealista calculado a partir do modelo (simulação da luz): reconhece os materiais (vidro, porcelanato, madeira, pintura…), as luminárias e o sol pela data, hora e local da obra. Confira os materiais, escolha a qualidade e renderize; o resultado abre numa aba, sai em PNG e vai para a prancha." }
]);
w["render-fisico"] = function () { z.abrir(); return true; };
return true;
},
obraKey: function () { try { return String((a.Gestao && a.Gestao._bimSel) || (c() && c().obraAtual && c().obraAtual()) || "geral"); } catch (w) { return "geral"; } },
_ler: function (w, x) { try { var y = JSON.parse(a.localStorage.getItem(w) || "null"); return y && typeof y === "object" ? y : x; } catch (z) { return x; } },
_gravar: function (w, x) { try { a.localStorage.setItem(w, JSON.stringify(x)); } catch (y) {} },
cfg: function () {
var w = o + this.obraKey();
if (!this._cfg || this._cfg._k !== w) {
var x = this._ler(w, {});
this._cfg = {
_k: w, estilo: b().ESTILOS[x.estilo] ? x.estilo : "dia", data: /^\d{4}-\d{2}-\d{2}$/.test(x.data || "") ? x.data : n(), hora: x.hora || "",
nuvens: h(x.nuvens, 0.15), expAuto: x.expAuto !== false, ev: h(x.ev, 12), comp: h(x.comp, 0), balanco: x.balanco == null ? "auto" : x.balanco,
tom: x.tom === "aces" || x.tom === "neutro" ? x.tom : "agx", qualidade: b().QUALIDADES[x.qualidade] ? x.qualidade : "padrao", resolucao: b().RESOLUCOES[x.resolucao] ? x.resolucao : "tela",
denoise: x.denoise !== false, chao: x.chao || "grama", vista: x.vista || "", dof: !!x.dof, fStop: h(x.fStop, 5.6), fuso: x.fuso == null ? null : h(x.fuso, -3), luzes: x.luzes && typeof x.luzes === "object" ? x.luzes : {}
};
}
return this._cfg;
},
salvarCfg: function () { var w = this.cfg(), x = {}; Object.keys(w).forEach(function (y) { if (y !== "_k") x[y] = w[y]; }); this._gravar(w._k, x); },
trocas: function () { return this._ler(p + this.obraKey(), {}); },
trocar: function (w, x) {
var y = this.trocas();
if (x) y[w] = x; else delete y[w];
this._gravar(p + this.obraKey(), y);
this._ext = null;
},
local: function () {
var w = c(), x = null, y = null;
try { x = w && w.editarEstado ? w.editarEstado() : null; y = x && x.estado && x.estado.terreno && x.estado.terreno.implantacao; } catch (B) {}
if (y && isFinite(+y.lat) && isFinite(+y.lon) && y.lat !== "" && y.lon !== "" && y.lat != null) return { lat: +y.lat, lon: +y.lon, norte: h(y.anguloNorte, 0), fonte: "implantação do projeto" };
try { var z = a.InfCena && a.InfCena.localGeo ? a.InfCena.localGeo() : null; if (z) return z; } catch (B) {}
try { var A = a.BimTerrenoUI && a.BimTerrenoUI.localObra ? a.BimTerrenoUI.localObra() : null; if (A) return { lat: +A.lat, lon: +A.lon, norte: h(A.anguloNorte, 0), fonte: "local da obra (Içamento)" }; } catch (B) {}
return { lat: r.lat, lon: r.lon, norte: 0, fonte: "PRESUMIDO (Brasília): a obra não tem local marcado", presumido: true };
},
fuso: function (w) { var x = this.cfg(); if (x.fuso != null) return x.fuso; return Math.max(-5, Math.min(-2, Math.round(w.lon / 15))); },
horaEfetiva: function (w) { var x = this.cfg(); return x.hora || b().horaDoEstilo(x.estilo, { lat: w.lat, lon: w.lon, data: x.data, fuso: this.fuso(w) }); },
ambiente: function () {
var w = this.cfg(), x = this.local(), y = b(), z = this.horaEfetiva(x), A = this.fuso(x);
var B = y.sol({ lat: x.lat, lon: x.lon, data: w.data, hora: z, fuso: A, norte: x.norte }) || { elevacao: 45, azimute: 0, direcao: [0, 0.7071, -0.7071] };
var C = y.iluminanciaSolar(B.elevacao, w.nuvens), D = y.corSolar(B.elevacao);
var E = y.ceu({ largura: 256, altura: 128, elevacao: B.elevacao, solDir: B.direcao, nuvens: w.nuvens });
return { local: x, hora: z, fuso: A, sol: { elevacao: B.elevacao, azimute: B.azimute, direcao: B.direcao, lux: C, cor: D.cor, K: D.K }, ceu: E };
},
_estadoEditor: function () { try { var w = c().editarEstado(); return w ? w.estado : null; } catch (x) { return null; } },
_facesParede: function (w) {
var x = {}, y = this._nomesProjeto(w);
f(w && w.caixas).forEach(function (z) {
if (!z || z.tipo !== "parede") return;
var A = { fora: "", dentro: "" }, B = z.tipoParede && f(z.tipoParede.camadas);
if (B && B.length) {
var C = B.filter(function (E) { return E.face === "fora"; }), D = B.filter(function (E) { return E.face === "dentro"; });
if (C.length) A.fora = g(C[0].material || C[0].rotulo || C[0].servico);
if (D.length) A.dentro = g(D[D.length - 1].material || D[D.length - 1].rotulo || D[D.length - 1].servico);
}
if (y[z.id]) { A.fora = y[z.id]; A.dentro = y[z.id]; }
x[z.id] = { fora: A.fora, dentro: A.dentro, rotY: h(z.rotY, 0), inv: !!z.inverterFaces };
});
f(w && w.ambientes).forEach(function (z) {
var A = g(z && z.acabParede).trim(); if (!A || !z.calc) return;
f(z.calc.lados).forEach(function (B) { var C = B && B.fonte; if (C && C.tipo === "parede" && x[C.id] && (C.face === "fora" || C.face === "dentro")) x[C.id][C.face] = A; });
});
return x;
},
_materiaisEditor: function (w) {
var x = {}, y = this._nomesProjeto(w);
Object.keys(w || {}).forEach(function (z) { var A = w[z]; if (!f(A).length) return; A.forEach(function (B) { if (B && B.id != null && typeof B.material === "string" && B.material.trim()) x[B.id] = B.material.trim(); }); });
Object.keys(y).forEach(function (z) { x[z] = y[z]; });
return x;
},
_nomesProjeto: function (w) { try { var x = a.BimMateriaisUI; return x && x.ativo() && x.nomesDasPecas ? x.nomesDasPecas(w) : {}; } catch (y) { return {}; } },
_projeto: function (w) { try { var x = a.BimMateriaisUI; return w && x && x.ativo() && x.renderDe ? x.renderDe(w) : null; } catch (y) { return null; } },
_peca: function (w, x, y, z) {
var A = w.userData.matOrig || w.material, B = [], C = y[w.userData.expressID];
if (w.userData.agua) B.push(g(A && A.userData && A.userData.nomeMaterial) || "Água");
if (x.mid === "edit" && z && z[w.userData.expressID]) B.push(z[w.userData.expressID]);
f(C && C.materiais).forEach(function (F) { var G = g(F && F.n).trim(); if (G && B.indexOf(G) < 0) B.push(G); });
var D = A && A.userData && A.userData.nomeMaterial; if (D && B.indexOf(D) < 0) B.push(D);
var E = A && A.userData && A.userData.rgba;
return { materiais: B, ifc: g(w.userData.tipo).toUpperCase(), alfa: A && A.transparent ? h(A.opacity, 1) : (E ? h(E[3], 1) : 1), cor: E && x.mid !== "edit" ? [E[0], E[1], E[2]] : null, cortina: this._cortinaMovel(C) };
},
_cortinaMovel: function (w) {
var x = w && w.familia; if (!x || !/cortina/i.test(String(x.famId || ""))) return false;
return !/persiana|rolo|romana/i.test(String(x.tipoId || "") + " " + String((w && w.nome) || ""));
},
_params: function (w, x, y) {
var z = b(), A = this._projeto(y) || z.parametros(w, { cor: x && x.cor, nome: y });
if (!A) return null;
A.espessuraVolume = A.id === "agua" ? A.espessura : 0;
var B = A.textura, C = d();
if (B && B.tipo === "cc0") {
var D = C && C.BIB && C.BIB[B.slug];
if (D) { B.arquivos = C.arquivos(B.slug, false); B.escala = D.m * (B.escalaProjeto > 0 ? B.escalaProjeto : 1); B.asp = D.asp || 1; var E = z.material(w); B.tinta = A.projeto || (E && (E.corDoModelo !== "nunca" || E.tintaBiblioteca)) ? C.tinta(A.corSrgb, B.slug) : [1, 1, 1];
B.alvoSrgb = A.corSrgb.slice(); B.mediaSrgb = D.media.slice(); B.natural = !!D.natural; B.metal = D.metal || 0;
var F = B.tinta;
if (F && !(F[0] === 1 && F[1] === 1 && F[2] === 1)) {
var G = C._lin, H = [0, 1, 2].map(function (K) { return G(A.corSrgb[K]) / Math.max(G(D.media[K]), 0.002); });
if (H.some(function (K) { return K < 0.2 || K > 5; })) {
var I = Math.max(0.2126 * G(D.media[0]) + 0.7152 * G(D.media[1]) + 0.0722 * G(D.media[2]), 0.002);
B.tinta = [0, 1, 2].map(function (K) { return Math.min(8, Math.max(0.004, G(A.corSrgb[K]) / I)); });
}
} }
else A.textura = null;
} else if (B && B.tipo === "rejunte") {
var J = [B.peca[0], B.peca[1], B.junta, A.corSrgb.map(function (K) { return K.toFixed(2); }).join(","), A.rugosidade].join("|");
this._rej = this._rej || {};
if (!this._rej[J]) this._rej[J] = z.rejunte({ peca: B.peca, junta: B.junta, corJunta: B.corJunta, corPeca: A.corSrgb, rugosidade: A.rugosidade, rugJunta: B.rugJunta, variacao: B.variacao, tamanho: 1024 });
B.mapas = this._rej[J];
}
return A;
},
_luzesFamilias: function (w, x, y, z, A, B) {
var C = this;
f(x && x.familias).forEach(function (D) {
var E = w.familiaCategoria ? w.familiaCategoria(D.famId) : null; if (E !== "luminaria") return;
var F = w.familiaAvaliar ? w.familiaAvaliar(D.famId, D.tipoId, D.inst) : null; if (!F || !F.valores) return;
var G = a.FamiliasRA && a.FamiliasRA.obter ? a.FamiliasRA.obter(D.famId, true) : null;
if (a.FamiliasLuz && a.FamiliasLuz.ehLuz(F.valores)) {
var H = (G ? G.nome : "Luminária") + (F.tipo ? " — " + F.tipo.nome : "") + " (" + D.id + ")";
var I = a.FamiliasLuz.luzes(F.valores, { x: D.x - y[0], y: D.y - y[1], z: D.z - y[2], rotY: D.rotY }, { id: "edit:" + D.id, nome: H }, z);
I.luzes.forEach(function (K) { K.famInst = D.id; A.push(K); });
if (I.pendente) B.push({ id: D.id, nome: H, pendente: I.pendente });
return;
}
var J = z.luzDaLuminaria(F.valores, { x: D.x - y[0], y: D.y - y[1], z: D.z - y[2], rotY: D.rotY }, { id: "edit:" + D.id, nome: (G ? G.nome : "Luminária") + (F.tipo ? " — " + F.tipo.nome : "") + " (" + D.id + ")" });
if (F.valores.Altura_montagem == null) J = C._luzNaPeca(J, D, F.valores, G ? G.nome : "", y, z);
A.push(J);
});
},
_luzNaPeca: function (w, x, y, z, A, B) {
var C = c(), D = C && C.renderFonte ? C.renderFonte() : null, E = String(x.id), F = Infinity, G = -Infinity; if (!D || !D.scene) return w;
D.scene.traverse(function (J) {
var K = J.isMesh && J.geometry && J.userData, L = K && K.expressID != null ? String(K.expressID) : ""; if (!L || L.indexOf(E) !== 0 || /[A-Za-z0-9]/.test(L.charAt(E.length))) return;
if (!J.geometry.boundingBox) J.geometry.computeBoundingBox(); var M = J.geometry.boundingBox, N = J.matrixWorld.elements, O;
for (O = 0; O < 8; O++) { var P = N[1] * (O & 1 ? M.max.x : M.min.x) + N[5] * (O & 2 ? M.max.y : M.min.y) + N[9] * (O & 4 ? M.max.z : M.min.z) + N[13] - A[1]; if (P < F) F = P; if (P > G) G = P; }
});
if (!(G >= F) || (w.posicao[1] > F - 0.35 && w.posicao[1] < G + 0.35)) return w;
var H = {}; Object.keys(y).forEach(function (J) { H[J] = y[J]; }); H.Tipo_luz = "pendente"; H.Altura_montagem = 0;
var I = B.luzDaLuminaria(H, { x: w.posicao[0], y: 0, z: w.posicao[2], rotY: w.rotY }, { id: w.id, nome: w.nome, circuito: w.circuito });
I.posicao = [w.posicao[0], /pendente|plafon|trilho/i.test(z) ? F - 0.02 : G - F > 0.3 ? G - 0.12 : (F + G) / 2, w.posicao[2]];
return I;
},
luzesDaCena: function () {
var w = c(), x = b(), y = [], z = this; if (!w || !x || !x.luzDaLuminaria) return y;
this._luzesFamilias(w, this._estadoEditor(), [0, 0, 0], x, y, []);
return y.filter(function (A) { return z.luzLigada(A.id); });
},
extrair: function (w) {
var x = (w && w.poses) || null;
var y = c(), z = y && y.renderFonte ? y.renderFonte() : null, A = b(), B = this;
if (!z || !A || !A.biblioteca()) return null;
try { if (z.modelRoot) z.modelRoot.updateMatrixWorld(true); } catch (ga) {}
var C = z.origem ? [z.origem[0], z.origem[1], z.origem[2]] : null;
if (!C) { var D = [0, 0, 0], E = 0; z.modelos.forEach(function (ga) { ga.grupo.children.forEach(function (ha) { if (ha.isMesh) { var ia = ha.matrixWorld.elements; D[0] += ia[12]; D[1] += ia[13]; D[2] += ia[14]; E++; } }); }); C = E ? D.map(function (ga) { return Math.round(ga / E); }) : [0, 0, 0]; }
var F = new u(C), G = this.trocas(), H = this._estadoEditor(), I = this._facesParede(H), J = this._materiaisEditor(H), K = [], L = [], M = {}, N = [];
var O = {};
function P(ga, ha, ia, ja) {
var ka = B._params(ga, ha, ia); if (!ka) return null;
var la = ga + "|" + A.srgbParaHex(ka.corSrgb) + "|" + (ka.textura && ka.textura.tipo === "rejunte" ? ka.textura.peca.join("x") : "") + (ka.projeto ? "|proj:" + ka.projeto : "") + (ja || "");
O[la] = 1;
return F.grupo(la, ka);
}
function Q(ga, ha) {
var ia = { materiais: ha ? [ha] : ga.materiais, ifc: ga.ifc, alfa: ga.alfa, cor: ga.cor, n: 1 };
var ja = A.mapear(ia, G); K.push(ia);
return { id: ja.id, nome: ha || (ia.materiais[0] || "") };
}
var R = false; try { R = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (ga) {}
z.modelos.forEach(function (ga) {
if (ga.visivel === false || !ga.grupo || ga.grupo.visible === false) return;
var ha = {}; f(ga.elementos).forEach(function (ia) { ha[ia.id] = ia; });
ga.grupo.children.forEach(function (ia) {
if (!ia.isMesh || ia.userData.expressID == null || ia.visible === false || ia.userData.marcador || ia.userData.desconexao) return;
if (x && x[ia.uuid]) ia = { isMesh: true, geometry: ia.geometry, material: ia.material, userData: ia.userData, uuid: ia.uuid, matrixWorld: { elements: x[ia.uuid] } };
var ja = g(ia.userData.tipo).toUpperCase(); if (q[ja]) return;
if (R && ga.mid === "edit" && (ja === "IFCGEOGRAPHICELEMENT" || ja === "IFCSITE")) return;
var ka = ia.userData.matOrig || ia.material;
if (!ka || !(ka.isMeshStandardMaterial || ka.isMeshPhysicalMaterial || ka.isMeshLambertMaterial || ka.isMeshPhongMaterial)) return;
var la = B._peca(ia, ga, ha, J);
if (ja === "IFCLIGHTFIXTURE" && ga.mid !== "edit") {
var ma = ga.mid + ":" + ia.userData.expressID, na = F.caixa(ia), oa = M[ma];
if (!oa) M[ma] = { min: na.min, max: na.max, nome: (ha[ia.userData.expressID] || {}).nome || "Luminária (IFC)", uid: ma };
else for (var pa = 0; pa < 3; pa++) { oa.min[pa] = Math.min(oa.min[pa], na.min[pa]); oa.max[pa] = Math.max(oa.max[pa], na.max[pa]); }
}
if (ia.userData.revest) { B._revestimento(F, ia, ka, Q, P, K); return; }
if (ka.map && ka.map.image && ia.geometry.attributes.uv && !(ka.userData && ka.userData.tex)) {
var qa = "proprio:" + ka.uuid;
if (!F.grupos[qa]) F.grupo(qa, { id: "proprio", nome: "Material do objeto importado", cor: [ka.color.r, ka.color.g, ka.color.b], corSrgb: [1, 1, 1], rugosidade: h(ka.roughness, 0.6), metalicidade: h(ka.metalness, 0), ior: 1.5, transmissao: 0, espessura: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5, relevo: 0, textura: { tipo: "imagem", imagem: ka.map.image, repeat: [ka.map.repeat.x, ka.map.repeat.y], offset: [ka.map.offset.x, ka.map.offset.y] } });
K.push({ materiais: ["Material do objeto importado"], ifc: ja, alfa: 1, n: 1, proprio: true });
F.malha(ia, function () { return F.grupos[qa]; }, true);
return;
}
F._parede = ja === "IFCWALL" || ja === "IFCWALLSTANDARDCASE";
if (ja === "IFCGEOGRAPHICELEMENT" || ja === "IFCSITE") F.terreno = true;
var ra = ga.mid === "edit" ? I[ia.userData.expressID] : null;
if (ra && (ra.fora || ra.dentro)) {
var sa = Math.sin(ra.rotY), ta = Math.cos(ra.rotY), ua = ra.inv ? -1 : 1;
var va = Q(la, ra.fora || la.materiais[0]), wa = Q(la, ra.dentro || la.materiais[0]);
var xa = P(va.id, la, va.nome), ya = P(wa.id, la, wa.nome);
F.malha(ia, function (Ea, Fa) { var Ga = (Ea[Fa * 3] * sa + Ea[Fa * 3 + 2] * ta) * ua; return Ga > 0.5 ? ya : xa; });
return;
}
var za = Q(la, null), Aa = P(za.id, la, za.nome, la.cortina ? "|cortina" : "");
if (Aa && la.cortina) Aa.cortina = true;
if (Aa) F.malha(ia, function () { return Aa; });
if (za.id === "agua") F.aguas.push(F.caixa(ia));
if (ia.userData.piscina) { var Ba = F.caixa(ia), Ca = F.piscinas[ia.userData.expressID]; if (!Ca) F.piscinas[ia.userData.expressID] = Ba; else for (var Da = 0; Da < 3; Da++) { Ca.min[Da] = Math.min(Ca.min[Da], Ba.min[Da]); Ca.max[Da] = Math.max(Ca.max[Da], Ba.max[Da]); } }
});
});
try {
z.scene.traverse(function (ga) {
if (!ga.isMesh || !ga.userData || ga.userData.p4Pintura == null || ga.visible === false) return;
var ha = f(H && H.caixas).filter(function (na) { return na.id === ga.userData.p4Pintura; })[0], ia = ha && ha.pinturas && ha.pinturas[ga.userData.face + "|" + ga.userData.regiao];
var ja = g(ia && ia.material) || g(ga.userData.matNome) || "Pintura acrílica", ka = { materiais: [ja], ifc: "IFCCOVERING", alfa: 1, cor: null };
var la = Q(ka, ja), ma = P(la.id, ka, ja);
if (ma) F.malha(ga, function () { return ma; });
});
} catch (ga) {}
try {
var S = function (ga, ha) { var ia = new Array(16), ja, ka, la; for (ka = 0; ka < 4; ka++) for (ja = 0; ja < 4; ja++) { var ma = 0; for (la = 0; la < 4; la++) ma += ga[la * 4 + ja] * ha[ka * 4 + la]; ia[ka * 4 + ja] = ma; } return ia; };
z.scene.traverse(function (ga) {
if (!ga.isMesh || !ga.userData || !ga.userData.infSolido || ga.userData.infLimpa || ga.visible === false) return;
var ha = ga.parent, ia = false; while (ha) { if (ha.visible === false) { ia = true; break; } ha = ha.parent; } if (ia) return;
var ja = g(ga.userData.matNome) || "Concreto armado", ka = { materiais: [ja], ifc: "IFCCIVILELEMENT", alfa: 1, cor: null }, la = Q(ka, ja), ma = P(la.id, ka, ja);
if (!ma) return;
if (ga.isInstancedMesh) {
var na = ga.matrixWorld.elements, oa = ga.instanceMatrix && ga.instanceMatrix.array, pa = Math.min(ga.count || 0, oa ? oa.length / 16 : 0), qa;
for (qa = 0; qa < pa; qa++) { var ra = S(na, Array.prototype.slice.call(oa, qa * 16, qa * 16 + 16)); F.malha({ geometry: ga.geometry, matrixWorld: { elements: ra }, uuid: ga.uuid + ":" + qa }, function () { return ma; }); }
} else F.malha(ga, function () { return ma; });
});
} catch (ga) {}
f(H && H.ambientes).forEach(function (ga) {
var ha = ga && ga.calc; if (!ha || !f(ha.contorno).length) return;
[["acabPiso", ha.base + 0.003, 1], ["acabForro", ha.topo - 0.003, -1]].forEach(function (ia) {
var ja = g(ga[ia[0]]).trim(); if (!ja) return;
if (a.BimRevestCena && a.BimRevestCena.volumeDoComodo && a.BimRevestCena.volumeDoComodo(ga, ia[0])) return;
if (ia[0] === "acabForro" && /c[eé]u\s*aberto|sem\s+forro|^aberto$|descoberto/i.test(ja)) return;
var ka = { materiais: [ja], ifc: "IFCCOVERING", alfa: 1, cor: null }, la = Q(ka, ja), ma = P(la.id, ka, ja);
var na = ia[0] === "acabPiso" && a.BimRevestCena && a.BimRevestCena.pisoLivre ? a.BimRevestCena.pisoLivre(ga, []) : null;
if (ma && na) na.forEach(function (oa) { B._pelicula(F, ma, oa, [], ia[1], ia[2]); });
else if (ma) B._pelicula(F, ma, ha.contorno, ha.furos, ia[1], ia[2]);
});
});
this._luzesFamilias(y, H, C, A, L, N);
var T = this.cfg();
F._parede = false;
var U = false; try { U = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (ga) {}
if (U) F.terreno = true;
if (T.chao !== "nenhum" && !F.terreno && isFinite(F.min[0])) {
var V = A.material(T.chao) ? T.chao : "grama", W = (isFinite(F.yParede) ? F.yParede : F.min[1]) - 0.004;
var X = [(F.min[0] + F.max[0]) / 2, (F.min[2] + F.max[2]) / 2], Y = Math.max(40, 5 * Math.max(F.max[0] - F.min[0], F.max[2] - F.min[2]));
var Z = { materiais: [], ifc: "", alfa: 1, cor: null }, _ = P(V, Z, "", "|chao");
var $ = [];
F.aguas.concat(Object.keys(F.piscinas).map(function (ga) { return F.piscinas[ga]; })).filter(function (ga) { return ga.min[1] < W; }).map(function (ga) { return [ga.min[0], ga.min[2], ga.max[0], ga.max[2]]; }).forEach(function (ga, ha, ia) {
if (ia.some(function (ja, ka) { return ka !== ha && ja[0] <= ga[0] && ja[1] <= ga[1] && ja[2] >= ga[2] && ja[3] >= ga[3] && (ka < ha || ja[0] < ga[0] || ja[1] < ga[1] || ja[2] > ga[2] || ja[3] > ga[3]); })) return;
$.push([{ x: ga[0] + C[0], z: ga[1] + C[2] }, { x: ga[2] + C[0], z: ga[1] + C[2] }, { x: ga[2] + C[0], z: ga[3] + C[2] }, { x: ga[0] + C[0], z: ga[3] + C[2] }]);
});
if (_) _.chao = true;
if (_) B._pelicula(F, _, [{ x: X[0] - Y + C[0], z: X[1] - Y + C[2] }, { x: X[0] + Y + C[0], z: X[1] - Y + C[2] }, { x: X[0] + Y + C[0], z: X[1] + Y + C[2] }, { x: X[0] - Y + C[0], z: X[1] + Y + C[2] }], $, W + C[1], 1);
F.chao = { id: V, y: W + C[1], raio: Y };
}
Object.keys(M).forEach(function (ga) {
var ha = M[ga], ia = [];
try { f(y.propriedades(ga)).forEach(function (ja) { f(ja && ja.props).forEach(function (ka) { ia.push(ka); }); }); } catch (ja) {}
L.push(A.luzDeCaixa(ha, ia, { id: ga, nome: ha.nome }));
});
var aa = A.conferencia(K.filter(function (ga) { return !ga.proprio; }), G);
var ba = K.filter(function (ga) { return ga.proprio && !ga.revest; }).length, ca = {};
K.forEach(function (ga) { if (ga.revest) ca[ga.revest] = (ca[ga.revest] || 0) + 1; });
Object.keys(ca).sort().forEach(function (ga) { aa.push({ chave: "revest:" + ga, modelo: ga, id: "revest", nome: "A aparência do próprio revestimento", fonte: "proprio", termo: "", casou: true, pecas: ca[ga], fixo: true }); });
F.ordem.forEach(function (ga) { var ha = F.grupos[ga], ia = F.materiais[ha.mat]; if (ha.cor && ha.cor.n) ia.corMedia = B._corMedia(ha.cor, ia); });
if (ba) aa.push({ chave: "proprio", modelo: "Objetos importados com textura própria", id: "proprio", nome: "A aparência do próprio objeto", fonte: "proprio", termo: "", casou: true, pecas: ba, fixo: true });
aa.forEach(function (ga) { var ha = ga.chave && ga.chave.indexOf("m:") === 0 ? B._projeto(ga.modelo) : null; if (ha) { ga.fonte = "projeto"; ga.casou = true; ga.nome = "Material do projeto: " + ha.nome; ga.projeto = ha.projeto; ga.fixo = true; } });
var da = z.camera, ea = z.alvo;
var fa = { tipo: "perspectiva", pos: [da.position.x - C[0], da.position.y - C[1], da.position.z - C[2]], quat: [da.quaternion.x, da.quaternion.y, da.quaternion.z, da.quaternion.w],
fov: da.fov || 50, near: da.near, far: da.far, aspecto: da.aspect, alvo: ea ? [ea.x - C[0], ea.y - C[1], ea.z - C[2]] : null };
this._ext = { origem: C, grupos: F.final(), materiais: F.materiais, luzes: L, luzesPendentes: N , conferencia: aa, camera: fa, triangulos: F.tri, chao: F.chao || null, infra: U };
return this._ext;
},
_revestimento: function (w, x, y, z, A, B) {
var C = x.userData.revest, D = x.geometry && x.geometry.rev, E = g(C.material) || "Revestimento", F = d(), G, H, I;
if (!C.item || !D) { var J = { materiais: [E], ifc: "IFCCOVERING", alfa: 1, cor: null }, K = z(J, E); H = A(K.id, J, E); if (H) w.malha(x, function () { return H; }); return; }
G = D.slug && F && F.BIB ? F.BIB[D.slug] : null; I = ["revest", D.slug || "", D.rug, D.met, D.ns, D.slug && G ? "" : y.color.getHexString()].join("|");
H = w.grupo(I, { id: "revest", nome: E, cor: G ? [1, 1, 1] : [y.color.r, y.color.g, y.color.b], corSrgb: [1, 1, 1], rugosidade: h(D.rug, 0.8), metalicidade: h(D.met, 0), ior: 1.5, transmissao: 0, espessura: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5,
relevo: h(D.ns, 1), vertice: true, slug: D.slug || "", textura: G ? { tipo: "cc0", slug: D.slug, arquivos: F.arquivos(D.slug, false), escala: G.m, asp: G.asp || 1, tinta: [1, 1, 1] } : null });
B.push({ materiais: [E], ifc: "IFCCOVERING", alfa: 1, n: 1, proprio: true, revest: E });
w.malha(x, function () { return H; }, G ? [G.m, G.m * (G.asp || 1)] : true);
},
_corMedia: function (w, x) {
var y = d(), z = x.slug && y && y.BIB ? y.BIB[x.slug] : null, A = [0, 0, 0], B = 0, C, D, E = 3 * Math.max(1, Math.floor(w.n / 3 / 4000));
for (C = 0; C + 2 < w.n; C += E) { for (D = 0; D < 3; D++) A[D] += w.a[C + D]; B++; }
return A.map(function (F, G) { return Math.min(0.9, Math.max(0.01, F / Math.max(1, B) * (z ? y._lin(z.media[G]) : x.cor[G]))); });
},
_pelicula: function (w, x, y, z, A, B) {
var C = f(y).map(function (M) { return [h(M.x, 0), h(M.z, 0)]; });
if (C.length < 3) return;
var D = this._triangular(C, f(z).map(function (M) { return f(M).map(function (N) { return [h(N.x, 0), h(N.z, 0)]; }); }));
if (!D) return;
var E = w.o, F = d(), G = [0, 0], H = x.nv, I = D.pts, J = null;
if (x.tipo) { var K = [], L = []; I.forEach(function (M) { K.push(M[0] - E[0], A - E[1], M[1] - E[2]); L.push(0, B, 0); }); J = a.BimVeio.uv(K, L, D.idx, null, { tipo: x.tipo, escala: 1, asp: 1 }, [0, 0, 0], { superficie: true }); }
I.forEach(function (M, N) {
var O = M[0] - E[0], P = A - E[1], Q = M[1] - E[2];
x.pos.reservar(3); x.nor.reservar(3); x.uv.reservar(2);
x.pos.a[x.pos.n++] = O; x.pos.a[x.pos.n++] = P; x.pos.a[x.pos.n++] = Q;
x.nor.a[x.nor.n++] = 0; x.nor.a[x.nor.n++] = B; x.nor.a[x.nor.n++] = 0;
if (J) { x.uv.a[x.uv.n++] = J[N * 2]; x.uv.a[x.uv.n++] = J[N * 2 + 1]; }
else if (F && F.uvPlanar) { F.uvPlanar(O, P, Q, 0, B, 0, 1, 1, G, 0); x.uv.a[x.uv.n++] = G[0]; x.uv.a[x.uv.n++] = G[1]; } else { x.uv.a[x.uv.n++] = O; x.uv.a[x.uv.n++] = Q; }
x.nv++;
});
D.idx.forEach(function (M) { x.idx.reservar(1); x.idx.a[x.idx.n++] = H + M; });
w.tri += D.idx.length / 3;
},
_triangular: function (w, x) {
function y(V) { var W = 0; for (var X = 0; X < V.length; X++) { var Y = V[X], Z = V[(X + 1) % V.length]; W += Y[0] * Z[1] - Z[0] * Y[1]; } return W / 2; }
var z = w.slice(); if (y(z) < 0) z.reverse();
f(x).forEach(function (V) {
if (V.length < 3) return; var W = V.slice(); if (y(W) > 0) W.reverse();
var X = 0; W.forEach(function (aa, ba) { if (aa[0] > W[X][0]) X = ba; });
var Y = W[X], Z = 0, _ = Infinity; z.forEach(function (aa, ba) { var ca = (aa[0] - Y[0]) * (aa[0] - Y[0]) + (aa[1] - Y[1]) * (aa[1] - Y[1]); if (ca < _) { _ = ca; Z = ba; } });
var $ = W.slice(X).concat(W.slice(0, X + 1));
z = z.slice(0, Z + 1).concat($, [z[Z]], z.slice(Z + 1));
});
var A = z.length, B = [], C = []; for (var D = 0; D < A; D++) C.push(D);
function E(V, W, X) { return (W[0] - V[0]) * (X[1] - V[1]) - (W[1] - V[1]) * (X[0] - V[0]); }
function F(V, W, X, Y) { return E(W, X, V) >= -1e-12 && E(X, Y, V) >= -1e-12 && E(Y, W, V) >= -1e-12; }
var G = 0;
while (C.length > 3 && G++ < 20000) {
var H = false;
for (var I = 0; I < C.length; I++) {
var J = C[(I + C.length - 1) % C.length], K = C[I], L = C[(I + 1) % C.length], M = z[J], N = z[K], O = z[L];
if (E(M, N, O) <= 1e-12) continue;
var P = true;
for (var Q = 0; Q < C.length && P; Q++) { var R = C[Q]; if (R === J || R === K || R === L) continue; var S = z[R]; if ((S[0] === M[0] && S[1] === M[1]) || (S[0] === N[0] && S[1] === N[1]) || (S[0] === O[0] && S[1] === O[1])) continue; if (F(S, M, N, O)) P = false; }
if (!P) continue;
B.push(J, K, L); C.splice(I, 1); H = true; break;
}
if (!H) break;
}
if (C.length === 3) B.push(C[0], C[1], C[2]);
for (var T = 0; T < B.length; T += 3) { var U = B[T + 1]; B[T + 1] = B[T + 2]; B[T + 2] = U; }
return B.length ? { pts: z, idx: B } : null;
},
abrir: function () {
var w = this, x = this._G || a.Gestao;
if (x && x._bimAbrirPainel) x._bimAbrirPainel("render");
var y = document.getElementById("bim-render-corpo");
if (y) y.innerHTML = '<p class="muted" style="font-size:12.5px">Lendo os materiais e as luzes do modelo…</p>';
return b().carregar().then(function () {
var z = w.extrair();
if (!z || (!z.grupos.length && !z.infra)) { if (y) y.innerHTML = '<p class="muted" style="font-size:12.5px">Não há o que renderizar: abra ou modele algo primeiro.</p>'; return false; }
w.renderPainel(); w.aquecer(); return true;
}, function (z) {
if (y) y.innerHTML = '<p style="color:#b91c1c;font-size:12.5px">' + j("alerta") + " A biblioteca de materiais do render não carregou: " + i(z && z.message || z) + "</p>";
return false;
});
},
renderPainel: function () {
var w = document.getElementById("bim-render-corpo"); if (!w) return;
var x = this, y = this.cfg(), z = b(), A = this._ext || this.extrair(), B = this.ambiente(), C = B.local;
var D = this._aparelho(), E = z.planoQualidade(y.qualidade, y.resolucao, D);
var F = '<div data-render="painel" style="font-size:12.5px;display:flex;flex-direction:column;gap:10px">';
F += '<p class="muted" style="margin:0;font-size:11.5px">Render calculado pela simulação da luz (path tracing) a partir do modelo: os materiais, as luminárias e o sol da data e hora da obra. Quanto mais amostras, menos granulado.</p>';
F += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + j("sol") + ' Luz do dia</b></legend><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">';
Object.keys(z.ESTILOS).forEach(function (J) { F += '<button type="button" class="btn sm' + (y.estilo === J ? " primary" : "") + '" data-rd-estilo="' + J + '">' + i(z.ESTILOS[J].nome) + "</button>"; });
F += '</div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><label>Data<br><input type="date" data-rd="data" value="' + i(y.data) + '"></label><label>Hora<br><input type="time" data-rd="hora" value="' + i(B.hora) + '" style="width:92px"></label>' +
'<label>Fuso (UTC)<br><input type="number" data-rd="fuso" value="' + B.fuso + '" min="-5" max="-2" step="1" style="width:56px"></label>' +
'<label style="flex:1;min-width:140px">Nuvens: <span data-rd-txt="nuvens">' + Math.round(y.nuvens * 100) + '%</span><br><input type="range" data-rd="nuvens" min="0" max="100" value="' + Math.round(y.nuvens * 100) + '" style="width:100%"></label></div>';
F += '<div data-rd="sol" style="margin-top:4px;font-size:11.5px">Sol a <b>' + m(B.sol.elevacao, 1) + "°</b> de elevação, azimute " + m(B.sol.azimute, 0) + "° (" + (B.sol.lux > 0 ? m(B.sol.lux / 1000, 0) + " mil lux direto" : "abaixo do horizonte") + ") · " +
(C.presumido ? '<span style="color:#b45309">' + j("alerta", 13) + " " + i(C.fonte) + " — marque o local em Massa e terreno › Implantação</span>" : i(C.fonte) + " (" + m(C.lat, 4) + ", " + m(C.lon, 4) + "; norte " + m(C.norte, 1) + "°)") + "</div>" +
'<div style="margin-top:4px"><label>Chão ao redor <select data-rd="chao">' + [["grama", "Grama"], ["terra", "Terra"], ["piso_intertravado", "Piso intertravado"], ["asfalto", "Asfalto"], ["concreto_estrutural", "Concreto"], ["nenhum", "Nenhum (o modelo já tem terreno)"]].map(function (J) { return '<option value="' + J[0] + '"' + (y.chao === J[0] ? " selected" : "") + ">" + J[1] + "</option>"; }).join("") + '</select></label>' + (A.chao ? ' <span class="muted" style="font-size:11px">na base das paredes, ' + Math.round(A.chao.raio) + " m em volta</span>" : "") + "</div>" + "</fieldset>";
F += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + j("camera") + ' Câmera</b></legend><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end">' +
'<label><input type="checkbox" data-rd="expAuto"' + (y.expAuto ? " checked" : "") + "> Exposição automática</label>" +
'<label>' + (y.expAuto ? "Compensação (EV)" : "EV100") + '<br><input type="number" step="0.5" data-rd="' + (y.expAuto ? "comp" : "ev") + '" value="' + (y.expAuto ? y.comp : y.ev) + '" style="width:64px"></label>' +
'<label>Balanço de branco<br><select data-rd="balanco">' + [["auto", "Automático (pelo estilo)"], ["6500", "6500 K (luz do dia)"], ["5000", "5000 K"], ["4000", "4000 K"], ["3000", "3000 K (luz quente)"]].map(function (J) { return '<option value="' + J[0] + '"' + (String(y.balanco) === J[0] ? " selected" : "") + ">" + J[1] + "</option>"; }).join("") + "</select></label>" +
'<label>Curva de tom<br><select data-rd="tom">' + [["agx", "AgX (natural)"], ["aces", "ACES (contraste)"], ["neutro", "Neutra (cor fiel)"]].map(function (J) { return '<option value="' + J[0] + '"' + (y.tom === J[0] ? " selected" : "") + ">" + J[1] + "</option>"; }).join("") + "</select></label>" +
'<label><input type="checkbox" data-rd="dof"' + (y.dof ? " checked" : "") + '> Profundidade de campo (f/<input type="number" data-rd="fStop" value="' + y.fStop + '" step="0.1" min="1" max="22" style="width:46px">, foco no centro da órbita)</label></div>' +
'<div style="margin-top:4px"><label>Câmera <select data-rd="vista"><option value="">a vista 3D atual</option>' + this._vistas().map(function (J) { return '<option value="' + i(J.id) + '"' + (y.vista === J.id ? " selected" : "") + ">Ponto de vista: " + i(J.nome || J.id) + "</option>"; }).join("") + "</select></label></div></fieldset>";
F += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + j("estrela") + ' Qualidade</b></legend><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end">' +
'<label>Qualidade<br><select data-rd="qualidade">' + Object.keys(z.QUALIDADES).map(function (J) { var K = z.QUALIDADES[J]; return '<option value="' + J + '"' + (y.qualidade === J ? " selected" : "") + ">" + i(K.nome) + " — " + K.amostras + " amostras</option>"; }).join("") + "</select></label>" +
'<label>Resolução<br><select data-rd="resolucao">' + Object.keys(z.RESOLUCOES).map(function (J) { return '<option value="' + J + '"' + (y.resolucao === J ? " selected" : "") + ">" + i(z.RESOLUCOES[J].nome) + "</option>"; }).join("") + "</select></label>" +
'<label><input type="checkbox" data-rd="denoise"' + (y.denoise ? " checked" : "") + "> Reduzir ruído</label></div>" +
'<div style="font-size:11.5px;margin-top:4px">' + E.w + " × " + E.h + " px, " + E.amostras + " amostras, " + E.quiques + " quiques de luz." + (E.aviso ? ' <span style="color:#b45309">' + i(E.aviso) + "</span>" : "") + "</div></fieldset>";
var G = z.lista(), H = A.conferencia.filter(function (J) { return !J.casou; }).length;
F += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + j("paleta") + " Materiais (" + A.conferencia.length + ")</b></legend>" +
(H ? '<div style="color:#b45309;margin-bottom:4px">' + j("alerta", 13) + " " + H + " material(is) do modelo não casaram com a biblioteca: ficam como pintura fosca na cor do modelo. Escolha o material certo.</div>" : '<div class="muted" style="margin-bottom:4px;font-size:11.5px">Todos os materiais do modelo casaram. Troque o que não estiver certo — a troca fica gravada nesta obra.</div>') +
'<table class="tbl" data-render="materiais" style="font-size:12px;width:100%"><thead><tr><th>No modelo</th><th>No render</th><th>Peças</th></tr></thead><tbody>';
A.conferencia.forEach(function (J) {
var K = J.fonte === "troca" ? "trocado por você" : (J.fonte === "nome" ? "pelo nome (“" + J.termo + "”)" : (J.fonte === "classe" ? "pela classe " + J.termo : (J.fonte === "transparencia" ? "peça transparente" : (J.fonte === "proprio" ? "textura do objeto" : (J.fonte === "projeto" ? "Materiais do projeto (Gerenciar)" : "não casou")))));
F += '<tr data-rd-linha="' + i(J.chave) + '"' + (J.casou ? "" : ' data-rd-naocasou="1" style="background:rgba(245,158,11,.12)"') + "><td>" + i(J.modelo) + '<div class="muted" style="font-size:10.5px">' + i(K) + "</div></td><td>" +
(J.fixo ? i(J.nome) : '<select data-rd-troca="' + i(J.chave) + '" style="max-width:190px">' + G.map(function (L) { return '<option value="' + L.id + '"' + (L.id === J.id ? " selected" : "") + ">" + i(L.nome) + "</option>"; }).join("") + '<option value="">— automático —</option></select>') +
"</td><td>" + J.pecas + "</td></tr>";
});
F += "</tbody></table></fieldset>";
F += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + j("lampada") + " Luminárias (" + A.luzes.length + ")</b></legend>";
if (A.luzesPendentes && A.luzesPendentes.length) F += '<div class="muted" style="font-size:11.5px;margin-bottom:4px">' + A.luzesPendentes.length + ' luminária(s) sem luz: ' + A.luzesPendentes.slice(0, 4).map(function (J) { return i(J.nome) + ' — ' + i(J.pendente); }).join('; ') + '. Troque o tipo (um com lâmpada do catálogo) em Propriedades.</div>';
if (!A.luzes.length) F += '<div class="muted" style="font-size:11.5px">Nenhuma luminária no modelo. Coloque em Instalações › Luminária (o fluxo e a temperatura de cor ficam nos parâmetros do tipo).</div>';
else {
var I = {}; A.luzes.forEach(function (J) { if (J.circuito) I[J.circuito] = 1; });
F += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px"><button type="button" class="btn sm" data-rd-luzes="1">Ligar todas</button><button type="button" class="btn sm" data-rd-luzes="0">Desligar todas</button>' +
Object.keys(I).map(function (J) { return '<button type="button" class="btn sm" data-rd-circ="' + i(J) + '">Circuito ' + i(J) + "</button>"; }).join("") + "</div>";
F += '<table class="tbl" data-render="luzes" style="font-size:12px;width:100%"><tbody>';
A.luzes.forEach(function (J) {
var K = x.luzLigada(J.id);
F += '<tr><td><label><input type="checkbox" data-rd-luz="' + i(J.id) + '"' + (K ? " checked" : "") + "> " + i(J.nome) + "</label></td><td>" + m(J.fluxo, 0) + " lm" + (J.origemFluxo !== "família" ? '<span class="muted" title="' + i(J.origemFluxo) + '">*</span>' : "") + "</td><td>" + J.K + " K</td><td>" + i(J.tipo) + "</td></tr>";
});
F += "</tbody></table>";
}
F += "</fieldset>";
F += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn primary" data-rd-acao="renderizar">' + j("camera") + " Renderizar</button>" +
'<button type="button" class="btn" data-rd-acao="parar">' + j("fechar") + " Parar</button></div>" +
'<div data-render="progresso" style="font-size:12px"></div></div>';
w.innerHTML = F;
this._ligarPainel(w);
this._pintarProgresso();
},
_vistas: function () { try { var w = this._G || a.Gestao; return w && w._bimVistaDaObra ? w._bimVistaDaObra().filter(function (x) { return x && x.id && x.camera; }) : []; } catch (x) { return []; } },
_aplicarVista: function () {
var w = this.cfg(), x = c(); if (!w.vista || !x || !x.aplicarVista) return Promise.resolve(false);
var y = this._vistas().filter(function (z) { return z.id === w.vista; })[0]; if (!y) return Promise.resolve(false);
try { x.aplicarVista(y); } catch (z) { return Promise.resolve(false); }
return new Promise(function (z) { setTimeout(function () { z(true); }, 600); });
},
luzLigada: function (w) { var x = this.cfg().luzes; return !Object.prototype.hasOwnProperty.call(x, w) || !!x[w]; },
_aparelho: function () {
var w = { memoria: 0, toque: false, telaMax: 0, telaW: 1280, telaH: 720 };
try { w.memoria = +navigator.deviceMemory || 0; } catch (y) {}
try { w.toque = !!(a.matchMedia && a.matchMedia("(pointer: coarse)").matches); } catch (y) {}
try { w.telaMax = Math.max(screen.width || 0, screen.height || 0); } catch (y) {}
var x = c() && c().canvasRect ? c().canvasRect() : null;
if (x && x.width > 10) { w.telaW = Math.round(x.width); w.telaH = Math.round(x.height); }
w.fraco = d() && d().aparelhoFraco ? d().aparelhoFraco(w) : false;
return w;
},
_ligarPainel: function (w) {
var x = this, y = this.cfg();
function z(D, E, F) { y[D] = E; x.salvarCfg(); if (F) x.renderPainel(); }
[].forEach.call(w.querySelectorAll("[data-rd-estilo]"), function (D) { D.onclick = function () { y.estilo = D.getAttribute("data-rd-estilo"); y.hora = ""; z("estilo", y.estilo, true); }; });
[].forEach.call(w.querySelectorAll("[data-rd]"), function (D) {
var E = D.getAttribute("data-rd"); if (E === "sol") return;
D.onchange = function () {
var F = D.type === "checkbox" ? D.checked : D.value;
if (E === "nuvens") F = h(F, 15) / 100;
if (E === "ev" || E === "comp" || E === "fStop") F = h(F, 0);
if (E === "fuso") F = Math.max(-5, Math.min(-2, Math.round(h(F, -3))));
if (E === "chao") { y.chao = F; x.salvarCfg(); x.extrair(); }
z(E, F, E !== "comp" && E !== "ev" && E !== "tom" && E !== "denoise");
var G = x._motor;
if (G && (E === "comp" || E === "ev")) G.definirExposicao(y.expAuto ? null : y.ev, y.expAuto ? y.comp : 0);
if (G && E === "tom") G.definirTom(y.tom);
if (G && E === "denoise") G.definirDenoise(y.denoise);
};
if (E === "nuvens") D.oninput = function () { var F = w.querySelector('[data-rd-txt="nuvens"]'); if (F) F.textContent = D.value + "%"; };
});
[].forEach.call(w.querySelectorAll("[data-rd-troca]"), function (D) { D.onchange = function () { x.trocar(D.getAttribute("data-rd-troca"), D.value); x.extrair(); x.renderPainel(); }; });
[].forEach.call(w.querySelectorAll("[data-rd-luz]"), function (D) { D.onchange = function () { var E = {}; E[D.getAttribute("data-rd-luz")] = D.checked; x.luzes(E); }; });
[].forEach.call(w.querySelectorAll("[data-rd-luzes]"), function (D) { D.onclick = function () { var E = D.getAttribute("data-rd-luzes") === "1", F = {}; (x._ext ? x._ext.luzes : []).forEach(function (G) { F[G.id] = E; }); x.luzes(F); x.renderPainel(); }; });
[].forEach.call(w.querySelectorAll("[data-rd-circ]"), function (D) { D.onclick = function () { var E = D.getAttribute("data-rd-circ"), F = (x._ext ? x._ext.luzes : []).filter(function (I) { return I.circuito === E; }), G = !F.every(function (I) { return x.luzLigada(I.id); }), H = {}; F.forEach(function (I) { H[I.id] = G; }); x.luzes(H); x.renderPainel(); }; });
var A = w.querySelector('[data-rd-acao="renderizar"]'); if (A) A.onclick = function () { x.renderizar(); };
if (A && a.BimRenderVivo && a.BimRenderVivo.ligado()) {
var B = document.createElement("button"); B.type = "button"; B.className = "btn"; B.setAttribute("data-rd-acao", "vivo");
B.innerHTML = j("caminhar") + " Render ao vivo"; B.title = "Andar pelo modelo com a imagem de render (parou a câmera, a foto física assume)";
A.parentNode.insertBefore(B, A.nextSibling); B.onclick = function () { a.BimRenderVivo.abrir(); };
}
var C = w.querySelector('[data-rd-acao="parar"]'); if (C) C.onclick = function () { x.parar(); };
},
luzes: function (w) {
var x = this.cfg(); Object.keys(w || {}).forEach(function (y) { x.luzes[y] = !!w[y]; }); this.salvarCfg();
if (this._motor && this._motor.luzesLigadas) { this._motor.luzesLigadas(w); this._motor.continuar(0); }
return true;
},
_carregarMotor: function () {
if (this._modMotor) return Promise.resolve(this._modMotor);
var w = this, x;
try { x = new URL("js/bimrendermotor.js", document.baseURI).href; } catch (y) { x = "js/bimrendermotor.js"; }
return import(x).then(function (y) { w._modMotor = y; return y; });
},
_aba: function () {
var w = this._G || a.Gestao, x = "render-" + (++this._n), y = "Render " + this._n, z = null;
if (w && w._bimVxCriarTela && w._bimVxEst && w._bimVxAtivar) {
z = w._bimVxCriarTela(x, y);
if (z) { z.classList.add("bim-tela-render"); w._bimVxEst().lista.push({ id: x, nome: y, janela: null, tipo: "render" }); w._bimVxAtivar(x); }
}
if (!z) {
z = document.createElement("div");
z.style.cssText = "position:fixed;inset:6vh 6vw;z-index:9000;background:#111;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)";
document.body.appendChild(z);
}
z.style.position = z.style.position || "relative";
z.innerHTML = '<div data-render="barra" style="position:absolute;left:8px;top:8px;right:8px;z-index:3;display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:12px">' +
'<button type="button" class="btn sm" data-rda="png">' + j("baixar") + ' PNG</button><button type="button" class="btn sm" data-rda="prancha">' + j("prancha") + ' Para a prancha</button>' +
'<button type="button" class="btn sm" data-rda="parar">' + j("fechar") + ' Parar</button><button type="button" class="btn sm" data-rda="mais">+ amostras</button>' +
'<span data-render="estado" style="background:rgba(0,0,0,.6);color:#fff;border-radius:6px;padding:3px 8px"></span></div>' +
'<div data-render="palco" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#1b1d20;overflow:hidden"><canvas data-render="canvas" style="max-width:100%;max-height:100%;object-fit:contain"></canvas></div>';
var A = this;
z.querySelector('[data-rda="png"]').onclick = function () { A.baixarPNG(); };
z.querySelector('[data-rda="prancha"]').onclick = function () { A.paraPrancha(); };
z.querySelector('[data-rda="parar"]').onclick = function () { A.parar(); };
z.querySelector('[data-rda="mais"]').onclick = function () { if (A._motor) A._motor.continuar(Math.max(64, Math.round(A._motor.alvo / 2))); };
this._abaId = x; this._tela = z;
return z;
},
_congelarAnterior: function () {
var w = this._tela, x = this._motor; if (!w || !x || !w.isConnected) return;
try {
var y = document.createElement("img"); y.src = x.imagem(); y.style.cssText = "max-width:100%;max-height:100%;object-fit:contain";
var z = w.querySelector('[data-render="canvas"]'); if (z && z.parentNode) z.parentNode.replaceChild(y, z);
var A = w.querySelector('[data-render="estado"]'); if (A) A.textContent = "Concluído — " + Math.floor(x.pt.samples) + " amostras";
["parar", "mais"].forEach(function (B) { var C = w.querySelector('[data-rda="' + B + '"]'); if (C) C.style.display = "none"; });
} catch (B) {}
},
plano: function () {
var w = this.cfg(), x = b(), y = this._ext, z = this._aparelho(), A = x.planoQualidade(w.qualidade, w.resolucao, z);
var B = this._amb || this.ambiente(), C = w.balanco === "auto" ? x.ESTILOS[w.estilo].balanco : h(w.balanco, 6500), D = x.balancoBranco(C);
var E = JSON.parse(JSON.stringify(y.camera));
if (w.dof && E.alvo) { var F = Math.sqrt(Math.pow(E.alvo[0] - E.pos[0], 2) + Math.pow(E.alvo[1] - E.pos[1], 2) + Math.pow(E.alvo[2] - E.pos[2], 2)); E.dof = { ligado: true, distancia: F, fStop: w.fStop }; }
return { amostras: A.amostras, quiques: A.quiques, w: A.w, h: A.h, tom: w.tom, ev: w.expAuto ? null : w.ev, comp: w.expAuto ? w.comp : 0, wb: [D[0][0], D[0][1], D[0][2], D[1][0], D[1][1], D[1][2], D[2][0], D[2][1], D[2][2]],
denoise: w.denoise, camera: E, qualidade: A.qualidade, aviso: A.aviso, balancoK: C, reduzido: !!A.reduzido, resolucao: A.resolucao };
},
_cenaDe: function (w, x) {
var y = this;
return { grupos: w.grupos, materiais: w.materiais, luzes: w.luzes.map(function (z) { var A = JSON.parse(JSON.stringify(z)); A.ligada = y.luzLigada(z.id); return A; }),
sol: x.sol.lux > 0 ? { direcao: x.sol.direcao, lux: x.sol.lux, cor: x.sol.cor } : null, ceu: { largura: x.ceu.largura, altura: x.ceu.altura, dados: x.ceu.dados }, infra: !!w.infra };
},
aquecer: function () {
var w = this;
if (this._aquecendo || this._motor || !this._ext || this._aparelho().fraco) return Promise.resolve(false);
this._aquecendo = true;
return this._carregarMotor().then(function (x) {
if (!x.suportado().ok || w._motor) return false;
var y = document.createElement("canvas"); y.setAttribute("data-render", "canvas"); y.style.cssText = "max-width:100%;max-height:100%;object-fit:contain";
w._motor = new x.MotorRender(y);
w._amb = w.ambiente();
return w._motor.preparar(w._cenaDe(w._ext, w._amb)).then(function () { if (!w._motor.ativo && !w._renderPedido) w._motor.aquecer(w.plano()); return true; });
})["catch"](function () { return false; }).then(function (x) { w._aquecendo = false; return x; });
},
renderizar: function (w) {
var x = this, y = w || {};
this._renderPedido = true;
return b().carregar().then(function () { return x._aplicarVista(); }).then(function () {
var z = x.extrair();
if (!z || (!z.grupos.length && !z.infra )) { k("Não há o que renderizar: abra ou modele algo primeiro.", "aviso"); return null; }
x._amb = x.ambiente();
return x._carregarMotor().then(function (A) {
var B = A.suportado();
if (!B.ok) { k("O render físico não roda neste aparelho: " + B.motivo + " Abra a obra no computador.", "erro", 8000); return null; }
var C = x.plano();
if (y.amostras) C.amostras = y.amostras;
if (y.w && y.h) { C.w = y.w; C.h = y.h; }
if (y.ev != null) { C.ev = y.ev; C.comp = 0; }
if (y.denoise != null) C.denoise = !!y.denoise;
if (y.luzes) { var D = x.cfg(); Object.keys(y.luzes).forEach(function (J) { D.luzes[J] = !!y.luzes[J]; }); }
x._congelarAnterior();
var E = x._aba(), F = E.querySelector('[data-render="canvas"]');
if (!x._motor) x._motor = new A.MotorRender(F);
else { var G = x._motor.canvas; F.parentNode.replaceChild(G, F); }
var H = x._cenaDe(z, x._amb);
var I = performance.now();
x._prog = { amostras: 0, alvo: C.amostras, ativo: true, pronto: false, compilando: true, ev: C.ev == null ? 12 : C.ev, evAuto: C.ev == null };
x._plano = C; x._pintarProgresso();
return x._motor.preparar(H).then(function (J) {
x._cena = { info: J, ms: Math.round(performance.now() - I), plano: C };
x._motor.iniciar(C, function (K) { x._prog = K; x._pintarProgresso(); });
l("Render: " + J.triangulos.toLocaleString("pt-BR") + " triângulos, " + z.materiais.length + " materiais, " + z.luzes.length + " luminária(s)." + (J.texturasFalharam ? " " + J.texturasFalharam + " textura(s) não carregaram: ficou a cor do material." : "") + " " + (C.aviso || ""));
return x._cena;
});
});
})["catch"](function (z) { k("O render falhou: " + (z && z.message || z), "erro", 8000); try { console.error(z); } catch (A) {} return null; });
},
parar: function () { if (this._motor) this._motor.parar(); this._pintarProgresso(); },
estado: function () { var w = this._prog; return w ? { amostras: w.amostras, alvo: w.alvo, pronto: !!w.pronto, ativo: !!w.ativo, compilando: !!w.compilando, msPorAmostra: w.msPorAmostra, ev: w.ev } : { amostras: 0, alvo: 0, pronto: false, ativo: false }; },
_pintarProgresso: function () {
var w = this._prog, x = b(), y;
if (!w) y = "";
else if (w.amostras < 1) y = "Preparando o motor de render nesta placa de vídeo… (na primeira vez em cada sessão pode levar de 1 a 2 minutos; depois as amostras vêm rápido)";
else { var z = x.estimativa(w.msPorAmostra, w.amostras, w.alvo); y = (w.pronto ? "Pronto: " : (w.ativo ? "" : "Parado: ")) + w.amostras + " de " + w.alvo + " amostras" + (w.pronto ? "" : " · " + z.texto) + " · EV100 " + (Math.round(w.ev * 10) / 10).toLocaleString("pt-BR") + (w.evAuto ? " (automática)" : ""); }
var A = document.querySelector('#bim-render-corpo [data-render="progresso"]');
if (A) A.innerHTML = w ? '<div style="height:6px;background:rgba(127,127,127,.25);border-radius:3px;overflow:hidden;margin-bottom:4px"><div style="height:100%;width:' + Math.round(100 * Math.min(1, w.amostras / Math.max(1, w.alvo))) + '%;background:#2FBF71"></div></div>' + i(y) : "";
var B = this._tela && this._tela.querySelector('[data-render="estado"]'); if (B) B.textContent = y;
},
imagemAtual: function () {
var w = this._motor; if (!w || !w.pt || !w.pt.samples) return null;
return { dataUrl: w.imagem("image/png"), largura: w.canvas.width, altura: w.canvas.height, amostras: Math.floor(w.pt.samples), pronto: w.pt.samples >= w.alvo, descritivo: this.descritivo() };
},
descritivo: function () {
var w = this._ext || this.extrair(), x = this._amb || this.ambiente(), y = this.cfg(), z = this._plano || this.plano(), A = this._motor, B = this;
var C = ""; try { var D = a.Store && a.Auth ? a.Store.obter(a.Auth.empresaId(), "obras", this.obraKey()) : null; C = (D && D.nome) || ""; } catch (E) {}
return b().descritivo({
obra: C, estilo: y.estilo, data: y.data, hora: x.hora, fuso: x.fuso, local: { lat: x.local.lat, lon: x.local.lon, fonte: x.local.fonte, norte: x.local.norte },
sol: { elevacao: x.sol.elevacao, azimute: x.sol.azimute, lux: x.sol.lux }, nuvens: y.nuvens, ev: A ? A.evEfetivo() : (y.expAuto ? null : y.ev), balanco: z.balancoK, tom: y.tom,
camera: { tipo: z.camera.tipo, fov: z.camera.fov, posicao: z.camera.pos.map(function (E, F) { return Math.round((E + w.origem[F]) * 1000) / 1000; }), alvo: z.camera.alvo ? z.camera.alvo.map(function (E, F) { return Math.round((E + w.origem[F]) * 1000) / 1000; }) : null, dof: !!(z.camera.dof && z.camera.dof.ligado) },
plano: z, amostras: A ? Math.floor(A.pt.samples) : 0, materiais: w.conferencia,
luzes: w.luzes.map(function (E) { return { id: E.id, nome: E.nome, tipo: E.tipo, fluxo: E.fluxo, K: E.K, circuito: E.circuito, ligada: B.luzLigada(E.id) }; })
});
},
_nomeArquivo: function () { var w = new Date(); return "render-" + this.obraKey().replace(/[^a-z0-9_-]+/gi, "") + "-" + w.getFullYear() + ("0" + (w.getMonth() + 1)).slice(-2) + ("0" + w.getDate()).slice(-2) + "-" + ("0" + w.getHours()).slice(-2) + ("0" + w.getMinutes()).slice(-2) + ".png"; },
baixarPNG: function () {
var w = this.imagemAtual(); if (!w) { k("Ainda não há render para salvar.", "aviso"); return false; }
var x = document.createElement("a"); x.href = w.dataUrl; x.download = this._nomeArquivo(); document.body.appendChild(x); x.click(); setTimeout(function () { if (x.parentNode) x.parentNode.removeChild(x); }, 0);
return true;
},
paraPrancha: function () {
var w = this.imagemAtual(), x = a.Prancha, y = this;
if (!w) { k("Ainda não há render para levar à prancha.", "aviso"); return Promise.resolve(false); }
if (!x || !a.Idb || !a.Store || !a.Auth) { k("O módulo de pranchas não carregou nesta tela.", "erro"); return Promise.resolve(false); }
var z = "render:" + this.obraKey() + ":" + Date.now();
return a.Idb.set(z, w.dataUrl).then(function () {
var A = a.Auth.empresaId(), B = (a.Store.listar(A, "bim_pranchas") || []).filter(function (K) { return K && String(K.obraId || "") === y.obraKey() && K.origem === "render"; });
var C = B[0] || { nome: "Renders", formato: "A3", orientacao: "paisagem", origem: "render", obraId: y.obraKey(), criadoEm: new Date().toISOString(), folhas: [], carimbo: {} };
var D = x.geometria(C.formato || "A3", C.orientacao || "paisagem"), E = D.area, F = w.largura / w.altura, G = E.w, H = G / F;
if (H > E.h - 12) { H = E.h - 12; G = H * F; }
var I = { tipo: "imagem", chave: z, x: Math.round(E.x + (E.w - G) / 2), y: Math.round(E.y + 4), w: Math.round(G), h: Math.round(H), titulo: "Render — " + new Date().toLocaleDateString("pt-BR"), subtitulo: w.amostras + " amostras" };
C.folhas = (C.folhas || []).concat([{ id: "f" + ((C.folhas || []).length + 1), conteudo: "Render", blocos: [I] }]);
if (!C.id) delete C.id;
var J = a.Store.salvar(A, "bim_pranchas", C);
k(J ? "Render na prancha “Renders” (folha " + C.folhas.length + "). Abra em Detalhar › Pranchas do projeto." : "Não consegui salvar a prancha.", J ? "ok" : "erro");
return !!J;
});
},
pixel: function (w, x) { return this._motor ? this._motor.pixel(w, x) : null; },
radiancia: function (w, x, y) { return this._motor ? this._motor.radiancia(w, x, y) : null; },
projetar: function (w, x, y) {
var z = this._ext, A = this._plano; if (!z || !A) return null;
var B = A.camera, C = z.origem, D = [w - C[0] - B.pos[0], x - C[1] - B.pos[1], y - C[2] - B.pos[2]];
var E = B.quat, F = -E[0], G = -E[1], H = -E[2], I = E[3];
var J = 2 * (G * D[2] - H * D[1]), K = 2 * (H * D[0] - F * D[2]), L = 2 * (F * D[1] - G * D[0]);
var M = D[0] + I * J + (G * L - H * K), N = D[1] + I * K + (H * J - F * L), O = D[2] + I * L + (F * K - G * J);
if (O >= 0) return null;
var P = 1 / Math.tan(B.fov * Math.PI / 360), Q = A.w / A.h;
return { x: 0.5 + 0.5 * (M * P / Q) / -O, y: 0.5 - 0.5 * (N * P) / -O };
}
};
a.BimRender = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
