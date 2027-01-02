/*RA:51fd80297a9c807906a379304dd3ba2d:52936a9ad84f50eb6b52aec2aa217857*/
(function (a) {
"use strict";
function b() { return a.RenderMat; }
function c() { return a.BIM; }
function d() { return a.BimTextura; }
function e(y) { var z = a.BimVeio, A = y && y.textura; return !z || !A ? null : A.tipo === "rejunte" ? { fibra: "", soPeca: false, junta: true } : A.slug ? z.tipoDe(A.slug) : null; }
function f(y, z) { return y.fibra + y.soPeca + y.junta + (y.corte ? JSON.stringify(y.corte) + z : ""); }
function g(y, z, A, B, C, D, E) {
var F = C.tipo.corte ? C.escVeio || 1 : 1, G = a.BimVeio.uv(y, z, A, B, { tipo: C.tipo, escala: F, asp: 1 }, D, E), H;
if (F !== 1) for (H = 0; H < G.length; H++) G[H] *= F;
return G;
}
function h(y) { return Object.prototype.toString.call(y) === "[object Array]" ? y : []; }
function i(y) { return y == null ? "" : String(y); }
function j(y, z) { if (y == null || y === "") return z; var A = Number(String(y).replace(",", ".")); return isFinite(A) ? A : z; }
function k(y) { return i(y).replace(/[&<>"']/g, function (z) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]; }); }
function l(y, z) { try { return a.Icones && a.Icones.get ? a.Icones.get(y, z || 15) : ""; } catch (A) { return ""; } }
function m(y, z, A) { try { if (a.UI && a.UI.toast) a.UI.toast(y, z || "info", A); } catch (B) {} }
function n(y) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(y); } catch (z) {} }
function o(y, z) { return (Math.round(j(y, 0) * Math.pow(10, z || 0)) / Math.pow(10, z || 0)).toLocaleString("pt-BR"); }
function p() { var y = new Date(); return y.getFullYear() + "-" + ("0" + (y.getMonth() + 1)).slice(-2) + "-" + ("0" + y.getDate()).slice(-2); }
var q = "orcapro:bim:render-cfg:", r = "orcapro:bim:render-materiais:";
var s = { IFCSPACE: 1, IFCOPENINGELEMENT: 1, IFCANNOTATION: 1, IFCGRID: 1, IFCVIRTUALELEMENT: 1, IFCZONE: 1 };
var t = { lat: -15.7939, lon: -47.8828 };
function u(y, z) { this.T = y; this.a = new y(Math.max(z || 0, 4096)); this.n = 0; }
u.prototype.reservar = function (y) { if (this.n + y <= this.a.length) return; var z = new this.T(Math.max(this.a.length * 2, this.n + y)); z.set(this.a.subarray(0, this.n)); this.a = z; };
u.prototype.final = function () { return this.a.slice(0, this.n); };
function v(y) {
var z = y[0], A = y[4], B = y[8], C = y[1], D = y[5], E = y[9], F = y[2], G = y[6], H = y[10];
var I = D * H - E * G, J = -(C * H - E * F), K = C * G - D * F, L = z * I + A * J + B * K;
if (Math.abs(L) < 1e-12) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
var M = 1 / L;
return [I * M, J * M, K * M, -(A * H - B * G) * M, (z * H - B * F) * M, -(z * G - A * F) * M, (A * E - B * D) * M, -(z * E - B * C) * M, (z * D - A * C) * M];
}
function w(y) {
this.o = y; this.grupos = {}; this.ordem = []; this.materiais = []; this.pecas = []; this.luzesIfc = {}; this.tri = 0; this.semUv = 0;
this.min = [Infinity, Infinity, Infinity]; this.max = [-Infinity, -Infinity, -Infinity]; this.yParede = Infinity; this.terreno = false; this.aguas = []; this.piscinas = {};
}
w.prototype.grupo = function (y, z) {
var A = this.grupos[y];
if (!A) { A = this.grupos[y] = { mat: this.materiais.length, pos: new u(Float32Array), nor: new u(Float32Array), uv: new u(Float32Array), idx: new u(Uint32Array), nv: 0, tipo: e(z), escVeio: z && z.textura && z.textura.escala || 1 }; if (z && z.vertice) A.cor = new u(Float32Array); this.materiais.push(z); this.ordem.push(y); }
return A;
};
w.prototype.malha = function (y, z, A) {
var B = y.geometry, C = B && B.attributes && B.attributes.position; if (!C) return 0;
var D = B.attributes.normal, E = B.index, F = A ? B.attributes.uv : null, G = B.attributes.color, H = A && A.length === 2 ? A : [1, 1];
var I = y.matrixWorld.elements, J = v(I), K = this.o, L = C.count;
var M = new Float64Array(L * 3), N = new Float32Array(L * 3), O = new Float32Array(L * 2), P = d(), Q = [0, 0], R = {};
for (var S = 0; S < L; S++) {
var T = C.getX(S), U = C.getY(S), V = C.getZ(S);
var W = I[0] * T + I[4] * U + I[8] * V + I[12] - K[0], X = I[1] * T + I[5] * U + I[9] * V + I[13] - K[1], Y = I[2] * T + I[6] * U + I[10] * V + I[14] - K[2];
M[S * 3] = W; M[S * 3 + 1] = X; M[S * 3 + 2] = Y;
var Z = D ? D.getX(S) : 0, _ = D ? D.getY(S) : 1, $ = D ? D.getZ(S) : 0;
var aa = J[0] * Z + J[1] * _ + J[2] * $, ba = J[3] * Z + J[4] * _ + J[5] * $, ca = J[6] * Z + J[7] * _ + J[8] * $, da = Math.sqrt(aa * aa + ba * ba + ca * ca) || 1;
N[S * 3] = aa / da; N[S * 3 + 1] = ba / da; N[S * 3 + 2] = ca / da;
if (F) { O[S * 2] = F.getX(S) * H[0]; O[S * 2 + 1] = F.getY(S) * H[1]; }
else if (P && P.uvPlanar) { P.uvPlanar(W, X, Y, aa / da, ba / da, ca / da, 1, 1, Q, 0); O[S * 2] = Q[0]; O[S * 2 + 1] = Q[1]; }
else { O[S * 2] = W; O[S * 2 + 1] = Y; this.semUv++; }
}
var ea = E ? E.count / 3 : L / 3, fa = 0;
function ga(wa) { return E ? E.getX(wa) : wa; }
for (var ha = 0; ha < ea; ha++) {
var ia = ga(ha * 3), ja = ga(ha * 3 + 1), ka = ga(ha * 3 + 2);
var la = z(N, ia, ja, ka); if (!la) continue;
if (!la.__m || la.__m !== y.uuid) { la.__m = y.uuid; la.__mapa = {}; }
var ma = la.__mapa, na = [ia, ja, ka], oa = O;
if (!F && la.tipo && !C.isInterleavedBufferAttribute && !(D && (D.isInterleavedBufferAttribute || D.normalized))) { var pa = f(la.tipo, la.escVeio); oa = R[pa] || (R[pa] = g(C.array, D ? D.array : null, E ? E.array : null, I, la, K, { superficie: a.BimVeio.ehSuperficie(y.userData) })); }
for (var qa = 0; qa < 3; qa++) {
var ra = na[qa], sa = ma[ra];
if (sa == null) {
sa = ma[ra] = la.nv++;
la.pos.reservar(3); la.nor.reservar(3); la.uv.reservar(2);
la.pos.a[la.pos.n++] = M[ra * 3]; la.pos.a[la.pos.n++] = M[ra * 3 + 1]; la.pos.a[la.pos.n++] = M[ra * 3 + 2];
la.nor.a[la.nor.n++] = N[ra * 3]; la.nor.a[la.nor.n++] = N[ra * 3 + 1]; la.nor.a[la.nor.n++] = N[ra * 3 + 2];
la.uv.a[la.uv.n++] = oa[ra * 2]; la.uv.a[la.uv.n++] = oa[ra * 2 + 1];
if (la.cor) { la.cor.reservar(3); la.cor.a[la.cor.n++] = G ? G.getX(ra) : 1; la.cor.a[la.cor.n++] = G ? G.getY(ra) : 1; la.cor.a[la.cor.n++] = G ? G.getZ(ra) : 1; }
}
la.idx.reservar(1); la.idx.a[la.idx.n++] = sa;
}
fa++;
}
this.tri += fa;
if (fa) for (var ta = 0; ta < L; ta++) for (var ua = 0; ua < 3; ua++) { var va = M[ta * 3 + ua]; if (va < this.min[ua]) this.min[ua] = va; if (va > this.max[ua]) this.max[ua] = va; if (ua === 1 && this._parede && va < this.yParede) this.yParede = va; }
return fa;
};
w.prototype.caixa = function (y) {
var z = y.geometry, A = z && z.attributes && z.attributes.position, B = y.matrixWorld.elements, C = this.o;
var D = [Infinity, Infinity, Infinity], E = [-Infinity, -Infinity, -Infinity];
for (var F = 0; A && F < A.count; F++) {
var G = A.getX(F), H = A.getY(F), I = A.getZ(F), J = [B[0] * G + B[4] * H + B[8] * I + B[12] - C[0], B[1] * G + B[5] * H + B[9] * I + B[13] - C[1], B[2] * G + B[6] * H + B[10] * I + B[14] - C[2]];
for (var K = 0; K < 3; K++) { if (J[K] < D[K]) D[K] = J[K]; if (J[K] > E[K]) E[K] = J[K]; }
}
return { min: D, max: E };
};
w.prototype.final = function () {
var y = this;
return this.ordem.map(function (z) { var A = y.grupos[z]; return { mat: A.mat, pos: A.pos.final(), nor: A.nor.final(), uv: A.uv.final(), idx: A.idx.final(), cor: A.cor ? A.cor.final() : null, cortina: !!A.cortina , chao: !!A.chao }; })
.filter(function (z) { return z.idx.length >= 3; });
};
var x = {
_G: null, _cfg: null, _motor: null, _modMotor: null, _ultima: null, _n: 0, _ext: null, _cena: null, _abaId: null, _prog: null,
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && b()); } catch (y) { return false; } },
registrar: function (y, z) {
this._G = z || this._G;
var A = a.BimRibbon, B = this;
if (!this.ativo() || !A || !y) return false;
A.acrescentar("vista", "Vista", "Apresentação", [
{ id: "render-fisico", rotulo: "Render", icone: "camera", grande: true, dica: "Render fotorrealista calculado a partir do modelo (simulação da luz): reconhece os materiais (vidro, porcelanato, madeira, pintura…), as luminárias e o sol pela data, hora e local da obra. Confira os materiais, escolha a qualidade e renderize; o resultado abre numa aba, sai em PNG e vai para a prancha." }
]);
y["render-fisico"] = function () { B.abrir(); return true; };
return true;
},
obraKey: function () { try { return String((a.Gestao && a.Gestao._bimSel) || (c() && c().obraAtual && c().obraAtual()) || "geral"); } catch (y) { return "geral"; } },
_ler: function (y, z) { try { var A = JSON.parse(a.localStorage.getItem(y) || "null"); return A && typeof A === "object" ? A : z; } catch (B) { return z; } },
_gravar: function (y, z) { try { a.localStorage.setItem(y, JSON.stringify(z)); } catch (A) {} },
cfg: function () {
var y = q + this.obraKey();
if (!this._cfg || this._cfg._k !== y) {
var z = this._ler(y, {});
this._cfg = {
_k: y, estilo: b().ESTILOS[z.estilo] ? z.estilo : "dia", data: /^\d{4}-\d{2}-\d{2}$/.test(z.data || "") ? z.data : p(), hora: z.hora || "",
nuvens: j(z.nuvens, 0.15), expAuto: z.expAuto !== false, ev: j(z.ev, 12), comp: j(z.comp, 0), balanco: z.balanco == null ? "auto" : z.balanco,
tom: z.tom === "aces" || z.tom === "neutro" ? z.tom : "agx", qualidade: b().QUALIDADES[z.qualidade] ? z.qualidade : "padrao", resolucao: b().RESOLUCOES[z.resolucao] ? z.resolucao : "tela",
denoise: z.denoise !== false, chao: z.chao || "grama", vista: z.vista || "", dof: !!z.dof, fStop: j(z.fStop, 5.6), fuso: z.fuso == null ? null : j(z.fuso, -3), luzes: z.luzes && typeof z.luzes === "object" ? z.luzes : {}
};
}
return this._cfg;
},
salvarCfg: function () { var y = this.cfg(), z = {}; Object.keys(y).forEach(function (A) { if (A !== "_k") z[A] = y[A]; }); this._gravar(y._k, z); },
trocas: function () { return this._ler(r + this.obraKey(), {}); },
trocar: function (y, z) {
var A = this.trocas();
if (z) A[y] = z; else delete A[y];
this._gravar(r + this.obraKey(), A);
this._ext = null;
},
local: function () {
var y = c(), z = null, A = null;
try { z = y && y.editarEstado ? y.editarEstado() : null; A = z && z.estado && z.estado.terreno && z.estado.terreno.implantacao; } catch (D) {}
if (A && isFinite(+A.lat) && isFinite(+A.lon) && A.lat !== "" && A.lon !== "" && A.lat != null) return { lat: +A.lat, lon: +A.lon, norte: j(A.anguloNorte, 0), fonte: "implantação do projeto" };
try { var B = a.InfCena && a.InfCena.localGeo ? a.InfCena.localGeo() : null; if (B) return B; } catch (D) {}
try { var C = a.BimTerrenoUI && a.BimTerrenoUI.localObra ? a.BimTerrenoUI.localObra() : null; if (C) return { lat: +C.lat, lon: +C.lon, norte: j(C.anguloNorte, 0), fonte: "local da obra (Içamento)" }; } catch (D) {}
return { lat: t.lat, lon: t.lon, norte: 0, fonte: "PRESUMIDO (Brasília): a obra não tem local marcado", presumido: true };
},
fuso: function (y) { var z = this.cfg(); if (z.fuso != null) return z.fuso; return Math.max(-5, Math.min(-2, Math.round(y.lon / 15))); },
horaEfetiva: function (y) { var z = this.cfg(); return z.hora || b().horaDoEstilo(z.estilo, { lat: y.lat, lon: y.lon, data: z.data, fuso: this.fuso(y) }); },
ambiente: function () {
var y = this.cfg(), z = this.local(), A = b(), B = this.horaEfetiva(z), C = this.fuso(z);
var D = A.sol({ lat: z.lat, lon: z.lon, data: y.data, hora: B, fuso: C, norte: z.norte }) || { elevacao: 45, azimute: 0, direcao: [0, 0.7071, -0.7071] };
var E = A.iluminanciaSolar(D.elevacao, y.nuvens), F = A.corSolar(D.elevacao);
var G = A.ceu({ largura: 256, altura: 128, elevacao: D.elevacao, solDir: D.direcao, nuvens: y.nuvens });
return { local: z, hora: B, fuso: C, sol: { elevacao: D.elevacao, azimute: D.azimute, direcao: D.direcao, lux: E, cor: F.cor, K: F.K }, ceu: G };
},
_estadoEditor: function () { try { var y = c().editarEstado(); return y ? y.estado : null; } catch (z) { return null; } },
_facesParede: function (y) {
var z = {}, A = this._nomesProjeto(y);
h(y && y.caixas).forEach(function (B) {
if (!B || B.tipo !== "parede") return;
var C = { fora: "", dentro: "" }, D = B.tipoParede && h(B.tipoParede.camadas);
if (D && D.length) {
var E = D.filter(function (G) { return G.face === "fora"; }), F = D.filter(function (G) { return G.face === "dentro"; });
if (E.length) C.fora = i(E[0].material || E[0].rotulo || E[0].servico);
if (F.length) C.dentro = i(F[F.length - 1].material || F[F.length - 1].rotulo || F[F.length - 1].servico);
}
if (A[B.id]) { C.fora = A[B.id]; C.dentro = A[B.id]; }
z[B.id] = { fora: C.fora, dentro: C.dentro, rotY: j(B.rotY, 0), inv: !!B.inverterFaces };
});
h(y && y.ambientes).forEach(function (B) {
var C = i(B && B.acabParede).trim(); if (!C || !B.calc) return;
h(B.calc.lados).forEach(function (D) { var E = D && D.fonte; if (E && E.tipo === "parede" && z[E.id] && (E.face === "fora" || E.face === "dentro")) z[E.id][E.face] = C; });
});
return z;
},
_materiaisEditor: function (y) {
var z = {}, A = this._nomesProjeto(y);
Object.keys(y || {}).forEach(function (B) { var C = y[B]; if (!h(C).length) return; C.forEach(function (D) { if (D && D.id != null && typeof D.material === "string" && D.material.trim()) z[D.id] = D.material.trim(); }); });
Object.keys(A).forEach(function (B) { z[B] = A[B]; });
return z;
},
_nomesProjeto: function (y) { try { var z = a.BimMateriaisUI; return z && z.ativo() && z.nomesDasPecas ? z.nomesDasPecas(y) : {}; } catch (A) { return {}; } },
_projeto: function (y) { try { var z = a.BimPinturaPeca, A = y && z ? z.renderDe(y, b()) : null; if (A) return A; } catch (C) { } try { var B = a.BimMateriaisUI; return y && B && B.ativo() && B.renderDe ? B.renderDe(y) : null; } catch (C) { return null; } },
_peca: function (y, z, A, B) {
var C = y.userData.matOrig || y.material, D = [], E = A[y.userData.expressID];
if (y.userData.agua) D.push(i(C && C.userData && C.userData.nomeMaterial) || "Água");
if (z.mid === "edit" && B && B[y.userData.expressID]) D.push(B[y.userData.expressID]);
h(E && E.materiais).forEach(function (H) { var I = i(H && H.n).trim(); if (I && D.indexOf(I) < 0) D.push(I); });
var F = C && C.userData && C.userData.nomeMaterial; if (F && D.indexOf(F) < 0) D.push(F);
var G = C && C.userData && C.userData.rgba;
return { materiais: D, ifc: i(y.userData.tipo).toUpperCase(), alfa: C && C.transparent ? j(C.opacity, 1) : (G ? j(G[3], 1) : 1), cor: G && z.mid !== "edit" ? [G[0], G[1], G[2]] : null, cortina: this._cortinaMovel(E) };
},
_cortinaMovel: function (y) {
var z = y && y.familia; if (!z || !/cortina/i.test(String(z.famId || ""))) return false;
return !/persiana|rolo|romana/i.test(String(z.tipoId || "") + " " + String((y && y.nome) || ""));
},
_params: function (y, z, A) {
var B = b(), C = this._projeto(A) || B.parametros(y, { cor: z && z.cor, nome: A });
if (!C) return null;
C.espessuraVolume = C.id === "agua" ? C.espessura : 0;
var D = C.textura, E = d();
if (D && D.tipo === "cc0") {
var F = E && E.BIB && E.BIB[D.slug];
if (F) { D.arquivos = E.arquivos(D.slug, false); D.escala = F.m * (D.escalaProjeto > 0 ? D.escalaProjeto : 1); D.asp = F.asp || 1; var G = B.material(y); D.tinta = C.projeto || (G && (G.corDoModelo !== "nunca" || G.tintaBiblioteca)) ? E.tinta(C.corSrgb, D.slug) : [1, 1, 1];
D.alvoSrgb = C.corSrgb.slice(); D.mediaSrgb = F.media.slice(); D.natural = !!F.natural; D.metal = F.metal || 0;
var H = D.tinta;
if (H && !(H[0] === 1 && H[1] === 1 && H[2] === 1)) {
var I = E._lin, J = [0, 1, 2].map(function (M) { return I(C.corSrgb[M]) / Math.max(I(F.media[M]), 0.002); });
if (J.some(function (M) { return M < 0.2 || M > 5; })) {
var K = Math.max(0.2126 * I(F.media[0]) + 0.7152 * I(F.media[1]) + 0.0722 * I(F.media[2]), 0.002);
D.tinta = [0, 1, 2].map(function (M) { return Math.min(8, Math.max(0.004, I(C.corSrgb[M]) / K)); });
}
} }
else C.textura = null;
} else if (D && D.tipo === "rejunte") {
var L = [D.peca[0], D.peca[1], D.junta, C.corSrgb.map(function (M) { return M.toFixed(2); }).join(","), C.rugosidade].join("|");
this._rej = this._rej || {};
if (!this._rej[L]) this._rej[L] = B.rejunte({ peca: D.peca, junta: D.junta, corJunta: D.corJunta, corPeca: C.corSrgb, rugosidade: C.rugosidade, rugJunta: D.rugJunta, variacao: D.variacao, tamanho: 1024 });
D.mapas = this._rej[L];
}
return C;
},
_luzesFamilias: function (y, z, A, B, C, D) {
var E = this;
h(z && z.familias).forEach(function (F) {
var G = y.familiaCategoria ? y.familiaCategoria(F.famId) : null; if (G !== "luminaria") return;
var H = y.familiaAvaliar ? y.familiaAvaliar(F.famId, F.tipoId, F.inst) : null; if (!H || !H.valores) return;
var I = a.FamiliasRA && a.FamiliasRA.obter ? a.FamiliasRA.obter(F.famId, true) : null;
if (a.FamiliasLuz && a.FamiliasLuz.ehLuz(H.valores)) {
var J = (I ? I.nome : "Luminária") + (H.tipo ? " — " + H.tipo.nome : "") + " (" + F.id + ")";
var K = a.FamiliasLuz.luzes(H.valores, { x: F.x - A[0], y: F.y - A[1], z: F.z - A[2], rotY: F.rotY }, { id: "edit:" + F.id, nome: J }, B);
K.luzes.forEach(function (M) { M.famInst = F.id; C.push(M); });
if (K.pendente) D.push({ id: F.id, nome: J, pendente: K.pendente });
return;
}
var L = B.luzDaLuminaria(H.valores, { x: F.x - A[0], y: F.y - A[1], z: F.z - A[2], rotY: F.rotY }, { id: "edit:" + F.id, nome: (I ? I.nome : "Luminária") + (H.tipo ? " — " + H.tipo.nome : "") + " (" + F.id + ")" });
if (H.valores.Altura_montagem == null) L = E._luzNaPeca(L, F, H.valores, I ? I.nome : "", A, B);
C.push(L);
});
},
_luzNaPeca: function (y, z, A, B, C, D) {
var E = c(), F = E && E.renderFonte ? E.renderFonte() : null, G = String(z.id), H = Infinity, I = -Infinity; if (!F || !F.scene) return y;
F.scene.traverse(function (L) {
var M = L.isMesh && L.geometry && L.userData, N = M && M.expressID != null ? String(M.expressID) : ""; if (!N || N.indexOf(G) !== 0 || /[A-Za-z0-9]/.test(N.charAt(G.length))) return;
if (!L.geometry.boundingBox) L.geometry.computeBoundingBox(); var O = L.geometry.boundingBox, P = L.matrixWorld.elements, Q;
for (Q = 0; Q < 8; Q++) { var R = P[1] * (Q & 1 ? O.max.x : O.min.x) + P[5] * (Q & 2 ? O.max.y : O.min.y) + P[9] * (Q & 4 ? O.max.z : O.min.z) + P[13] - C[1]; if (R < H) H = R; if (R > I) I = R; }
});
if (!(I >= H) || (y.posicao[1] > H - 0.35 && y.posicao[1] < I + 0.35)) return y;
var J = {}; Object.keys(A).forEach(function (L) { J[L] = A[L]; }); J.Tipo_luz = "pendente"; J.Altura_montagem = 0;
var K = D.luzDaLuminaria(J, { x: y.posicao[0], y: 0, z: y.posicao[2], rotY: y.rotY }, { id: y.id, nome: y.nome, circuito: y.circuito });
K.posicao = [y.posicao[0], /pendente|plafon|trilho/i.test(B) ? H - 0.02 : I - H > 0.3 ? I - 0.12 : (H + I) / 2, y.posicao[2]];
return K;
},
luzesDaCena: function () {
var y = c(), z = b(), A = [], B = this; if (!y || !z || !z.luzDaLuminaria) return A;
this._luzesFamilias(y, this._estadoEditor(), [0, 0, 0], z, A, []);
return A.filter(function (C) { return B.luzLigada(C.id); });
},
_imagemDe: function (y) {
if (a.PanoMat && a.PanoMat.garantir) a.PanoMat.garantir(y);
var z = y.image; if (!z || !z.data || !z.width) return z;
if (y.userData && y.userData.tela) return y.userData.tela;
var A = document.createElement("canvas"); A.width = z.width; A.height = z.height;
var B = A.getContext("2d"), C = B.createImageData(z.width, z.height); C.data.set(new Uint8ClampedArray(z.data.buffer, z.data.byteOffset, z.width * z.height * 4)); B.putImageData(C, 0, 0);
if (y.userData) y.userData.tela = A; return A;
},
extrair: function (y) {
var z = this._extracao(y), A; if (!z) return null;
for (A = 0; A < z.n; A++) z.uma(A);
return z.fim();
},
extrairAosPoucos: function (y, z) {
var A = this, B = this._extracao(y), C = 0, D = 0;
if (!B) return Promise.resolve(null);
return new Promise(function (E, F) {
function G() {
try {
if (z && !z()) { E(null); return; }
var H = Date.now(), I = D ? Math.min(200, Math.max(12, H - D)) : 12; while (C < B.n && Date.now() - H < I) B.uma(C++);
if (C < B.n) { D = Date.now(); setTimeout(G, 0); return; }
E(B.mudou() ? A.extrair(y) : B.fim());
} catch (J) { F(J); }
}
G();
});
},
_extracao: function (y) {
var z = (y && y.poses) || null;
var A = c(), B = A && A.renderFonte ? A.renderFonte() : null, C = b(), D = this;
if (!B || !C || !C.biblioteca()) return null;
try { if (B.modelRoot) B.modelRoot.updateMatrixWorld(true); } catch (_) {}
var E = B.origem ? [B.origem[0], B.origem[1], B.origem[2]] : null;
if (!E) { var F = [0, 0, 0], G = 0; B.modelos.forEach(function (_) { _.grupo.children.forEach(function ($) { if ($.isMesh) { var aa = $.matrixWorld.elements; F[0] += aa[12]; F[1] += aa[13]; F[2] += aa[14]; G++; } }); }); E = G ? F.map(function (_) { return Math.round(_ / G); }) : [0, 0, 0]; }
var H = new w(E), I = this.trocas(), J = this._estadoEditor(), K = this._facesParede(J), L = this._materiaisEditor(J), M = [], N = [], O = {}, P = [];
var Q = {};
function R(_, $, aa, ba) {
var ca = D._params(_, $, aa); if (!ca) return null;
var da = _ + "|" + C.srgbParaHex(ca.corSrgb) + "|" + (ca.textura && ca.textura.tipo === "rejunte" ? ca.textura.peca.join("x") : "") + (ca.projeto ? "|proj:" + ca.projeto : "") + (ba || "");
Q[da] = 1;
return H.grupo(da, ca);
}
function S(_, $) {
var aa = { materiais: $ ? [$] : _.materiais, ifc: _.ifc, alfa: _.alfa, cor: _.cor, n: 1 };
var ba = C.mapear(aa, I); M.push(aa);
return { id: ba.id, nome: $ || (aa.materiais[0] || "") };
}
var T = false; try { T = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (_) {}
function U() { var _ = []; B.modelos.forEach(function ($) { if ($.visivel === false || !$.grupo || $.grupo.visible === false) return; $.grupo.children.forEach(function (aa) { _.push(aa, $); }); }); return _; }
var V = U(), W = new Map();
var X = D._cameraDe(B, E);
function Y(_) {
var $ = V[_ * 2], aa = V[_ * 2 + 1], ba = W.get(aa);
if (!ba) { ba = {}; h(aa.elementos).forEach(function (ya) { ba[ya.id] = ya; }); W.set(aa, ba); }
if (!$.isMesh || $.userData.expressID == null || $.visible === false || $.userData.marcador || $.userData.desconexao) return;
if (z && z[$.uuid]) $ = { isMesh: true, geometry: $.geometry, material: $.material, userData: $.userData, uuid: $.uuid, matrixWorld: { elements: z[$.uuid] } };
var ca = i($.userData.tipo).toUpperCase(); if (s[ca]) return;
if (T && aa.mid === "edit" && (ca === "IFCGEOGRAPHICELEMENT" || ca === "IFCSITE")) return;
var da = $.userData.matOrig || $.material;
if (!da || !(da.isMeshStandardMaterial || da.isMeshPhysicalMaterial || da.isMeshLambertMaterial || da.isMeshPhongMaterial)) return;
var ea = D._peca($, aa, ba, L);
if (ca === "IFCLIGHTFIXTURE" && aa.mid !== "edit") {
var fa = aa.mid + ":" + $.userData.expressID, ga = H.caixa($), ha = O[fa];
if (!ha) O[fa] = { min: ga.min, max: ga.max, nome: (ba[$.userData.expressID] || {}).nome || "Luminária (IFC)", uid: fa };
else for (var _ = 0; _ < 3; _++) { ha.min[_] = Math.min(ha.min[_], ga.min[_]); ha.max[_] = Math.max(ha.max[_], ga.max[_]); }
}
var ia = null; try { ia = ($.userData.planta || $.userData.gramado) && a.BimPlantas && a.BimPlantas.paraRender ? a.BimPlantas.paraRender($, B) : null; } catch (ya) { ia = null; }
if (ia) { ia.forEach(function (ya, za) { var Aa = H.grupo(ya.chave, ya.params); M.push({ materiais: [ya.params.nome], ifc: ca, alfa: 1, n: 1, proprio: true, revest: ya.params.nome }); H.malha({ geometry: ya.geo, matrixWorld: $.matrixWorld, uuid: $.uuid + ":" + za }, function () { return Aa; }, !!ya.geo.attributes.uv); }); return; }
if ($.userData.revest) { D._revestimento(H, $, da, S, R, M); return; }
if (da.map && da.map.image && $.geometry.attributes.uv && !(da.userData && da.userData.tex)) {
var ja = "proprio:" + da.uuid + (ea.cortina ? "|cortina" : ""), ka = da.userData && da.userData.pano && da.transparent ? Math.max(0, 1 - j(da.opacity, 1)) : 0;
if (!H.grupos[ja]) H.grupo(ja, { id: "proprio", nome: "Material do objeto importado", cor: [da.color.r, da.color.g, da.color.b], corSrgb: [1, 1, 1], rugosidade: j(da.roughness, 0.6), metalicidade: j(da.metalness, 0), ior: 1.5, transmissao: ka, espessura: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5, relevo: 0, textura: { tipo: "imagem", imagem: D._imagemDe(da.map), repeat: [da.map.repeat.x, da.map.repeat.y], offset: [da.map.offset.x, da.map.offset.y] } });
if (ea.cortina) H.grupos[ja].cortina = true;
M.push({ materiais: ["Material do objeto importado"], ifc: ca, alfa: 1, n: 1, proprio: true });
H.malha($, function () { return H.grupos[ja]; }, true);
return;
}
H._parede = ca === "IFCWALL" || ca === "IFCWALLSTANDARDCASE";
if (ca === "IFCGEOGRAPHICELEMENT" || ca === "IFCSITE") H.terreno = true;
var la = aa.mid === "edit" ? K[$.userData.expressID] : null;
if (la && (la.fora || la.dentro)) {
var ma = Math.sin(la.rotY), na = Math.cos(la.rotY), oa = la.inv ? -1 : 1;
var pa = S(ea, la.fora || ea.materiais[0]), qa = S(ea, la.dentro || ea.materiais[0]);
var ra = R(pa.id, ea, pa.nome), sa = R(qa.id, ea, qa.nome);
H.malha($, function (ya, za) { var Aa = (ya[za * 3] * ma + ya[za * 3 + 2] * na) * oa; return Aa > 0.5 ? sa : ra; });
return;
}
var ta = S(ea, null), ua = R(ta.id, ea, ta.nome, ea.cortina ? "|cortina" : "");
if (ua && ea.cortina) ua.cortina = true;
if (ua) H.malha($, function () { return ua; });
if (ta.id === "agua") H.aguas.push(H.caixa($));
if ($.userData.piscina) { var va = H.caixa($), wa = H.piscinas[$.userData.expressID]; if (!wa) H.piscinas[$.userData.expressID] = va; else for (var xa = 0; xa < 3; xa++) { wa.min[xa] = Math.min(wa.min[xa], va.min[xa]); wa.max[xa] = Math.max(wa.max[xa], va.max[xa]); } }
}
function Z() {
try {
B.scene.traverse(function (la) {
if (!la.isMesh || !la.userData || la.userData.p4Pintura == null || la.visible === false) return;
var ma = h(J && J.caixas).filter(function (sa) { return sa.id === la.userData.p4Pintura; })[0], na = ma && ma.pinturas && ma.pinturas[la.userData.face + "|" + la.userData.regiao];
var oa = i(na && na.material) || i(la.userData.matNome) || "Pintura acrílica", pa = { materiais: [oa], ifc: "IFCCOVERING", alfa: 1, cor: null };
var qa = S(pa, oa), ra = R(qa.id, pa, oa);
if (ra) H.malha(la, function () { return ra; });
});
} catch (la) {}
try {
var _ = function (la, ma) { var na = new Array(16), oa, pa, qa; for (pa = 0; pa < 4; pa++) for (oa = 0; oa < 4; oa++) { var ra = 0; for (qa = 0; qa < 4; qa++) ra += la[qa * 4 + oa] * ma[pa * 4 + qa]; na[pa * 4 + oa] = ra; } return na; };
B.scene.traverse(function (la) {
if (!la.isMesh || !la.userData || !la.userData.infSolido || la.userData.infLimpa || la.visible === false) return;
var ma = la.parent, na = false; while (ma) { if (ma.visible === false) { na = true; break; } ma = ma.parent; } if (na) return;
var oa = i(la.userData.matNome) || "Concreto armado", pa = { materiais: [oa], ifc: "IFCCIVILELEMENT", alfa: 1, cor: null }, qa = S(pa, oa), ra = R(qa.id, pa, oa);
if (!ra) return;
if (la.isInstancedMesh) {
var sa = la.matrixWorld.elements, ta = la.instanceMatrix && la.instanceMatrix.array, ua = Math.min(la.count || 0, ta ? ta.length / 16 : 0), va;
for (va = 0; va < ua; va++) { var wa = _(sa, Array.prototype.slice.call(ta, va * 16, va * 16 + 16)); H.malha({ geometry: la.geometry, matrixWorld: { elements: wa }, uuid: la.uuid + ":" + va }, function () { return ra; }); }
} else H.malha(la, function () { return ra; });
});
} catch (la) {}
h(J && J.ambientes).forEach(function (la) {
var ma = la && la.calc; if (!ma || !h(ma.contorno).length) return;
[["acabPiso", ma.base + 0.003, 1], ["acabForro", ma.topo - 0.003, -1]].forEach(function (na) {
var oa = i(la[na[0]]).trim(); if (!oa) return;
if (a.BimRevestCena && a.BimRevestCena.volumeDoComodo && a.BimRevestCena.volumeDoComodo(la, na[0])) return;
if (na[0] === "acabForro" && /c[eé]u\s*aberto|sem\s+forro|^aberto$|descoberto/i.test(oa)) return;
var pa = { materiais: [oa], ifc: "IFCCOVERING", alfa: 1, cor: null }, qa = S(pa, oa), ra = R(qa.id, pa, oa);
var sa = na[0] === "acabPiso" && a.BimRevestCena && a.BimRevestCena.pisoLivre ? a.BimRevestCena.pisoLivre(la, []) : null;
if (ra && sa) sa.forEach(function (ta) { D._pelicula(H, ra, ta, [], na[1], na[2]); });
else if (ra) D._pelicula(H, ra, ma.contorno, ma.furos, na[1], na[2]);
});
});
D._luzesFamilias(A, J, E, C, N, P);
var $ = D.cfg();
H._parede = false;
var aa = false; try { aa = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (la) {}
if (aa) H.terreno = true;
if ($.chao !== "nenhum" && !H.terreno && isFinite(H.min[0])) {
var ba = C.material($.chao) ? $.chao : "grama", ca = (isFinite(H.yParede) ? H.yParede : H.min[1]) - 0.004;
var da = [(H.min[0] + H.max[0]) / 2, (H.min[2] + H.max[2]) / 2], ea = Math.max(40, 5 * Math.max(H.max[0] - H.min[0], H.max[2] - H.min[2]));
var fa = { materiais: [], ifc: "", alfa: 1, cor: null }, ga = R(ba, fa, "", "|chao");
var ha = [];
H.aguas.concat(Object.keys(H.piscinas).map(function (la) { return H.piscinas[la]; })).filter(function (la) { return la.min[1] < ca; }).map(function (la) { return [la.min[0], la.min[2], la.max[0], la.max[2]]; }).forEach(function (la, ma, na) {
if (na.some(function (oa, pa) { return pa !== ma && oa[0] <= la[0] && oa[1] <= la[1] && oa[2] >= la[2] && oa[3] >= la[3] && (pa < ma || oa[0] < la[0] || oa[1] < la[1] || oa[2] > la[2] || oa[3] > la[3]); })) return;
ha.push([{ x: la[0] + E[0], z: la[1] + E[2] }, { x: la[2] + E[0], z: la[1] + E[2] }, { x: la[2] + E[0], z: la[3] + E[2] }, { x: la[0] + E[0], z: la[3] + E[2] }]);
});
if (ga) ga.chao = true;
if (ga) D._pelicula(H, ga, [{ x: da[0] - ea + E[0], z: da[1] - ea + E[2] }, { x: da[0] + ea + E[0], z: da[1] - ea + E[2] }, { x: da[0] + ea + E[0], z: da[1] + ea + E[2] }, { x: da[0] - ea + E[0], z: da[1] + ea + E[2] }], ha, ca + E[1], 1);
H.chao = { id: ba, y: ca + E[1], raio: ea };
}
Object.keys(O).forEach(function (la) {
var ma = O[la], na = [];
try { h(A.propriedades(la)).forEach(function (oa) { h(oa && oa.props).forEach(function (pa) { na.push(pa); }); }); } catch (oa) {}
N.push(C.luzDeCaixa(ma, na, { id: la, nome: ma.nome }));
});
var ia = C.conferencia(M.filter(function (la) { return !la.proprio; }), I);
var ja = M.filter(function (la) { return la.proprio && !la.revest; }).length, ka = {};
M.forEach(function (la) { if (la.revest) ka[la.revest] = (ka[la.revest] || 0) + 1; });
Object.keys(ka).sort().forEach(function (la) { ia.push({ chave: "revest:" + la, modelo: la, id: "revest", nome: "A aparência do próprio revestimento", fonte: "proprio", termo: "", casou: true, pecas: ka[la], fixo: true }); });
H.ordem.forEach(function (la) { var ma = H.grupos[la], na = H.materiais[ma.mat]; if (ma.cor && ma.cor.n) na.corMedia = D._corMedia(ma.cor, na); });
if (ja) ia.push({ chave: "proprio", modelo: "Objetos importados com textura própria", id: "proprio", nome: "A aparência do próprio objeto", fonte: "proprio", termo: "", casou: true, pecas: ja, fixo: true });
ia.forEach(function (la) { var ma = la.chave && la.chave.indexOf("m:") === 0 ? D._projeto(la.modelo) : null; if (ma) { la.fonte = "projeto"; la.casou = true; la.nome = "Material do projeto: " + ma.nome; la.projeto = ma.projeto; la.fixo = true; } });
D._ext = { origem: E, grupos: H.final(), materiais: H.materiais, luzes: N, luzesPendentes: P , conferencia: ia, camera: X, triangulos: H.tri, chao: H.chao || null, infra: aa };
return D._ext;
}
return { n: V.length / 2, uma: Y, fim: Z, mudou: function () { var _ = U(), $; if (_.length !== V.length) return true; for ($ = 0; $ < _.length; $++) if (_[$] !== V[$]) return true; return false; } };
},
_cameraDe: function (y, z) {
var A = y.camera, B = y.alvo;
return { tipo: "perspectiva", pos: [A.position.x - z[0], A.position.y - z[1], A.position.z - z[2]], quat: [A.quaternion.x, A.quaternion.y, A.quaternion.z, A.quaternion.w],
fov: A.fov || 50, near: A.near, far: A.far, aspecto: A.aspect, alvo: B ? [B.x - z[0], B.y - z[1], B.z - z[2]] : null };
},
_revestimento: function (y, z, A, B, C, D) {
var E = z.userData.revest, F = z.geometry && z.geometry.rev, G = i(E.material) || "Revestimento", H = d(), I, J, K;
if (!E.item || !F) { var L = { materiais: [G], ifc: "IFCCOVERING", alfa: 1, cor: null }, M = B(L, G); J = C(M.id, L, G); if (J) y.malha(z, function () { return J; }); return; }
I = F.slug && H && H.BIB ? H.BIB[F.slug] : null; K = ["revest", F.slug || "", F.rug, F.met, F.ns, F.slug && I ? "" : A.color.getHexString()].join("|");
J = y.grupo(K, { id: "revest", nome: G, cor: I ? [1, 1, 1] : [A.color.r, A.color.g, A.color.b], corSrgb: [1, 1, 1], rugosidade: j(F.rug, 0.8), metalicidade: j(F.met, 0), ior: 1.5, transmissao: 0, espessura: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5,
relevo: j(F.ns, 1), vertice: true, slug: F.slug || "", textura: I ? { tipo: "cc0", slug: F.slug, arquivos: H.arquivos(F.slug, false), escala: I.m, asp: I.asp || 1, tinta: [1, 1, 1] } : null });
D.push({ materiais: [G], ifc: "IFCCOVERING", alfa: 1, n: 1, proprio: true, revest: G });
y.malha(z, function () { return J; }, I ? [I.m, I.m * (I.asp || 1)] : true);
},
_corMedia: function (y, z) {
var A = d(), B = z.slug && A && A.BIB ? A.BIB[z.slug] : null, C = [0, 0, 0], D = 0, E, F, G = 3 * Math.max(1, Math.floor(y.n / 3 / 4000));
for (E = 0; E + 2 < y.n; E += G) { for (F = 0; F < 3; F++) C[F] += y.a[E + F]; D++; }
return C.map(function (H, I) { return Math.min(0.9, Math.max(0.01, H / Math.max(1, D) * (B ? A._lin(B.media[I]) : z.cor[I]))); });
},
_pelicula: function (y, z, A, B, C, D) {
var E = h(A).map(function (P) { return [j(P.x, 0), j(P.z, 0)]; });
if (E.length < 3) return;
var F = this._triangular(E, h(B).map(function (P) { return h(P).map(function (Q) { return [j(Q.x, 0), j(Q.z, 0)]; }); }));
if (!F) return;
var G = y.o, H = d(), I = [0, 0], J = z.nv, K = F.pts, L = null;
if (z.tipo) { var M = [], N = []; K.forEach(function (P) { M.push(P[0] - G[0], C - G[1], P[1] - G[2]); N.push(0, D, 0); }); L = g(M, N, F.idx, null, z, [0, 0, 0], { superficie: true }); }
K.forEach(function (P, Q) {
var R = P[0] - G[0], S = C - G[1], T = P[1] - G[2];
z.pos.reservar(3); z.nor.reservar(3); z.uv.reservar(2);
z.pos.a[z.pos.n++] = R; z.pos.a[z.pos.n++] = S; z.pos.a[z.pos.n++] = T;
z.nor.a[z.nor.n++] = 0; z.nor.a[z.nor.n++] = D; z.nor.a[z.nor.n++] = 0;
if (L) { z.uv.a[z.uv.n++] = L[Q * 2]; z.uv.a[z.uv.n++] = L[Q * 2 + 1]; }
else if (H && H.uvPlanar) { H.uvPlanar(R, S, T, 0, D, 0, 1, 1, I, 0); z.uv.a[z.uv.n++] = I[0]; z.uv.a[z.uv.n++] = I[1]; } else { z.uv.a[z.uv.n++] = R; z.uv.a[z.uv.n++] = T; }
z.nv++;
});
for (var O = 0; O < F.idx.length; O += 3) { z.idx.reservar(3); z.idx.a[z.idx.n++] = J + F.idx[O]; z.idx.a[z.idx.n++] = J + F.idx[O + (D < 0 ? 2 : 1)]; z.idx.a[z.idx.n++] = J + F.idx[O + (D < 0 ? 1 : 2)]; }
y.tri += F.idx.length / 3;
},
_triangular: function (y, z) {
function A(X) { var Y = 0; for (var Z = 0; Z < X.length; Z++) { var _ = X[Z], $ = X[(Z + 1) % X.length]; Y += _[0] * $[1] - $[0] * _[1]; } return Y / 2; }
var B = y.slice(); if (A(B) < 0) B.reverse();
h(z).forEach(function (X) {
if (X.length < 3) return; var Y = X.slice(); if (A(Y) > 0) Y.reverse();
var Z = 0; Y.forEach(function (ca, da) { if (ca[0] > Y[Z][0]) Z = da; });
var _ = Y[Z], $ = 0, aa = Infinity; B.forEach(function (ca, da) { var ea = (ca[0] - _[0]) * (ca[0] - _[0]) + (ca[1] - _[1]) * (ca[1] - _[1]); if (ea < aa) { aa = ea; $ = da; } });
var ba = Y.slice(Z).concat(Y.slice(0, Z + 1));
B = B.slice(0, $ + 1).concat(ba, [B[$]], B.slice($ + 1));
});
var C = B.length, D = [], E = []; for (var F = 0; F < C; F++) E.push(F);
function G(X, Y, Z) { return (Y[0] - X[0]) * (Z[1] - X[1]) - (Y[1] - X[1]) * (Z[0] - X[0]); }
function H(X, Y, Z, _) { return G(Y, Z, X) >= -1e-12 && G(Z, _, X) >= -1e-12 && G(_, Y, X) >= -1e-12; }
var I = 0;
while (E.length > 3 && I++ < 20000) {
var J = false;
for (var K = 0; K < E.length; K++) {
var L = E[(K + E.length - 1) % E.length], M = E[K], N = E[(K + 1) % E.length], O = B[L], P = B[M], Q = B[N];
if (G(O, P, Q) <= 1e-12) continue;
var R = true;
for (var S = 0; S < E.length && R; S++) { var T = E[S]; if (T === L || T === M || T === N) continue; var U = B[T]; if ((U[0] === O[0] && U[1] === O[1]) || (U[0] === P[0] && U[1] === P[1]) || (U[0] === Q[0] && U[1] === Q[1])) continue; if (H(U, O, P, Q)) R = false; }
if (!R) continue;
D.push(L, M, N); E.splice(K, 1); J = true; break;
}
if (!J) break;
}
if (E.length === 3) D.push(E[0], E[1], E[2]);
for (var V = 0; V < D.length; V += 3) { var W = D[V + 1]; D[V + 1] = D[V + 2]; D[V + 2] = W; }
return D.length ? { pts: B, idx: D } : null;
},
abrir: function () {
var y = this, z = this._G || a.Gestao;
if (z && z._bimAbrirPainel) z._bimAbrirPainel("render");
var A = document.getElementById("bim-render-corpo");
if (A) A.innerHTML = '<p class="muted" style="font-size:12.5px">Lendo os materiais e as luzes do modelo…</p>';
return b().carregar().then(function () {
var B = y.extrair();
if (!B || (!B.grupos.length && !B.infra)) { if (A) A.innerHTML = '<p class="muted" style="font-size:12.5px">Não há o que renderizar: abra ou modele algo primeiro.</p>'; return false; }
y.renderPainel(); y.aquecer(); return true;
}, function (B) {
if (A) A.innerHTML = '<p style="color:#b91c1c;font-size:12.5px">' + l("alerta") + " A biblioteca de materiais do render não carregou: " + k(B && B.message || B) + "</p>";
return false;
});
},
renderPainel: function () {
var y = document.getElementById("bim-render-corpo"); if (!y) return;
var z = this, A = this.cfg(), B = b(), C = this._ext || this.extrair(), D = this.ambiente(), E = D.local;
var F = this._aparelho(), G = B.planoQualidade(A.qualidade, A.resolucao, F);
var H = '<div data-render="painel" style="font-size:12.5px;display:flex;flex-direction:column;gap:10px">';
H += '<p class="muted" style="margin:0;font-size:11.5px">Render calculado pela simulação da luz (path tracing) a partir do modelo: os materiais, as luminárias e o sol da data e hora da obra. Quanto mais amostras, menos granulado.</p>';
H += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + l("sol") + ' Luz do dia</b></legend><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">';
Object.keys(B.ESTILOS).forEach(function (L) { H += '<button type="button" class="btn sm' + (A.estilo === L ? " primary" : "") + '" data-rd-estilo="' + L + '">' + k(B.ESTILOS[L].nome) + "</button>"; });
H += '</div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><label>Data<br><input type="date" data-rd="data" value="' + k(A.data) + '"></label><label>Hora<br><input type="time" data-rd="hora" value="' + k(D.hora) + '" style="width:92px"></label>' +
'<label>Fuso (UTC)<br><input type="number" data-rd="fuso" value="' + D.fuso + '" min="-5" max="-2" step="1" style="width:56px"></label>' +
'<label style="flex:1;min-width:140px">Nuvens: <span data-rd-txt="nuvens">' + Math.round(A.nuvens * 100) + '%</span><br><input type="range" data-rd="nuvens" min="0" max="100" value="' + Math.round(A.nuvens * 100) + '" style="width:100%"></label></div>';
H += '<div data-rd="sol" style="margin-top:4px;font-size:11.5px">Sol a <b>' + o(D.sol.elevacao, 1) + "°</b> de elevação, azimute " + o(D.sol.azimute, 0) + "° (" + (D.sol.lux > 0 ? o(D.sol.lux / 1000, 0) + " mil lux direto" : "abaixo do horizonte") + ") · " +
(E.presumido ? '<span style="color:#b45309">' + l("alerta", 13) + " " + k(E.fonte) + " — marque o local em Massa e terreno › Implantação</span>" : k(E.fonte) + " (" + o(E.lat, 4) + ", " + o(E.lon, 4) + "; norte " + o(E.norte, 1) + "°)") + "</div>" +
'<div style="margin-top:4px"><label>Chão ao redor <select data-rd="chao">' + [["grama", "Grama"], ["terra", "Terra"], ["piso_intertravado", "Piso intertravado"], ["asfalto", "Asfalto"], ["concreto_estrutural", "Concreto"], ["nenhum", "Nenhum (o modelo já tem terreno)"]].map(function (L) { return '<option value="' + L[0] + '"' + (A.chao === L[0] ? " selected" : "") + ">" + L[1] + "</option>"; }).join("") + '</select></label>' + (C.chao ? ' <span class="muted" style="font-size:11px">na base das paredes, ' + Math.round(C.chao.raio) + " m em volta</span>" : "") + "</div>" + "</fieldset>";
H += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + l("camera") + ' Câmera</b></legend><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end">' +
'<label><input type="checkbox" data-rd="expAuto"' + (A.expAuto ? " checked" : "") + "> Exposição automática</label>" +
'<label>' + (A.expAuto ? "Compensação (EV)" : "EV100") + '<br><input type="number" step="0.5" data-rd="' + (A.expAuto ? "comp" : "ev") + '" value="' + (A.expAuto ? A.comp : A.ev) + '" style="width:64px"></label>' +
'<label>Balanço de branco<br><select data-rd="balanco">' + [["auto", "Automático (pelo estilo)"], ["6500", "6500 K (luz do dia)"], ["5000", "5000 K"], ["4000", "4000 K"], ["3000", "3000 K (luz quente)"]].map(function (L) { return '<option value="' + L[0] + '"' + (String(A.balanco) === L[0] ? " selected" : "") + ">" + L[1] + "</option>"; }).join("") + "</select></label>" +
'<label>Curva de tom<br><select data-rd="tom">' + [["agx", "AgX (natural)"], ["aces", "ACES (contraste)"], ["neutro", "Neutra (cor fiel)"]].map(function (L) { return '<option value="' + L[0] + '"' + (A.tom === L[0] ? " selected" : "") + ">" + L[1] + "</option>"; }).join("") + "</select></label>" +
'<label><input type="checkbox" data-rd="dof"' + (A.dof ? " checked" : "") + '> Profundidade de campo (f/<input type="number" data-rd="fStop" value="' + A.fStop + '" step="0.1" min="1" max="22" style="width:46px">, foco no centro da órbita)</label></div>' +
'<div style="margin-top:4px"><label>Câmera <select data-rd="vista"><option value="">a vista 3D atual</option>' + this._vistas().map(function (L) { return '<option value="' + k(L.id) + '"' + (A.vista === L.id ? " selected" : "") + ">Ponto de vista: " + k(L.nome || L.id) + "</option>"; }).join("") + "</select></label></div></fieldset>";
H += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + l("estrela") + ' Qualidade</b></legend><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end">' +
'<label>Qualidade<br><select data-rd="qualidade">' + Object.keys(B.QUALIDADES).map(function (L) { var M = B.QUALIDADES[L]; return '<option value="' + L + '"' + (A.qualidade === L ? " selected" : "") + ">" + k(M.nome) + " — " + M.amostras + " amostras</option>"; }).join("") + "</select></label>" +
'<label>Resolução<br><select data-rd="resolucao">' + Object.keys(B.RESOLUCOES).map(function (L) { return '<option value="' + L + '"' + (A.resolucao === L ? " selected" : "") + ">" + k(B.RESOLUCOES[L].nome) + "</option>"; }).join("") + "</select></label>" +
'<label><input type="checkbox" data-rd="denoise"' + (A.denoise ? " checked" : "") + "> Reduzir ruído</label></div>" +
'<div style="font-size:11.5px;margin-top:4px">' + G.w + " × " + G.h + " px, " + G.amostras + " amostras, " + G.quiques + " quiques de luz." + (G.aviso ? ' <span style="color:#b45309">' + k(G.aviso) + "</span>" : "") + "</div></fieldset>";
var I = B.lista(), J = C.conferencia.filter(function (L) { return !L.casou; }).length;
H += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + l("paleta") + " Materiais (" + C.conferencia.length + ")</b></legend>" +
(J ? '<div style="color:#b45309;margin-bottom:4px">' + l("alerta", 13) + " " + J + " material(is) do modelo não casaram com a biblioteca: ficam como pintura fosca na cor do modelo. Escolha o material certo.</div>" : '<div class="muted" style="margin-bottom:4px;font-size:11.5px">Todos os materiais do modelo casaram. Troque o que não estiver certo — a troca fica gravada nesta obra.</div>') +
'<table class="tbl" data-render="materiais" style="font-size:12px;width:100%"><thead><tr><th>No modelo</th><th>No render</th><th>Peças</th></tr></thead><tbody>';
C.conferencia.forEach(function (L) {
var M = L.fonte === "troca" ? "trocado por você" : (L.fonte === "nome" ? "pelo nome (“" + L.termo + "”)" : (L.fonte === "classe" ? "pela classe " + L.termo : (L.fonte === "transparencia" ? "peça transparente" : (L.fonte === "proprio" ? "textura do objeto" : (L.fonte === "projeto" ? "Materiais do projeto (Gerenciar)" : "não casou")))));
H += '<tr data-rd-linha="' + k(L.chave) + '"' + (L.casou ? "" : ' data-rd-naocasou="1" style="background:rgba(245,158,11,.12)"') + "><td>" + k(L.modelo) + '<div class="muted" style="font-size:10.5px">' + k(M) + "</div></td><td>" +
(L.fixo ? k(L.nome) : '<select data-rd-troca="' + k(L.chave) + '" style="max-width:190px">' + I.map(function (N) { return '<option value="' + N.id + '"' + (N.id === L.id ? " selected" : "") + ">" + k(N.nome) + "</option>"; }).join("") + '<option value="">— automático —</option></select>') +
"</td><td>" + L.pecas + "</td></tr>";
});
H += "</tbody></table></fieldset>";
H += '<fieldset style="border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 8px;margin:0"><legend><b>' + l("lampada") + " Luminárias (" + C.luzes.length + ")</b></legend>";
if (C.luzesPendentes && C.luzesPendentes.length) H += '<div class="muted" style="font-size:11.5px;margin-bottom:4px">' + C.luzesPendentes.length + ' luminária(s) sem luz: ' + C.luzesPendentes.slice(0, 4).map(function (L) { return k(L.nome) + ' — ' + k(L.pendente); }).join('; ') + '. Troque o tipo (um com lâmpada do catálogo) em Propriedades.</div>';
if (!C.luzes.length) H += '<div class="muted" style="font-size:11.5px">Nenhuma luminária no modelo. Coloque em Instalações › Luminária (o fluxo e a temperatura de cor ficam nos parâmetros do tipo).</div>';
else {
var K = {}; C.luzes.forEach(function (L) { if (L.circuito) K[L.circuito] = 1; });
H += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px"><button type="button" class="btn sm" data-rd-luzes="1">Ligar todas</button><button type="button" class="btn sm" data-rd-luzes="0">Desligar todas</button>' +
Object.keys(K).map(function (L) { return '<button type="button" class="btn sm" data-rd-circ="' + k(L) + '">Circuito ' + k(L) + "</button>"; }).join("") + "</div>";
H += '<table class="tbl" data-render="luzes" style="font-size:12px;width:100%"><tbody>';
C.luzes.forEach(function (L) {
var M = z.luzLigada(L.id);
H += '<tr><td><label><input type="checkbox" data-rd-luz="' + k(L.id) + '"' + (M ? " checked" : "") + "> " + k(L.nome) + "</label></td><td>" + o(L.fluxo, 0) + " lm" + (L.origemFluxo !== "família" ? '<span class="muted" title="' + k(L.origemFluxo) + '">*</span>' : "") + "</td><td>" + L.K + " K</td><td>" + k(L.tipo) + "</td></tr>";
});
H += "</tbody></table>";
}
H += "</fieldset>";
H += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn primary" data-rd-acao="renderizar">' + l("camera") + " Renderizar</button>" +
'<button type="button" class="btn" data-rd-acao="parar">' + l("fechar") + " Parar</button></div>" +
'<div data-render="progresso" style="font-size:12px"></div></div>';
y.innerHTML = H;
this._ligarPainel(y);
this._pintarProgresso();
},
_vistas: function () { try { var y = this._G || a.Gestao; return y && y._bimVistaDaObra ? y._bimVistaDaObra().filter(function (z) { return z && z.id && z.camera; }) : []; } catch (z) { return []; } },
_aplicarVista: function () {
var y = this.cfg(), z = c(); if (!y.vista || !z || !z.aplicarVista) return Promise.resolve(false);
var A = this._vistas().filter(function (B) { return B.id === y.vista; })[0]; if (!A) return Promise.resolve(false);
try { z.aplicarVista(A); } catch (B) { return Promise.resolve(false); }
return new Promise(function (B) { setTimeout(function () { B(true); }, 600); });
},
luzLigada: function (y) { var z = this.cfg().luzes; return !Object.prototype.hasOwnProperty.call(z, y) || !!z[y]; },
_aparelho: function () {
var y = { memoria: 0, toque: false, telaMax: 0, telaW: 1280, telaH: 720 };
try { y.memoria = +navigator.deviceMemory || 0; } catch (A) {}
try { y.toque = !!(a.matchMedia && a.matchMedia("(pointer: coarse)").matches); } catch (A) {}
try { y.telaMax = Math.max(screen.width || 0, screen.height || 0); } catch (A) {}
var z = c() && c().canvasRect ? c().canvasRect() : null;
if (z && z.width > 10) { y.telaW = Math.round(z.width); y.telaH = Math.round(z.height); }
y.fraco = d() && d().aparelhoFraco ? d().aparelhoFraco(y) : false;
return y;
},
_ligarPainel: function (y) {
var z = this, A = this.cfg();
function B(F, G, H) { A[F] = G; z.salvarCfg(); if (H) z.renderPainel(); }
[].forEach.call(y.querySelectorAll("[data-rd-estilo]"), function (F) { F.onclick = function () { A.estilo = F.getAttribute("data-rd-estilo"); A.hora = ""; B("estilo", A.estilo, true); }; });
[].forEach.call(y.querySelectorAll("[data-rd]"), function (F) {
var G = F.getAttribute("data-rd"); if (G === "sol") return;
F.onchange = function () {
var H = F.type === "checkbox" ? F.checked : F.value;
if (G === "nuvens") H = j(H, 15) / 100;
if (G === "ev" || G === "comp" || G === "fStop") H = j(H, 0);
if (G === "fuso") H = Math.max(-5, Math.min(-2, Math.round(j(H, -3))));
if (G === "chao") { A.chao = H; z.salvarCfg(); z.extrair(); }
B(G, H, G !== "comp" && G !== "ev" && G !== "tom" && G !== "denoise");
var I = z._motor;
if (I && (G === "comp" || G === "ev")) I.definirExposicao(A.expAuto ? null : A.ev, A.expAuto ? A.comp : 0);
if (I && G === "tom") I.definirTom(A.tom);
if (I && G === "denoise") I.definirDenoise(A.denoise);
};
if (G === "nuvens") F.oninput = function () { var H = y.querySelector('[data-rd-txt="nuvens"]'); if (H) H.textContent = F.value + "%"; };
});
[].forEach.call(y.querySelectorAll("[data-rd-troca]"), function (F) { F.onchange = function () { z.trocar(F.getAttribute("data-rd-troca"), F.value); z.extrair(); z.renderPainel(); }; });
[].forEach.call(y.querySelectorAll("[data-rd-luz]"), function (F) { F.onchange = function () { var G = {}; G[F.getAttribute("data-rd-luz")] = F.checked; z.luzes(G); }; });
[].forEach.call(y.querySelectorAll("[data-rd-luzes]"), function (F) { F.onclick = function () { var G = F.getAttribute("data-rd-luzes") === "1", H = {}; (z._ext ? z._ext.luzes : []).forEach(function (I) { H[I.id] = G; }); z.luzes(H); z.renderPainel(); }; });
[].forEach.call(y.querySelectorAll("[data-rd-circ]"), function (F) { F.onclick = function () { var G = F.getAttribute("data-rd-circ"), H = (z._ext ? z._ext.luzes : []).filter(function (K) { return K.circuito === G; }), I = !H.every(function (K) { return z.luzLigada(K.id); }), J = {}; H.forEach(function (K) { J[K.id] = I; }); z.luzes(J); z.renderPainel(); }; });
var C = y.querySelector('[data-rd-acao="renderizar"]'); if (C) C.onclick = function () { z.renderizar(); };
if (C && a.BimRenderVivo && a.BimRenderVivo.ligado()) {
var D = document.createElement("button"); D.type = "button"; D.className = "btn"; D.setAttribute("data-rd-acao", "vivo");
D.innerHTML = l("caminhar") + " Render ao vivo"; D.title = "Andar pelo modelo com a imagem de render (parou a câmera, a foto física assume)";
C.parentNode.insertBefore(D, C.nextSibling); D.onclick = function () { a.BimRenderVivo.abrir(); };
}
var E = y.querySelector('[data-rd-acao="parar"]'); if (E) E.onclick = function () { z.parar(); };
},
luzes: function (y) {
var z = this.cfg(); Object.keys(y || {}).forEach(function (A) { z.luzes[A] = !!y[A]; }); this.salvarCfg();
if (this._motor && this._motor.luzesLigadas) { this._motor.luzesLigadas(y); this._motor.continuar(0); }
return true;
},
_carregarMotor: function () {
if (this._modMotor) return Promise.resolve(this._modMotor);
var y = this, z;
try { z = new URL("js/bimrendermotor.js", document.baseURI).href; } catch (A) { z = "js/bimrendermotor.js"; }
return import(z).then(function (A) { y._modMotor = A; return A; });
},
_aba: function () {
var y = this._G || a.Gestao, z = "render-" + (++this._n), A = "Render " + this._n, B = null;
if (y && y._bimVxCriarTela && y._bimVxEst && y._bimVxAtivar) {
B = y._bimVxCriarTela(z, A);
if (B) { B.classList.add("bim-tela-render"); y._bimVxEst().lista.push({ id: z, nome: A, janela: null, tipo: "render" }); y._bimVxAtivar(z); }
}
if (!B) {
B = document.createElement("div");
B.style.cssText = "position:fixed;inset:6vh 6vw;z-index:9000;background:#111;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)";
document.body.appendChild(B);
}
B.style.position = B.style.position || "relative";
B.innerHTML = '<div data-render="barra" style="position:absolute;left:8px;top:8px;right:8px;z-index:3;display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:12px">' +
'<button type="button" class="btn sm" data-rda="png">' + l("baixar") + ' PNG</button><button type="button" class="btn sm" data-rda="prancha">' + l("prancha") + ' Para a prancha</button>' +
'<button type="button" class="btn sm" data-rda="parar">' + l("fechar") + ' Parar</button><button type="button" class="btn sm" data-rda="mais">+ amostras</button>' +
'<span data-render="estado" style="background:rgba(0,0,0,.6);color:#fff;border-radius:6px;padding:3px 8px"></span></div>' +
'<div data-render="palco" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#1b1d20;overflow:hidden"><canvas data-render="canvas" style="max-width:100%;max-height:100%;object-fit:contain"></canvas></div>';
var C = this;
B.querySelector('[data-rda="png"]').onclick = function () { C.baixarPNG(); };
B.querySelector('[data-rda="prancha"]').onclick = function () { C.paraPrancha(); };
B.querySelector('[data-rda="parar"]').onclick = function () { C.parar(); };
B.querySelector('[data-rda="mais"]').onclick = function () { C.mais(); };
this._abaId = z; this._tela = B;
return B;
},
_congelarAnterior: function () {
var y = this._tela, z = this._motor; if (!y || !z || !y.isConnected) return;
try {
var A = document.createElement("img"); A.src = z.imagem(); A.style.cssText = "max-width:100%;max-height:100%;object-fit:contain";
var B = y.querySelector('[data-render="canvas"]'); if (B && B.parentNode) B.parentNode.replaceChild(A, B);
var C = y.querySelector('[data-render="estado"]'); if (C) C.textContent = "Concluído — " + Math.floor(z.pt.samples) + " amostras";
["parar", "mais"].forEach(function (D) { var E = y.querySelector('[data-rda="' + D + '"]'); if (E) E.style.display = "none"; });
} catch (D) {}
},
plano: function () {
var y = this.cfg(), z = b(), A = this._ext, B = this._aparelho(), C = z.planoQualidade(y.qualidade, y.resolucao, B);
var D = this._amb || this.ambiente(), E = y.balanco === "auto" ? z.ESTILOS[y.estilo].balanco : j(y.balanco, 6500), F = z.balancoBranco(E);
var G = JSON.parse(JSON.stringify(A.camera));
if (y.dof && G.alvo) { var H = Math.sqrt(Math.pow(G.alvo[0] - G.pos[0], 2) + Math.pow(G.alvo[1] - G.pos[1], 2) + Math.pow(G.alvo[2] - G.pos[2], 2)); G.dof = { ligado: true, distancia: H, fStop: y.fStop }; }
return { amostras: C.amostras, quiques: C.quiques, w: C.w, h: C.h, tom: y.tom, ev: y.expAuto ? null : y.ev, comp: y.expAuto ? y.comp : 0, wb: [F[0][0], F[0][1], F[0][2], F[1][0], F[1][1], F[1][2], F[2][0], F[2][1], F[2][2]],
denoise: y.denoise, camera: G, qualidade: C.qualidade, aviso: C.aviso, balancoK: E, reduzido: !!C.reduzido, resolucao: C.resolucao };
},
_cenaDe: function (y, z) {
var A = this;
return { grupos: y.grupos, materiais: y.materiais, luzes: y.luzes.map(function (B) { var C = JSON.parse(JSON.stringify(B)); C.ligada = A.luzLigada(B.id); return C; }),
sol: z.sol.lux > 0 ? { direcao: z.sol.direcao, lux: z.sol.lux, cor: z.sol.cor } : null, ceu: { largura: z.ceu.largura, altura: z.ceu.altura, dados: z.ceu.dados }, infra: !!y.infra };
},
aquecer: function () {
var y = this;
if (this._aquecendo || this._motor || !this._ext || this._aparelho().fraco) return Promise.resolve(false);
this._aquecendo = true;
return this._carregarMotor().then(function (z) {
if (!z.suportado().ok || y._motor) return false;
var A = document.createElement("canvas"); A.setAttribute("data-render", "canvas"); A.style.cssText = "max-width:100%;max-height:100%;object-fit:contain";
y._motor = new z.MotorRender(A);
y._amb = y.ambiente();
var B = y._cenaDe(y._ext, y._amb), C = y.plano(); B.grupos = []; B.materiais = []; B.luzes = [];
return y._motor.preparar(B, C).then(function (D) { if (D && !y._motor.ativo && !y._renderPedido) y._motor.aquecer(C); return true; });
})["catch"](function () { return false; }).then(function (z) { y._aquecendo = false; return z; });
},
renderizar: function (y) {
var z = this, A = y || {}, B = this._vez = (this._vez || 0) + 1;
function C() { return z._vez === B; }
this._renderPedido = true;
if (this._motor) this._motor.parar();
this._prog = { amostras: 0, alvo: 0, ativo: true, pronto: false, compilando: true, ev: 12, evAuto: true, semAba: true }; this._pintarProgresso();
function D() { if (C()) { z._prog = null; z._pintarProgresso(); } return null; }
return b().carregar().then(function () { return z._aplicarVista(); }).then(function () { return z.extrairAosPoucos(null, C); }).then(function (E) {
if (!C()) return null;
if (!E || (!E.grupos.length && !E.infra )) { m("Não há o que renderizar: abra ou modele algo primeiro.", "aviso"); return D(); }
z._amb = z.ambiente();
return z._carregarMotor().then(function (F) {
if (!C()) return null;
var G = F.suportado();
if (!G.ok) { m("O render físico não roda neste aparelho: " + G.motivo + " Abra a obra no computador.", "erro", 8000); return D(); }
var H = z.plano();
if (A.amostras) H.amostras = A.amostras;
if (A.w && A.h) { H.w = A.w; H.h = A.h; }
if (A.ev != null) { H.ev = A.ev; H.comp = 0; }
if (A.denoise != null) H.denoise = !!A.denoise;
if (A.luzes) { var I = z.cfg(); Object.keys(A.luzes).forEach(function (O) { I.luzes[O] = !!A.luzes[O]; }); }
z._congelarAnterior();
var J = z._aba(), K = J.querySelector('[data-render="canvas"]');
if (!z._motor) z._motor = new F.MotorRender(K);
else { var L = z._motor.canvas; K.parentNode.replaceChild(L, K); }
var M = z._cenaDe(E, z._amb);
var N = performance.now();
z._prog = { amostras: 0, alvo: H.amostras, ativo: true, pronto: false, compilando: true, ev: H.ev == null ? 12 : H.ev, evAuto: H.ev == null };
z._plano = H; z._pintarProgresso();
z._motor.aoPerder = function () { z._vez++; z._encerrar("A placa de vídeo reiniciou e a foto parou. Clique em Renderizar para fazer de novo."); };
return z._motor.preparar(M, H).then(function (O) {
if (!O || !C()) return null;
z._cena = { info: O, ms: Math.round(performance.now() - N), plano: H };
z._motor.iniciar(H, function (P) { z._prog = P; z._pintarProgresso(); });
n("Render: " + O.triangulos.toLocaleString("pt-BR") + " triângulos, " + E.materiais.length + " materiais, " + E.luzes.length + " luminária(s)." + (O.texturasFalharam ? " " + O.texturasFalharam + " textura(s) não carregaram: ficou a cor do material." : "") + " " + (H.aviso || ""));
return z._cena;
});
});
})["catch"](function (E) { m("O render falhou: " + (E && E.message || E), "erro", 8000); if (C()) z._encerrar(); try { console.error(E); } catch (F) {} return null; });
},
parar: function () { this._vez = (this._vez || 0) + 1; if (this._motor) { this._motor.parar(); if (this._motor.cancelar) this._motor.cancelar(); } this._encerrar(); },
_encerrar: function (y) { var z = this._prog; if (z && !z.pronto) { z.ativo = false; z.compilando = false; z.motivo = y || ""; } this._pintarProgresso(); },
mais: function () { var y = this._motor; if (!y || !y._cenaPronta) return this.renderizar(); y.continuar(Math.max(64, Math.round(y.alvo / 2))); },
estado: function () { var y = this._prog; return y ? { amostras: y.amostras, alvo: y.alvo, pronto: !!y.pronto, ativo: !!y.ativo, compilando: !!y.compilando, msPorAmostra: y.msPorAmostra, ev: y.ev } : { amostras: 0, alvo: 0, pronto: false, ativo: false }; },
_pintarProgresso: function () {
var y = this._prog, z = b(), A;
if (!y) A = "";
else if (y.motivo) A = y.motivo;
else if (y.amostras < 1 && !y.ativo && !y.pronto) A = "Parado antes da primeira amostra. Clique em Renderizar para começar de novo.";
else if (y.amostras < 1) A = "Preparando o motor de render nesta placa de vídeo… (na primeira vez em cada sessão pode levar de 1 a 2 minutos; depois as amostras vêm rápido)";
else { var B = z.estimativa(y.msPorAmostra, y.amostras, y.alvo); A = (y.pronto ? "Pronto: " : (y.ativo ? "" : "Parado: ")) + y.amostras + " de " + y.alvo + " amostras" + (y.pronto ? "" : " · " + B.texto) + " · EV100 " + (Math.round(y.ev * 10) / 10).toLocaleString("pt-BR") + (y.evAuto ? " (automática)" : ""); }
var C = document.querySelector('#bim-render-corpo [data-render="progresso"]');
if (C) C.innerHTML = y ? '<div style="height:6px;background:rgba(127,127,127,.25);border-radius:3px;overflow:hidden;margin-bottom:4px"><div style="height:100%;width:' + Math.round(100 * Math.min(1, y.amostras / Math.max(1, y.alvo))) + '%;background:#2FBF71"></div></div>' + k(A) : "";
var D = this._tela && this._tela.querySelector('[data-render="estado"]'); if (D && !(y && y.semAba)) D.textContent = A;
},
imagemAtual: function () {
var y = this._motor; if (!y || !y.pt || !y.pt.samples) return null;
return { dataUrl: y.imagem("image/png"), largura: y.canvas.width, altura: y.canvas.height, amostras: Math.floor(y.pt.samples), pronto: y.pt.samples >= y.alvo, descritivo: this.descritivo() };
},
descritivo: function () {
var y = this._ext || this.extrair(), z = this._amb || this.ambiente(), A = this.cfg(), B = this._plano || this.plano(), C = this._motor, D = this;
var E = ""; try { var F = a.Store && a.Auth ? a.Store.obter(a.Auth.empresaId(), "obras", this.obraKey()) : null; E = (F && F.nome) || ""; } catch (G) {}
return b().descritivo({
obra: E, estilo: A.estilo, data: A.data, hora: z.hora, fuso: z.fuso, local: { lat: z.local.lat, lon: z.local.lon, fonte: z.local.fonte, norte: z.local.norte },
sol: { elevacao: z.sol.elevacao, azimute: z.sol.azimute, lux: z.sol.lux }, nuvens: A.nuvens, ev: C ? C.evEfetivo() : (A.expAuto ? null : A.ev), balanco: B.balancoK, tom: A.tom,
camera: { tipo: B.camera.tipo, fov: B.camera.fov, posicao: B.camera.pos.map(function (G, H) { return Math.round((G + y.origem[H]) * 1000) / 1000; }), alvo: B.camera.alvo ? B.camera.alvo.map(function (G, H) { return Math.round((G + y.origem[H]) * 1000) / 1000; }) : null, dof: !!(B.camera.dof && B.camera.dof.ligado) },
plano: B, amostras: C ? Math.floor(C.pt.samples) : 0, materiais: y.conferencia,
luzes: y.luzes.map(function (G) { return { id: G.id, nome: G.nome, tipo: G.tipo, fluxo: G.fluxo, K: G.K, circuito: G.circuito, ligada: D.luzLigada(G.id) }; })
});
},
_nomeArquivo: function () { var y = new Date(); return "render-" + this.obraKey().replace(/[^a-z0-9_-]+/gi, "") + "-" + y.getFullYear() + ("0" + (y.getMonth() + 1)).slice(-2) + ("0" + y.getDate()).slice(-2) + "-" + ("0" + y.getHours()).slice(-2) + ("0" + y.getMinutes()).slice(-2) + ".png"; },
baixarPNG: function () {
var y = this.imagemAtual(); if (!y) { m("Ainda não há render para salvar.", "aviso"); return false; }
var z = document.createElement("a"); z.href = y.dataUrl; z.download = this._nomeArquivo(); document.body.appendChild(z); z.click(); setTimeout(function () { if (z.parentNode) z.parentNode.removeChild(z); }, 0);
return true;
},
paraPrancha: function () {
var y = this.imagemAtual(), z = a.Prancha, A = this;
if (!y) { m("Ainda não há render para levar à prancha.", "aviso"); return Promise.resolve(false); }
if (!z || !a.Idb || !a.Store || !a.Auth) { m("O módulo de pranchas não carregou nesta tela.", "erro"); return Promise.resolve(false); }
var B = "render:" + this.obraKey() + ":" + Date.now();
return a.Idb.set(B, y.dataUrl).then(function () {
var C = a.Auth.empresaId(), D = (a.Store.listar(C, "bim_pranchas") || []).filter(function (M) { return M && String(M.obraId || "") === A.obraKey() && M.origem === "render"; });
var E = D[0] || { nome: "Renders", formato: "A3", orientacao: "paisagem", origem: "render", obraId: A.obraKey(), criadoEm: new Date().toISOString(), folhas: [], carimbo: {} };
var F = z.geometria(E.formato || "A3", E.orientacao || "paisagem"), G = F.area, H = y.largura / y.altura, I = G.w, J = I / H;
if (J > G.h - 12) { J = G.h - 12; I = J * H; }
var K = { tipo: "imagem", chave: B, x: Math.round(G.x + (G.w - I) / 2), y: Math.round(G.y + 4), w: Math.round(I), h: Math.round(J), titulo: "Render — " + new Date().toLocaleDateString("pt-BR"), subtitulo: y.amostras + " amostras" };
E.folhas = (E.folhas || []).concat([{ id: "f" + ((E.folhas || []).length + 1), conteudo: "Render", blocos: [K] }]);
if (!E.id) delete E.id;
var L = a.Store.salvar(C, "bim_pranchas", E);
m(L ? "Render na prancha “Renders” (folha " + E.folhas.length + "). Abra em Detalhar › Pranchas do projeto." : "Não consegui salvar a prancha.", L ? "ok" : "erro");
return !!L;
});
},
pixel: function (y, z) { return this._motor ? this._motor.pixel(y, z) : null; },
radiancia: function (y, z, A) { return this._motor ? this._motor.radiancia(y, z, A) : null; },
projetar: function (y, z, A) {
var B = this._ext, C = this._plano; if (!B || !C) return null;
var D = C.camera, E = B.origem, F = [y - E[0] - D.pos[0], z - E[1] - D.pos[1], A - E[2] - D.pos[2]];
var G = D.quat, H = -G[0], I = -G[1], J = -G[2], K = G[3];
var L = 2 * (I * F[2] - J * F[1]), M = 2 * (J * F[0] - H * F[2]), N = 2 * (H * F[1] - I * F[0]);
var O = F[0] + K * L + (I * N - J * M), P = F[1] + K * M + (J * L - H * N), Q = F[2] + K * N + (H * M - I * L);
if (Q >= 0) return null;
var R = 1 / Math.tan(D.fov * Math.PI / 360), S = C.w / C.h;
return { x: 0.5 + 0.5 * (O * R / S) / -Q, y: 0.5 - 0.5 * (P * R) / -Q };
}
};
a.BimRender = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
