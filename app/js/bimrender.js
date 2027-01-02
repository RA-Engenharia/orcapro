/*RA:ad97df63ac9671c992024d3e9acbef81:4fbad8753693a1528ce14d9f8ffd37b6*/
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
var z = y.image; if (!z || !z.data || !z.width) return z;
if (y.userData && y.userData.tela) return y.userData.tela;
var A = document.createElement("canvas"); A.width = z.width; A.height = z.height;
var B = A.getContext("2d"), C = B.createImageData(z.width, z.height); C.data.set(new Uint8ClampedArray(z.data.buffer, z.data.byteOffset, z.width * z.height * 4)); B.putImageData(C, 0, 0);
if (y.userData) y.userData.tela = A; return A;
},
extrair: function (y) {
var z = (y && y.poses) || null;
var A = c(), B = A && A.renderFonte ? A.renderFonte() : null, C = b(), D = this;
if (!B || !C || !C.biblioteca()) return null;
try { if (B.modelRoot) B.modelRoot.updateMatrixWorld(true); } catch (ia) {}
var E = B.origem ? [B.origem[0], B.origem[1], B.origem[2]] : null;
if (!E) { var F = [0, 0, 0], G = 0; B.modelos.forEach(function (ia) { ia.grupo.children.forEach(function (ja) { if (ja.isMesh) { var ka = ja.matrixWorld.elements; F[0] += ka[12]; F[1] += ka[13]; F[2] += ka[14]; G++; } }); }); E = G ? F.map(function (ia) { return Math.round(ia / G); }) : [0, 0, 0]; }
var H = new w(E), I = this.trocas(), J = this._estadoEditor(), K = this._facesParede(J), L = this._materiaisEditor(J), M = [], N = [], O = {}, P = [];
var Q = {};
function R(ia, ja, ka, la) {
var ma = D._params(ia, ja, ka); if (!ma) return null;
var na = ia + "|" + C.srgbParaHex(ma.corSrgb) + "|" + (ma.textura && ma.textura.tipo === "rejunte" ? ma.textura.peca.join("x") : "") + (ma.projeto ? "|proj:" + ma.projeto : "") + (la || "");
Q[na] = 1;
return H.grupo(na, ma);
}
function S(ia, ja) {
var ka = { materiais: ja ? [ja] : ia.materiais, ifc: ia.ifc, alfa: ia.alfa, cor: ia.cor, n: 1 };
var la = C.mapear(ka, I); M.push(ka);
return { id: la.id, nome: ja || (ka.materiais[0] || "") };
}
var T = false; try { T = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (ia) {}
B.modelos.forEach(function (ia) {
if (ia.visivel === false || !ia.grupo || ia.grupo.visible === false) return;
var ja = {}; h(ia.elementos).forEach(function (ka) { ja[ka.id] = ka; });
ia.grupo.children.forEach(function (ka) {
if (!ka.isMesh || ka.userData.expressID == null || ka.visible === false || ka.userData.marcador || ka.userData.desconexao) return;
if (z && z[ka.uuid]) ka = { isMesh: true, geometry: ka.geometry, material: ka.material, userData: ka.userData, uuid: ka.uuid, matrixWorld: { elements: z[ka.uuid] } };
var la = i(ka.userData.tipo).toUpperCase(); if (s[la]) return;
if (T && ia.mid === "edit" && (la === "IFCGEOGRAPHICELEMENT" || la === "IFCSITE")) return;
var ma = ka.userData.matOrig || ka.material;
if (!ma || !(ma.isMeshStandardMaterial || ma.isMeshPhysicalMaterial || ma.isMeshLambertMaterial || ma.isMeshPhongMaterial)) return;
var na = D._peca(ka, ia, ja, L);
if (la === "IFCLIGHTFIXTURE" && ia.mid !== "edit") {
var oa = ia.mid + ":" + ka.userData.expressID, pa = H.caixa(ka), qa = O[oa];
if (!qa) O[oa] = { min: pa.min, max: pa.max, nome: (ja[ka.userData.expressID] || {}).nome || "Luminária (IFC)", uid: oa };
else for (var ra = 0; ra < 3; ra++) { qa.min[ra] = Math.min(qa.min[ra], pa.min[ra]); qa.max[ra] = Math.max(qa.max[ra], pa.max[ra]); }
}
var sa = null; try { sa = (ka.userData.planta || ka.userData.gramado) && a.BimPlantas && a.BimPlantas.paraRender ? a.BimPlantas.paraRender(ka, B) : null; } catch (Ia) { sa = null; }
if (sa) { sa.forEach(function (Ia, Ja) { var Ka = H.grupo(Ia.chave, Ia.params); M.push({ materiais: [Ia.params.nome], ifc: la, alfa: 1, n: 1, proprio: true, revest: Ia.params.nome }); H.malha({ geometry: Ia.geo, matrixWorld: ka.matrixWorld, uuid: ka.uuid + ":" + Ja }, function () { return Ka; }, !!Ia.geo.attributes.uv); }); return; }
if (ka.userData.revest) { D._revestimento(H, ka, ma, S, R, M); return; }
if (ma.map && ma.map.image && ka.geometry.attributes.uv && !(ma.userData && ma.userData.tex)) {
var ta = "proprio:" + ma.uuid + (na.cortina ? "|cortina" : ""), ua = ma.userData && ma.userData.pano && ma.transparent ? Math.max(0, 1 - j(ma.opacity, 1)) : 0;
if (!H.grupos[ta]) H.grupo(ta, { id: "proprio", nome: "Material do objeto importado", cor: [ma.color.r, ma.color.g, ma.color.b], corSrgb: [1, 1, 1], rugosidade: j(ma.roughness, 0.6), metalicidade: j(ma.metalness, 0), ior: 1.5, transmissao: ua, espessura: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5, relevo: 0, textura: { tipo: "imagem", imagem: D._imagemDe(ma.map), repeat: [ma.map.repeat.x, ma.map.repeat.y], offset: [ma.map.offset.x, ma.map.offset.y] } });
if (na.cortina) H.grupos[ta].cortina = true;
M.push({ materiais: ["Material do objeto importado"], ifc: la, alfa: 1, n: 1, proprio: true });
H.malha(ka, function () { return H.grupos[ta]; }, true);
return;
}
H._parede = la === "IFCWALL" || la === "IFCWALLSTANDARDCASE";
if (la === "IFCGEOGRAPHICELEMENT" || la === "IFCSITE") H.terreno = true;
var va = ia.mid === "edit" ? K[ka.userData.expressID] : null;
if (va && (va.fora || va.dentro)) {
var wa = Math.sin(va.rotY), xa = Math.cos(va.rotY), ya = va.inv ? -1 : 1;
var za = S(na, va.fora || na.materiais[0]), Aa = S(na, va.dentro || na.materiais[0]);
var Ba = R(za.id, na, za.nome), Ca = R(Aa.id, na, Aa.nome);
H.malha(ka, function (Ia, Ja) { var Ka = (Ia[Ja * 3] * wa + Ia[Ja * 3 + 2] * xa) * ya; return Ka > 0.5 ? Ca : Ba; });
return;
}
var Da = S(na, null), Ea = R(Da.id, na, Da.nome, na.cortina ? "|cortina" : "");
if (Ea && na.cortina) Ea.cortina = true;
if (Ea) H.malha(ka, function () { return Ea; });
if (Da.id === "agua") H.aguas.push(H.caixa(ka));
if (ka.userData.piscina) { var Fa = H.caixa(ka), Ga = H.piscinas[ka.userData.expressID]; if (!Ga) H.piscinas[ka.userData.expressID] = Fa; else for (var Ha = 0; Ha < 3; Ha++) { Ga.min[Ha] = Math.min(Ga.min[Ha], Fa.min[Ha]); Ga.max[Ha] = Math.max(Ga.max[Ha], Fa.max[Ha]); } }
});
});
try {
B.scene.traverse(function (ia) {
if (!ia.isMesh || !ia.userData || ia.userData.p4Pintura == null || ia.visible === false) return;
var ja = h(J && J.caixas).filter(function (pa) { return pa.id === ia.userData.p4Pintura; })[0], ka = ja && ja.pinturas && ja.pinturas[ia.userData.face + "|" + ia.userData.regiao];
var la = i(ka && ka.material) || i(ia.userData.matNome) || "Pintura acrílica", ma = { materiais: [la], ifc: "IFCCOVERING", alfa: 1, cor: null };
var na = S(ma, la), oa = R(na.id, ma, la);
if (oa) H.malha(ia, function () { return oa; });
});
} catch (ia) {}
try {
var U = function (ia, ja) { var ka = new Array(16), la, ma, na; for (ma = 0; ma < 4; ma++) for (la = 0; la < 4; la++) { var oa = 0; for (na = 0; na < 4; na++) oa += ia[na * 4 + la] * ja[ma * 4 + na]; ka[ma * 4 + la] = oa; } return ka; };
B.scene.traverse(function (ia) {
if (!ia.isMesh || !ia.userData || !ia.userData.infSolido || ia.userData.infLimpa || ia.visible === false) return;
var ja = ia.parent, ka = false; while (ja) { if (ja.visible === false) { ka = true; break; } ja = ja.parent; } if (ka) return;
var la = i(ia.userData.matNome) || "Concreto armado", ma = { materiais: [la], ifc: "IFCCIVILELEMENT", alfa: 1, cor: null }, na = S(ma, la), oa = R(na.id, ma, la);
if (!oa) return;
if (ia.isInstancedMesh) {
var pa = ia.matrixWorld.elements, qa = ia.instanceMatrix && ia.instanceMatrix.array, ra = Math.min(ia.count || 0, qa ? qa.length / 16 : 0), sa;
for (sa = 0; sa < ra; sa++) { var ta = U(pa, Array.prototype.slice.call(qa, sa * 16, sa * 16 + 16)); H.malha({ geometry: ia.geometry, matrixWorld: { elements: ta }, uuid: ia.uuid + ":" + sa }, function () { return oa; }); }
} else H.malha(ia, function () { return oa; });
});
} catch (ia) {}
h(J && J.ambientes).forEach(function (ia) {
var ja = ia && ia.calc; if (!ja || !h(ja.contorno).length) return;
[["acabPiso", ja.base + 0.003, 1], ["acabForro", ja.topo - 0.003, -1]].forEach(function (ka) {
var la = i(ia[ka[0]]).trim(); if (!la) return;
if (a.BimRevestCena && a.BimRevestCena.volumeDoComodo && a.BimRevestCena.volumeDoComodo(ia, ka[0])) return;
if (ka[0] === "acabForro" && /c[eé]u\s*aberto|sem\s+forro|^aberto$|descoberto/i.test(la)) return;
var ma = { materiais: [la], ifc: "IFCCOVERING", alfa: 1, cor: null }, na = S(ma, la), oa = R(na.id, ma, la);
var pa = ka[0] === "acabPiso" && a.BimRevestCena && a.BimRevestCena.pisoLivre ? a.BimRevestCena.pisoLivre(ia, []) : null;
if (oa && pa) pa.forEach(function (qa) { D._pelicula(H, oa, qa, [], ka[1], ka[2]); });
else if (oa) D._pelicula(H, oa, ja.contorno, ja.furos, ka[1], ka[2]);
});
});
this._luzesFamilias(A, J, E, C, N, P);
var V = this.cfg();
H._parede = false;
var W = false; try { W = !!(a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()); } catch (ia) {}
if (W) H.terreno = true;
if (V.chao !== "nenhum" && !H.terreno && isFinite(H.min[0])) {
var X = C.material(V.chao) ? V.chao : "grama", Y = (isFinite(H.yParede) ? H.yParede : H.min[1]) - 0.004;
var Z = [(H.min[0] + H.max[0]) / 2, (H.min[2] + H.max[2]) / 2], _ = Math.max(40, 5 * Math.max(H.max[0] - H.min[0], H.max[2] - H.min[2]));
var $ = { materiais: [], ifc: "", alfa: 1, cor: null }, aa = R(X, $, "", "|chao");
var ba = [];
H.aguas.concat(Object.keys(H.piscinas).map(function (ia) { return H.piscinas[ia]; })).filter(function (ia) { return ia.min[1] < Y; }).map(function (ia) { return [ia.min[0], ia.min[2], ia.max[0], ia.max[2]]; }).forEach(function (ia, ja, ka) {
if (ka.some(function (la, ma) { return ma !== ja && la[0] <= ia[0] && la[1] <= ia[1] && la[2] >= ia[2] && la[3] >= ia[3] && (ma < ja || la[0] < ia[0] || la[1] < ia[1] || la[2] > ia[2] || la[3] > ia[3]); })) return;
ba.push([{ x: ia[0] + E[0], z: ia[1] + E[2] }, { x: ia[2] + E[0], z: ia[1] + E[2] }, { x: ia[2] + E[0], z: ia[3] + E[2] }, { x: ia[0] + E[0], z: ia[3] + E[2] }]);
});
if (aa) aa.chao = true;
if (aa) D._pelicula(H, aa, [{ x: Z[0] - _ + E[0], z: Z[1] - _ + E[2] }, { x: Z[0] + _ + E[0], z: Z[1] - _ + E[2] }, { x: Z[0] + _ + E[0], z: Z[1] + _ + E[2] }, { x: Z[0] - _ + E[0], z: Z[1] + _ + E[2] }], ba, Y + E[1], 1);
H.chao = { id: X, y: Y + E[1], raio: _ };
}
Object.keys(O).forEach(function (ia) {
var ja = O[ia], ka = [];
try { h(A.propriedades(ia)).forEach(function (la) { h(la && la.props).forEach(function (ma) { ka.push(ma); }); }); } catch (la) {}
N.push(C.luzDeCaixa(ja, ka, { id: ia, nome: ja.nome }));
});
var ca = C.conferencia(M.filter(function (ia) { return !ia.proprio; }), I);
var da = M.filter(function (ia) { return ia.proprio && !ia.revest; }).length, ea = {};
M.forEach(function (ia) { if (ia.revest) ea[ia.revest] = (ea[ia.revest] || 0) + 1; });
Object.keys(ea).sort().forEach(function (ia) { ca.push({ chave: "revest:" + ia, modelo: ia, id: "revest", nome: "A aparência do próprio revestimento", fonte: "proprio", termo: "", casou: true, pecas: ea[ia], fixo: true }); });
H.ordem.forEach(function (ia) { var ja = H.grupos[ia], ka = H.materiais[ja.mat]; if (ja.cor && ja.cor.n) ka.corMedia = D._corMedia(ja.cor, ka); });
if (da) ca.push({ chave: "proprio", modelo: "Objetos importados com textura própria", id: "proprio", nome: "A aparência do próprio objeto", fonte: "proprio", termo: "", casou: true, pecas: da, fixo: true });
ca.forEach(function (ia) { var ja = ia.chave && ia.chave.indexOf("m:") === 0 ? D._projeto(ia.modelo) : null; if (ja) { ia.fonte = "projeto"; ia.casou = true; ia.nome = "Material do projeto: " + ja.nome; ia.projeto = ja.projeto; ia.fixo = true; } });
var fa = B.camera, ga = B.alvo;
var ha = { tipo: "perspectiva", pos: [fa.position.x - E[0], fa.position.y - E[1], fa.position.z - E[2]], quat: [fa.quaternion.x, fa.quaternion.y, fa.quaternion.z, fa.quaternion.w],
fov: fa.fov || 50, near: fa.near, far: fa.far, aspecto: fa.aspect, alvo: ga ? [ga.x - E[0], ga.y - E[1], ga.z - E[2]] : null };
this._ext = { origem: E, grupos: H.final(), materiais: H.materiais, luzes: N, luzesPendentes: P , conferencia: ca, camera: ha, triangulos: H.tri, chao: H.chao || null, infra: W };
return this._ext;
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
B.querySelector('[data-rda="mais"]').onclick = function () { if (C._motor) C._motor.continuar(Math.max(64, Math.round(C._motor.alvo / 2))); };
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
return y._motor.preparar(y._cenaDe(y._ext, y._amb)).then(function () { if (!y._motor.ativo && !y._renderPedido) y._motor.aquecer(y.plano()); return true; });
})["catch"](function () { return false; }).then(function (z) { y._aquecendo = false; return z; });
},
renderizar: function (y) {
var z = this, A = y || {};
this._renderPedido = true;
return b().carregar().then(function () { return z._aplicarVista(); }).then(function () {
var B = z.extrair();
if (!B || (!B.grupos.length && !B.infra )) { m("Não há o que renderizar: abra ou modele algo primeiro.", "aviso"); return null; }
z._amb = z.ambiente();
return z._carregarMotor().then(function (C) {
var D = C.suportado();
if (!D.ok) { m("O render físico não roda neste aparelho: " + D.motivo + " Abra a obra no computador.", "erro", 8000); return null; }
var E = z.plano();
if (A.amostras) E.amostras = A.amostras;
if (A.w && A.h) { E.w = A.w; E.h = A.h; }
if (A.ev != null) { E.ev = A.ev; E.comp = 0; }
if (A.denoise != null) E.denoise = !!A.denoise;
if (A.luzes) { var F = z.cfg(); Object.keys(A.luzes).forEach(function (L) { F.luzes[L] = !!A.luzes[L]; }); }
z._congelarAnterior();
var G = z._aba(), H = G.querySelector('[data-render="canvas"]');
if (!z._motor) z._motor = new C.MotorRender(H);
else { var I = z._motor.canvas; H.parentNode.replaceChild(I, H); }
var J = z._cenaDe(B, z._amb);
var K = performance.now();
z._prog = { amostras: 0, alvo: E.amostras, ativo: true, pronto: false, compilando: true, ev: E.ev == null ? 12 : E.ev, evAuto: E.ev == null };
z._plano = E; z._pintarProgresso();
return z._motor.preparar(J).then(function (L) {
z._cena = { info: L, ms: Math.round(performance.now() - K), plano: E };
z._motor.iniciar(E, function (M) { z._prog = M; z._pintarProgresso(); });
n("Render: " + L.triangulos.toLocaleString("pt-BR") + " triângulos, " + B.materiais.length + " materiais, " + B.luzes.length + " luminária(s)." + (L.texturasFalharam ? " " + L.texturasFalharam + " textura(s) não carregaram: ficou a cor do material." : "") + " " + (E.aviso || ""));
return z._cena;
});
});
})["catch"](function (B) { m("O render falhou: " + (B && B.message || B), "erro", 8000); try { console.error(B); } catch (C) {} return null; });
},
parar: function () { if (this._motor) this._motor.parar(); this._pintarProgresso(); },
estado: function () { var y = this._prog; return y ? { amostras: y.amostras, alvo: y.alvo, pronto: !!y.pronto, ativo: !!y.ativo, compilando: !!y.compilando, msPorAmostra: y.msPorAmostra, ev: y.ev } : { amostras: 0, alvo: 0, pronto: false, ativo: false }; },
_pintarProgresso: function () {
var y = this._prog, z = b(), A;
if (!y) A = "";
else if (y.amostras < 1) A = "Preparando o motor de render nesta placa de vídeo… (na primeira vez em cada sessão pode levar de 1 a 2 minutos; depois as amostras vêm rápido)";
else { var B = z.estimativa(y.msPorAmostra, y.amostras, y.alvo); A = (y.pronto ? "Pronto: " : (y.ativo ? "" : "Parado: ")) + y.amostras + " de " + y.alvo + " amostras" + (y.pronto ? "" : " · " + B.texto) + " · EV100 " + (Math.round(y.ev * 10) / 10).toLocaleString("pt-BR") + (y.evAuto ? " (automática)" : ""); }
var C = document.querySelector('#bim-render-corpo [data-render="progresso"]');
if (C) C.innerHTML = y ? '<div style="height:6px;background:rgba(127,127,127,.25);border-radius:3px;overflow:hidden;margin-bottom:4px"><div style="height:100%;width:' + Math.round(100 * Math.min(1, y.amostras / Math.max(1, y.alvo))) + '%;background:#2FBF71"></div></div>' + k(A) : "";
var D = this._tela && this._tela.querySelector('[data-render="estado"]'); if (D) D.textContent = A;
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
