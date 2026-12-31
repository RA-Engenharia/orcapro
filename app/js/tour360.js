/*RA:8f0e1124c9a9bb7121cd18a8886470bd:bc83cede98c8e62073cbe12735af87f5*/
(function (a) {
"use strict";
var b = {};
b.VERSAO_DADOS = 1;
b.ALTURA_CAM_PADRAO = 1.60;
b.PITCH_MIN_MEDIDA = 3;
b.MIRA_GRAUS = 0.5;
b.ERRO_AVISO_PCT = 10;
b.MAX_PONTOS = 40;
b.MAX_HOTSPOTS = 30;
b.MAX_MEDIDAS = 40;
b.PESO_AVISO = 400 * 1024;
b.PESO_PERIGO = 700 * 1024;
b.TOL_PROPORCAO = 0.03;
b.TIPOS_HOTSPOT = ["comentario", "atencao", "pendencia", "aprovado"];
b.ESTADOS = ["rascunho", "publicado"];
var c = Math.PI / 180;
var d = 180 / Math.PI;
function e(r, s) { var t = +r; return isFinite(t) ? t : (s === undefined ? 0 : s); }
function f(r) { return r == null ? "" : String(r); }
function g(r) { return Math.round(r * 100) / 100; }
function h(r) { return Math.round(r * 1000) / 1000; }
function i(r) { return Math.round(r * 10) / 10; }
function j(r) { return String(r).replace(".", ","); }
function k(r) {
var s = r || new Date();
var t = s.getMonth() + 1, u = s.getDate();
return s.getFullYear() + "-" + (t < 10 ? "0" : "") + t + "-" + (u < 10 ? "0" : "") + u;
}
b.hojeLocal = k;
function l(r) {
return r + Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
}
b.normalizarYaw = function (r) {
var s = e(r, 0) % 360;
if (s > 180) s -= 360;
if (s <= -180) s += 360;
return s === -180 ? 180 : s;
};
b.difYaw = function (r, s) {
var t = (e(s, 0) - e(r, 0)) % 360;
if (t > 180) t -= 360;
if (t <= -180) t += 360;
return t;
};
b.pixelParaAngulo = function (r, s, t, u) {
var v = e(t, 0), w = e(u, 0);
if (v <= 0 || w <= 0) return { ok: false, motivo: "Imagem sem dimensão." };
return {
ok: true,
yaw: b.normalizarYaw((e(r, 0) / v) * 360 - 180),
pitch: Math.max(-90, Math.min(90, 90 - (e(s, 0) / w) * 180))
};
};
b.anguloParaPixel = function (r, s, t, u) {
var v = e(t, 0), w = e(u, 0);
if (v <= 0 || w <= 0) return { ok: false, motivo: "Imagem sem dimensão." };
var x = b.normalizarYaw(r);
var y = Math.max(-90, Math.min(90, e(s, 0)));
return {
ok: true,
x: ((x + 180) / 360) * v,
y: ((90 - y) / 180) * w
};
};
b.direcao = function (r, s) {
var t = b.normalizarYaw(r) * c;
var u = Math.max(-90, Math.min(90, e(s, 0))) * c;
var v = Math.cos(u);
return { x: Math.sin(t) * v, y: Math.sin(u), z: -Math.cos(t) * v };
};
b.ehEquiretangular = function (r, s, t) {
var u = e(r, 0), v = e(s, 0);
if (u <= 0 || v <= 0) return false;
var w = t === undefined ? b.TOL_PROPORCAO : e(t, b.TOL_PROPORCAO);
return Math.abs(u / v - 2) <= 2 * w;
};
b.corrigir = function (r, s) {
var t = s || {};
return {
yaw: b.normalizarYaw(e(r && r.yaw, 0) - e(t.nortear, 0)),
pitch: Math.max(-90, Math.min(90, e(r && r.pitch, 0) - e(t.horizonte, 0)))
};
};
b.distanciaNoChao = function (r, s) {
var t = e(s, 0);
var u = e(r, 0);
if (t <= 0) {
return { ok: false, motivo: "Informe a altura da câmera neste ponto (ou calibre por uma distância conhecida).", codigo: "sem-altura" };
}
if (u >= 0) {
return { ok: false, motivo: "Este ponto está acima da linha do horizonte — marque onde o objeto encosta no chão.", codigo: "acima-horizonte" };
}
if (Math.abs(u) < b.PITCH_MIN_MEDIDA) {
return {
ok: false,
codigo: "perto-horizonte",
motivo: "Ponto perto demais da linha do horizonte (" + j(i(Math.abs(u))) + "°): a distância fica indefinida. Marque um ponto mais próximo dos seus pés ou meça a partir de uma estação mais perto."
};
}
return { ok: true, metros: t / Math.tan(Math.abs(u) * c) };
};
function m(r, s, t) {
if (!(r > 0)) return 0;
var u = b.MIRA_GRAUS, v = 0, w, x, y;
var z = [[]];
for (x = 0; x < t.length; x++) {
var A = [];
for (w = 0; w < z.length; w++) {
A.push(z[w].concat([1]));
A.push(z[w].concat([-1]));
}
z = A;
}
for (w = 0; w < z.length; w++) {
y = [];
for (x = 0; x < t.length; x++) y.push(t[x] + z[w][x] * u);
var B = s(y);
if (B == null || !isFinite(B) || B <= 0) continue;
var C = Math.abs(B - r) / r;
if (C > v) v = C;
}
return Math.round(v * 1000) / 10;
}
function n(r) {
if (r > b.ERRO_AVISO_PCT) {
return "Medida aproximada (±" + j(i(r)) + "%): os pontos estão perto do horizonte ou a foto pode não estar nivelada. Serve para ordem de grandeza, não para conferir dimensão de projeto.";
}
return "Estimativa a partir da altura da câmera (±" + j(i(r)) + "%). Confira o nivelamento da foto antes de usar em documento.";
}
b.medirChao = function (r, s, t) {
var u = e(t, 0);
var v = e(r && r.pitch, 0), w = e(s && s.pitch, 0);
var x = e(r && r.yaw, 0), y = e(s && s.yaw, 0);
var z = b.distanciaNoChao(v, u);
if (!z.ok) return z;
var A = b.distanciaNoChao(w, u);
if (!A.ok) return A;
var B = b.difYaw(x, y);
function C(F) {
var G = u / Math.tan(Math.abs(F[0]) * c);
var H = u / Math.tan(Math.abs(F[1]) * c);
var I = b.difYaw(F[2], F[3]);
var J = G * G + H * H - 2 * G * H * Math.cos(I * c);
return J > 0 ? Math.sqrt(J) : 0;
}
var D = C([v, w, x, y]);
var E = m(D, C, [v, w, x, y]);
return {
ok: true,
metros: h(D),
distanciaA: g(z.metros),
distanciaB: g(A.metros),
anguloEntre: i(Math.abs(B)),
alturaCam: u,
erroEstimadoPct: E,
aproximada: E > b.ERRO_AVISO_PCT,
nota: n(E)
};
};
b.medirAltura = function (r, s, t) {
var u = e(t, 0);
var v = e(r && r.pitch, 0);
var w = e(s && s.pitch, 0);
var x = b.distanciaNoChao(v, u);
if (!x.ok) {
if (x.codigo === "acima-horizonte") {
return { ok: false, codigo: x.codigo, motivo: "O primeiro ponto tem que ser onde a peça ENCOSTA no chão — ele é quem dá a distância." };
}
return x;
}
if (w < v) {
return { ok: false, codigo: "topo-abaixo", motivo: "O segundo ponto está mais baixo que o primeiro. Marque primeiro a base (no chão) e depois o topo." };
}
function y(B) {
var C = u / Math.tan(Math.abs(B[0]) * c);
return u + C * Math.tan(B[1] * c);
}
var z = y([v, w]);
var A = m(z, y, [v, w]);
return {
ok: true,
metros: h(z),
distancia: g(x.metros),
alturaCam: u,
erroEstimadoPct: A,
aproximada: A > b.ERRO_AVISO_PCT,
nota: n(A)
};
};
b.medirArea = function (r, s) {
var t = e(s, 0);
var u = r || [];
if (u.length < 3) {
return { ok: false, codigo: "poucos-pontos", motivo: "Marque pelo menos três cantos do piso para fechar uma área." };
}
if (u.length > 24) {
return { ok: false, codigo: "muitos-pontos", motivo: "Área com mais de 24 cantos — meça por partes, fica mais confiável e mais fácil de conferir." };
}
var v, w;
for (v = 0; v < u.length; v++) {
w = b.distanciaNoChao(e(u[v] && u[v].pitch, 0), t);
if (!w.ok) return { ok: false, codigo: w.codigo, vertice: v + 1, motivo: "Canto " + (v + 1) + ": " + w.motivo };
}
function x(J) {
var K = u.length, L = [], M = [], N;
for (N = 0; N < K; N++) {
var O = t / Math.tan(Math.abs(J[N]) * c);
var P = J[K + N] * c;
L.push(O * Math.sin(P));
M.push(O * Math.cos(P));
}
var Q = 0;
for (N = 0; N < K; N++) {
var R = (N + 1) % K;
Q += L[N] * M[R] - L[R] * M[N];
}
return Math.abs(Q) / 2;
}
var y = [], z = [];
for (v = 0; v < u.length; v++) y.push(e(u[v].pitch, 0));
for (v = 0; v < u.length; v++) z.push(e(u[v].yaw, 0));
var A = y.concat(z);
var B = x(A);
if (!(B > 0)) {
return { ok: false, codigo: "area-nula", motivo: "Os cantos marcados não fecham uma área — eles estão em linha reta." };
}
var C = [], D = 0;
for (v = 0; v < u.length; v++) {
var E = u[(v + 1) % u.length];
var F = b.medirChao(u[v], E, t);
if (!F.ok) return F;
C.push(F.metros);
D += F.metros;
}
var G = b.MIRA_GRAUS, H = 0;
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (J) {
var K = [], L;
for (L = 0; L < u.length; L++) K.push(y[L] + J[0] * G);
for (L = 0; L < u.length; L++) K.push(z[L] + J[1] * G);
var M = x(K);
if (M > 0 && isFinite(M)) {
var N = Math.abs(M - B) / B;
if (N > H) H = N;
}
});
var I = Math.round(H * 1000) / 10;
return {
ok: true,
area: g(B),
perimetro: g(D),
lados: C,
cantos: u.length,
alturaCam: t,
erroEstimadoPct: I,
aproximada: I > b.ERRO_AVISO_PCT,
nota: I > b.ERRO_AVISO_PCT
? "Área aproximada (±" + j(i(I)) + "%). Área acumula o erro dos dois eixos, então ela é sempre menos confiável que uma distância — serve para ordem de grandeza e para conferir quantidade, não para fechar contrato."
: "Estimativa a partir da altura da câmera (±" + j(i(I)) + "%). Área acumula mais erro que distância: confira um lado com trena antes de usar em medição."
};
};
b.alturaPorReferencia = function (r, s, t) {
var u = e(t, 0);
if (u <= 0) return { ok: false, motivo: "Informe a distância real, em metros." };
var v = e(r && r.pitch, 0), w = e(s && s.pitch, 0);
if (v >= 0 || w >= 0) {
return { ok: false, codigo: "acima-horizonte", motivo: "Os dois pontos da referência têm que estar no chão, abaixo da linha do horizonte." };
}
if (Math.abs(v) < b.PITCH_MIN_MEDIDA || Math.abs(w) < b.PITCH_MIN_MEDIDA) {
return { ok: false, codigo: "perto-horizonte", motivo: "Use uma referência mais perto de você: pontos rentes ao horizonte não calibram nada." };
}
var x = b.medirChao(r, s, 1);
if (!x.ok) return x;
if (!(x.metros > 0)) return { ok: false, motivo: "Os dois pontos estão no mesmo lugar." };
var y = u / x.metros;
return {
ok: true,
alturaCam: h(y),
erroEstimadoPct: x.erroEstimadoPct,
nota: "Altura da câmera calculada a partir de " + j(g(u)) + " m conhecidos (±" + j(i(x.erroEstimadoPct)) + "%). Vale só para as fotos tiradas nesta mesma altura."
};
};
b.podeMedirAqui = function (r, s) {
var t = s || {};
var u = e(t.panoCobH, 0), v = e(t.panoCobV, 0);
var w = f(t.panoFonte);
if (!(u > 0) && !(v > 0) && !w) return null;
var x = e(t.alturaCam, 0) || b.ALTURA_CAM_PADRAO;
if (w === "declarada") {
return {
ok: false, codigo: "cobertura-declarada",
motivo: "Nesta estação a abertura do panorama (" + j(i(u)) + "°) foi informada por você, não lida do arquivo — este aparelho não gravou a etiqueta de 360 nesta foto. Por isso ela gira, entra no comparativo e no relatório e aceita apontamento; o que ela não faz é medir, porque o número dependeria de um giro que ninguém consegue conferir depois.",
saida: "Refaça a foto em Foto esférica (Photo Sphere / 360) — esse modo grava a geometria dentro do arquivo e libera a medição — ou meça esta parede a partir de uma estação que já tenha foto esférica."
};
}
if (w === "plana") {
return {
ok: false, codigo: "sem-cobertura",
motivo: "Esta estação é uma foto comum: ela registra o ponto, mas não tem a informação de quantos graus cobre, então não dá para transformar um clique em metros.",
saida: "Para medir, a estação precisa de uma foto em Foto esférica (Photo Sphere / 360), pelo botão Usar foto do celular."
};
}
var y = e(t.panoCentroPitch, 0);
var z = b.normalizarYaw(e(r && r.yaw, 0));
var A = e(r && r.pitch, 0);
var B = (u > 0 && u < 360) && Math.abs(b.difYaw(0, z)) > u / 2;
var C = (v > 0 && v < 180) && (A > y + v / 2 || A < y - v / 2);
if (!B && !C) return null;
var D = y - v / 2;
var E;
if (v <= 0 || v >= 180) E = "";
else if (D >= -0.5) E = " Nesta estação a foto não alcança o chão em ponto nenhum: a borda de baixo está na linha do horizonte.";
else E = " Nesta estação, com a câmera a " + j(g(x)) + " m, o chão só aparece a partir de " + j(g(x / Math.tan(Math.abs(D) * c))) + " m dos seus pés.";
return {
ok: false, codigo: "fora-da-foto",
motivo: "Este ponto está fora do que a foto mostra. Este panorama cobre " + j(i(u)) + "° na horizontal e " + j(i(v)) + "° na vertical — o cinza em volta não foi fotografado, e medir ali devolveria um número calculado sobre nada." + E,
saida: "Marque um ponto dentro da parte colorida. Para medir mais perto, refaça a estação em Foto esférica (Photo Sphere / 360), que fecha a esfera inteira e traz o chão até os seus pés."
};
};
b.recalcular = function (r, s) {
var t = r || {};
var u = e(s && s.alturaCam, 0) || e(t.alturaCam, 0) || b.ALTURA_CAM_PADRAO;
var v = null, w, x;
if (typeof b.podeMedirAqui === "function") {
x = (t.tipo === "area") ? (t.cantos || []) : [t.a, t.b];
for (w = 0; w < x.length; w++) {
if (!x[w]) continue;
v = b.podeMedirAqui(x[w], s);
if (v) return v;
}
}
if (t.tipo === "area") {
var y = [], z, A = t.cantos || [];
for (z = 0; z < A.length; z++) y.push(b.corrigir(A[z], s));
return b.medirArea(y, u);
}
var B = b.corrigir(t.a, s), C = b.corrigir(t.b, s);
if (t.tipo === "altura") return b.medirAltura(B, C, u);
return b.medirChao(B, C, u);
};
b.novo = function (r, s, t) {
var u = t || {};
return {
obraId: f(r),
obraNome: f(u.obraNome),
titulo: f(u.titulo) || "Visita " + (f(s) || k()),
data: f(s) || k(),
estado: "rascunho",
versao: b.VERSAO_DADOS,
autorId: f(u.autorId),
autor: f(u.autor),
baseadoEm: f(u.baseadoEm),
comparaCom: f(u.comparaCom),
planta: u.planta || null,
plantaNorte: e(u.plantaNorte, 0),
pontos: [],
historico: []
};
};
b.novoPonto = function (r, s) {
var t = s || {};
return {
pid: f(t.pid) || l("p"),
nome: f(r) || "Ponto",
nivel: f(t.nivel),
foto: null,
tipo: f(t.tipo) || "equirect",
alturaCam: e(t.alturaCam, b.ALTURA_CAM_PADRAO),
nortear: e(t.nortear, 0),
horizonte: e(t.horizonte, 0),
ancora: t.ancora || null,
planta: t.planta || null,
vizinhos: [],
hotspots: [],
medidas: [],
areas: [],
capturadoEm: f(t.capturadoEm),
capturadoFonte: f(t.capturadoFonte),
panoFonte: f(t.panoFonte),
panoCobH: e(t.panoCobH, 0),
panoCobV: e(t.panoCobV, 0),
panoCentroPitch: e(t.panoCentroPitch, 0)
};
};
b.pontoDe = function (r, s) {
var t = (r && r.pontos) || [];
for (var u = 0; u < t.length; u++) if (t[u].pid === s) return t[u];
return null;
};
b.medidasDoPonto = function (r) {
var s = r || {};
var t = Array.isArray(s.medidas) ? s.medidas : [];
var u = Array.isArray(s.areas) ? s.areas : [];
return t.concat(u);
};
b.migrarAreas = function (r) {
var s = (r && r.pontos) || [], t = 0, u, v, w, x, y;
for (u = 0; u < s.length; u++) {
y = s[u];
if (!y) continue;
w = y.medidas || [];
x = [];
for (v = 0; v < w.length; v++) {
if (w[v] && w[v].tipo === "area") {
y.areas = y.areas || [];
y.areas.push(w[v]);
t++;
} else {
x.push(w[v]);
}
}
if (x.length !== w.length) y.medidas = x;
}
return t;
};
b.cabePonto = function (r) {
var s = ((r && r.pontos) || []).length;
return { cabe: s < b.MAX_PONTOS, restam: Math.max(0, b.MAX_PONTOS - s) };
};
b.estaPublicado = function (r) {
return f(r && r.estado) === "publicado";
};
b.estadoDe = function (r, s) {
var t = f(r && r.estado);
if (t === "publicado") return s ? "publicado" : "pronto";
return t || "rascunho";
};
b.validar = function (r) {
var s = r || {}, t = [], u = [];
if (!f(s.obraId)) t.push("O tour precisa estar ligado a uma obra.");
if (!/^\d{4}-\d{2}-\d{2}$/.test(f(s.data))) t.push("Data da visita inválida.");
var v = s.pontos || [];
if (!v.length) t.push("Um tour sem ponto nenhum não é um tour.");
if (v.length > b.MAX_PONTOS) t.push("Máximo de " + b.MAX_PONTOS + " pontos por tour.");
var w = {}, x = 0, y = 0, z = 0, A, B;
for (A = 0; A < v.length; A++) {
B = v[A];
if (!f(B.pid)) { t.push("Ponto sem identificador — o comparativo entre visitas depende dele."); continue; }
if (w[B.pid]) t.push("Dois pontos com o mesmo identificador (" + B.pid + "): o comparativo casaria a foto errada.");
w[B.pid] = true;
if (!B.foto) x++;
if (B.tipo !== "equirect") y++;
if (f(B.panoFonte) === "declarada") z++;
if (e(B.alturaCam, 0) <= 0) u.push("O ponto \"" + f(B.nome) + "\" está sem altura de câmera — nele não dá para medir.");
if ((B.hotspots || []).length > b.MAX_HOTSPOTS) t.push("Ponto \"" + f(B.nome) + "\" com comentários demais (máximo " + b.MAX_HOTSPOTS + ").");
if (b.medidasDoPonto(B).length > b.MAX_MEDIDAS) t.push("Ponto \"" + f(B.nome) + "\" com medidas demais (máximo " + b.MAX_MEDIDAS + ").");
}
if (x) u.push(x + " ponto(s) ainda sem foto.");
if (y) u.push(y + " ponto(s) com foto comum (não gira em 360, e não dá para medir por ângulo).");
if (z) u.push(z + " estação(ões) com a abertura do panorama informada à mão: elas giram e aparecem no relatório, mas não medem por ângulo.");
return { ok: t.length === 0, erros: t, avisos: u };
};
b.podePublicarPapel = function (r) {
var s = r || {};
var t = (s.papel !== "usuario");
return t || s.aprovador === true;
};
b.podePublicar = function (r) {
var s = b.validar(r);
if (!s.ok) return { ok: false, motivo: s.erros[0] };
var t = 0, u = (r && r.pontos) || [];
for (var v = 0; v < u.length; v++) if (u[v].foto) t++;
if (!t) return { ok: false, motivo: "Nenhum ponto tem foto ainda — não há o que o cliente ver." };
return { ok: true, pontosComFoto: t };
};
b.fotosPendentes = function (r) {
var s = (r && r.pontos) || [], t = 0;
for (var u = 0; u < s.length; u++) {
var v = s[u].foto;
if (v && !v.remoto) t++;
}
return t;
};
b.peso = function (r) {
var s = r || [], t = [], u = 0, v;
for (v = 0; v < s.length; v++) {
var w = 0;
try { w = JSON.stringify(s[v]).length; } catch (A) { w = 0; }
u += w;
t.push({ id: f(s[v].id), titulo: f(s[v].titulo), data: f(s[v].data), bytes: w });
}
t.sort(function (A, B) { return B.bytes - A.bytes; });
var x = "ok";
if (u >= b.PESO_PERIGO) x = "perigo";
else if (u >= b.PESO_AVISO) x = "aviso";
var y = "";
if (x !== "ok") {
var z = t[0];
y = "Os tours desta empresa já ocupam " + Math.round(u / 1024) + " KB na nuvem"
+ (x === "perigo" ? " e estão perto do limite de 1 MB, onde a sincronização PARA sem avisar." : ".")
+ (z ? " A maior é \"" + (z.titulo || z.data) + "\", com " + Math.round(z.bytes / 1024) + " KB." : "")
+ " Para reduzir: apague as visitas antigas que já viraram relatório, ou tire os comentários que já foram resolvidos — as fotos não contam aqui, elas ficam fora do registro.";
}
return {
bytes: u, kb: Math.round(u / 1024), estado: x,
aviso: y, tours: s.length, maiores: t.slice(0, 5)
};
};
b.basearEm = function (r, s, t) {
var u = r || {}, v = t || {};
var w = b.novo(u.obraId, s || k(), {
obraNome: u.obraNome,
titulo: v.titulo || ("Visita " + (s || k())),
autorId: v.autorId, autor: v.autor,
baseadoEm: f(u.id),
comparaCom: f(u.id),
planta: u.planta || null,
plantaNorte: e(u.plantaNorte, 0)
});
var x = u.pontos || [];
for (var y = 0; y < x.length; y++) {
var z = x[y];
w.pontos.push({
pid: z.pid,
nome: f(z.nome),
nivel: f(z.nivel),
foto: null,
tipo: f(z.tipo) || "equirect",
alturaCam: e(z.alturaCam, b.ALTURA_CAM_PADRAO),
nortear: e(z.nortear, 0),
horizonte: e(z.horizonte, 0),
ancora: z.ancora || null,
planta: z.planta || null,
panoFonte: "", panoCobH: 0, panoCobV: 0, panoCentroPitch: 0,
vizinhos: (z.vizinhos || []).slice(),
hotspots: [],
medidas: [],
areas: [],
capturadoEm: ""
});
}
b.carregarPendencias(u, w);
return w;
};
b.parear = function (r, s) {
var t = (r && r.pontos) || [], u = (s && s.pontos) || [];
var v = {}, w, x = [], y = [], z = [], A = {};
for (w = 0; w < u.length; w++) v[u[w].pid] = u[w];
for (w = 0; w < t.length; w++) {
var B = v[t[w].pid];
if (B) { x.push({ pid: t[w].pid, nome: f(t[w].nome) || f(B.nome), a: t[w], b: B }); A[t[w].pid] = true; }
else y.push(t[w]);
}
for (w = 0; w < u.length; w++) if (!A[u[w].pid]) z.push(u[w]);
return {
pares: x, soA: y, soB: z,
comparaveis: x.length,
aviso: x.length ? "" : "Nenhum ponto em comum: estas duas visitas não foram feitas dos mesmos lugares. Para comparar, crie a próxima visita a partir desta (botão \"Repetir visita\")."
};
};
b.STATUS_PENDENCIA = ["aberta", "resolvida", "persiste"];
b.TIPOS_PENDENCIA = ["atencao", "pendencia"];
b.ehPendencia = function (r) {
return !!r && b.TIPOS_PENDENCIA.indexOf(f(r.tipo)) > -1;
};
b.statusDe = function (r) {
var s = f(r && r.status);
return b.STATUS_PENDENCIA.indexOf(s) > -1 ? s : "aberta";
};
b.pendenciaAberta = function (r) {
if (!b.ehPendencia(r)) return false;
return b.statusDe(r) !== "resolvida";
};
b.pendenciasDe = function (r, s) {
var t = s || {};
var u = (r && r.pontos) || [], v = [], w, x;
for (w = 0; w < u.length; w++) {
var y = u[w].hotspots || [];
for (x = 0; x < y.length; x++) {
if (!b.ehPendencia(y[x])) continue;
var z = b.statusDe(y[x]);
if (t.soAbertas && z === "resolvida") continue;
v.push({
hid: f(y[x].hid),
origemHid: f(y[x].origemHid) || f(y[x].hid),
pid: f(u[w].pid),
estacao: f(u[w].nome),
nivel: f(u[w].nivel),
tipo: f(y[x].tipo),
texto: f(y[x].texto),
status: z,
responsavel: f(y[x].responsavel),
prazo: f(y[x].prazo),
yaw: e(y[x].yaw, 0),
pitch: e(y[x].pitch, 0),
desdeData: f(y[x].origemData) || f(r && r.data),
resolvidoEm: f(y[x].resolvidoEm)
});
}
}
return v;
};
b.marcarFrame = function (r) {
var s = (r && r.hotspots) || [], t = 0, u;
for (u = 0; u < s.length; u++) {
if (s[u].frameNorte !== undefined && s[u].frameNorte !== null) continue;
s[u].frameNorte = e(r.nortear, 0);
s[u].frameHor = e(r.horizonte, 0);
t++;
}
return t;
};
b.renortear = function (r, s, t) {
if (!r) return { ok: false, motivo: "Estação não encontrada.", movidos: 0 };
var u = e(s, 0);
var v = Math.max(-90, Math.min(90, e(t, 0)));
var w = !!r.foto;
var x = r.hotspots || [], y = 0, z;
for (z = 0; z < x.length; z++) {
var A = x[z];
if (A.frameNorte === undefined || A.frameNorte === null) continue;
var B = e(A.frameNorte, 0), C = e(A.frameHor, 0);
if (B !== u || C !== v) {
A.yaw = b.normalizarYaw(e(A.yaw, 0) - B + u);
A.pitch = Math.max(-90, Math.min(90, e(A.pitch, 0) - C + v));
y++;
}
if (w) {
delete A.frameNorte;
delete A.frameHor;
} else {
A.frameNorte = u;
A.frameHor = v;
}
}
r.nortear = u;
r.horizonte = v;
return { ok: true, movidos: y, nortear: u, horizonte: v, ancorado: w };
};
b.carregarPendencias = function (r, s) {
var t = b.pendenciasDe(r, { soAbertas: true });
var u = 0, v;
for (v = 0; v < t.length; v++) {
var w = t[v];
var x = b.pontoDe(s, w.pid);
if (!x) continue;
var y = b.pontoDe(r, w.pid) || {};
var z = b.corrigir({ yaw: w.yaw, pitch: w.pitch }, y);
var A = b.normalizarYaw(z.yaw + e(x.nortear, 0));
var B = Math.max(-90, Math.min(90, z.pitch + e(x.horizonte, 0)));
x.hotspots = x.hotspots || [];
x.hotspots.push({
hid: l("h"),
origemHid: w.origemHid,
origemData: w.desdeData,
tipo: w.tipo,
texto: w.texto,
status: "aberta",
responsavel: w.responsavel,
prazo: w.prazo,
yaw: A,
pitch: B,
autor: "",
em: "",
paraCliente: false,
frameNorte: e(x.nortear, 0),
frameHor: e(x.horizonte, 0)
});
u++;
}
return { ok: true, carregadas: u, semEstacao: t.length - u };
};
function o(r, s) {
var t = s ? 1 : -1;
return (r || []).slice().sort(function (u, v) {
var w = f(u && u.data).localeCompare(f(v && v.data));
if (w) return w * t;
var x = f(u && u.criadoEm).localeCompare(f(v && v.criadoEm));
if (x) return x * t;
return f(u && u.id).localeCompare(f(v && v.id)) * t;
});
}
function p(r) {
var s = {}, t, u;
for (t = 0; t < r.length; t++) {
var v = b.pendenciasDe(r[t]);
for (u = 0; u < v.length; u++) {
var w = v[u].origemHid;
if (!s[w]) s[w] = [];
s[w].push({
tourId: f(r[t].id),
data: f(r[t].data),
estacao: v[u].estacao,
status: v[u].status,
texto: v[u].texto,
hid: v[u].hid
});
}
}
return s;
}
function q(r, s) {
s = s || [];
var t = 0, u = "", v;
for (v = 0; v < s.length; v++) {
if (s[v].data !== u) { t++; u = s[v].data; }
}
return {
origemHid: r,
aparicoes: s,
visitas: s.length,
datas: t,
desde: s.length ? s[0].data : "",
situacao: s.length ? s[s.length - 1].status : "",
arrastando: t > 1 && s[s.length - 1].status !== "resolvida"
};
}
b.historicoPendencia = function (r, s) {
var t = p(o(r, true));
return q(s, t[s] || []);
};
b.historicoTodas = function (r) {
var s = p(o(r, true));
var t = {}, u;
for (u in s) {
if (!Object.prototype.hasOwnProperty.call(s, u)) continue;
t[u] = q(u, s[u]);
}
return t;
};
b.resumoPendencias = function (r, s) {
var t = o(r, false);
if (!t.length) {
return { abertas: 0, vencidas: 0, arrastando: 0, itens: [], deixadas: [], mesmaData: 0 };
}
var u = t[0];
var v = f(u.id);
var w = p(o(t, true));
var x = b.pendenciasDe(u, { soAbertas: true });
var y = f(s) || k();
var z = 0, A = 0, B, C = [];
for (B = 0; B < x.length; B++) {
var D = q(x[B].origemHid, w[x[B].origemHid]);
var E = !!x[B].prazo && x[B].prazo < y;
if (E) z++;
if (D.datas > 1) A++;
C.push({
hid: x[B].hid, origemHid: x[B].origemHid,
estacao: x[B].estacao, texto: x[B].texto,
status: x[B].status, responsavel: x[B].responsavel,
prazo: x[B].prazo, vencida: E,
visitas: D.visitas, datas: D.datas, desde: D.desde
});
}
var F = [], G;
for (G in w) {
if (!Object.prototype.hasOwnProperty.call(w, G)) continue;
var H = w[G], I = H[H.length - 1];
if (!I || I.status === "resolvida") continue;
if (v && I.tourId === v) continue;
F.push({
origemHid: G, estacao: I.estacao, texto: I.texto,
status: I.status, desde: H[0].data,
ultimaData: I.data, ultimaTourId: I.tourId, visitas: H.length
});
}
F.sort(function (K, L) { return f(K.ultimaData).localeCompare(f(L.ultimaData)); });
var J = 0;
for (B = 0; B < t.length; B++) if (f(t[B].data) === f(u.data)) J++;
return {
abertas: x.length, vencidas: z, arrastando: A,
itens: C, deixadas: F,
tourId: v, data: f(u.data),
titulo: f(u.titulo), mesmaData: J
};
};
b.vizinhosDe = function (r) {
var s = (r && r.vizinhos) || [], t = [], u, v;
for (u = 0; u < s.length; u++) {
v = s[u];
if (!v) continue;
if (typeof v === "string") { t.push({ pid: v, yaw: null }); continue; }
if (v.pid) t.push({ pid: f(v.pid), yaw: (v.yaw === null || v.yaw === undefined) ? null : b.normalizarYaw(v.yaw) });
}
return t;
};
b.ligarVizinhos = function (r, s, t) {
if (!r || !s || r.pid === s.pid) return { ok: false, motivo: "Ligue duas estações diferentes." };
var u = b.vizinhosDe(r), v = b.vizinhosDe(s), w;
var x = (t === null || t === undefined) ? null : b.normalizarYaw(t);
for (w = 0; w < u.length; w++) if (u[w].pid === s.pid) u.splice(w--, 1);
for (w = 0; w < v.length; w++) if (v[w].pid === r.pid) v.splice(w--, 1);
u.push({ pid: s.pid, yaw: x });
v.push({ pid: r.pid, yaw: x === null ? null : b.normalizarYaw(x + 180) });
r.vizinhos = u;
s.vizinhos = v;
return { ok: true, ligacoes: u.length };
};
b.desligarVizinhos = function (r, s) {
if (!r || !s) return { ok: false };
function t(u, v) {
var w = b.vizinhosDe(u), x;
for (x = 0; x < w.length; x++) if (w[x].pid === v) w.splice(x--, 1);
u.vizinhos = w;
}
t(r, s.pid); t(s, r.pid);
return { ok: true };
};
b.setasDe = function (r, s, t) {
var u = t || {};
var v = b.vizinhosDe(s), w = [], x;
for (x = 0; x < v.length; x++) {
var y = b.pontoDe(r, v[x].pid);
if (!y) continue;
var z = v[x].yaw, A = "fixado";
if (z === null) {
z = b.rumoPelaPlanta(s, y);
A = z === null ? "nenhum" : "planta";
}
if (z === null && u.exigirRumo) continue;
var B = null;
if (z !== null) {
B = (A === "planta")
? b.normalizarYaw(z + e((r && r.plantaNorte) || 0, 0))
: b.normalizarYaw(z - e(s.nortear, 0));
}
w.push({
pid: y.pid,
nome: f(y.nome),
nivel: f(y.nivel),
yaw: B,
origem: A,
distancia: b.distanciaPelaPlanta(s, y),
semFoto: !y.foto
});
}
return w;
};
b.rumoPelaPlanta = function (r, s) {
if (!r || !s || !r.planta || !s.planta) return null;
var t = e(s.planta.x, 0) - e(r.planta.x, 0);
var u = e(s.planta.y, 0) - e(r.planta.y, 0);
if (!t && !u) return null;
return b.normalizarYaw(Math.atan2(t, -u) * d);
};
b.distanciaPelaPlanta = function (r, s) {
if (!r || !s || !r.planta || !s.planta) return null;
var t = e(s.planta.x, 0) - e(r.planta.x, 0);
var u = e(s.planta.y, 0) - e(r.planta.y, 0);
return h(Math.sqrt(t * t + u * u));
};
b.paresComFoto = function (r) {
var s = (r && r.pares) || [], t = [];
for (var u = 0; u < s.length; u++) if (!s[u].a.foto || !s[u].b.foto) t.push(s[u]);
return { prontos: s.length - t.length, semFoto: t };
};
b.vistaDoPonto = function (r, s, t, u) {
var v = r || {}, w = u || {};
var x = v.ancora;
if (!x || !x.pos || x.pos.length !== 3) {
return { ok: false, codigo: "sem-ancora", motivo: "Este ponto ainda não foi ancorado no modelo 3D. Abra o BIM, leve a câmera até onde a foto foi tirada e use \"Ancorar esta estação onde o BIM está agora\"." };
}
var y = b.normalizarYaw(e(s, 0) + e(x.yaw, 0));
var z = b.direcao(y, e(t, 0));
var A = e(w.distancia, 10);
var B = [e(x.pos[0], 0), e(x.pos[1], 0), e(x.pos[2], 0)];
return {
ok: true,
camera: {
pos: B,
alvo: [B[0] + z.x * A, B[1] + z.y * A, B[2] + z.z * A],
up: [0, 1, 0],
fov: e(w.fov, 0) || e(x.fov, 0) || 75
}
};
};
b.poseProxima = function (r, s, t) {
var u = e(t, 0) > 0 ? e(t, 3) : 3;
if (!r || !s) return { ok: false, motivo: "Sem vista de referência." };
var v = Math.abs(b.difYaw(e(r.yaw, 0), e(s.yaw, 0)));
var w = Math.abs(e(r.pitch, 0) - e(s.pitch, 0));
var x = Math.abs(e(r.fov, 0) - e(s.fov, 0));
var y = v <= u && w <= u && (e(r.fov, 0) === 0 || e(s.fov, 0) === 0 || x <= u * 3);
return {
ok: y,
difYaw: i(v), difPitch: i(w), difFov: i(x),
motivo: y ? "" : "O retrato do projeto foi tirado de outro rumo (" + j(i(v)) + "° de diferença). Volte à vista do projeto para comparar — sobrepor de outro ângulo mostra divergência que não existe."
};
};
b.ancorar = function (r, s) {
var t = r || {};
if (!t.pos || t.pos.length !== 3) return { ok: false, motivo: "O viewer 3D não devolveu a posição da câmera." };
var u = 0;
if (t.alvo && t.alvo.length === 3) {
var v = e(t.alvo[0], 0) - e(t.pos[0], 0);
var w = e(t.alvo[2], 0) - e(t.pos[2], 0);
u = Math.atan2(v, -w) * d;
}
return {
ok: true,
ancora: {
pos: [e(t.pos[0], 0), e(t.pos[1], 0), e(t.pos[2], 0)],
yaw: b.normalizarYaw(u - e(s, 0)),
fov: e(t.fov, 0) || 75,
em: ""
}
};
};
b.planoVideo = function (r, s) {
var t = s || {};
var u = ((r && r.pontos) || []).filter(function (P) { return !!P.foto; });
if (!u.length) return { ok: false, motivo: "Nenhum ponto com foto — não há o que filmar.", quadros: [], poses: [] };
var v = Math.max(1, Math.min(60, Math.round(e(t.fps, 12))));
var w = Math.max(1, Math.min(60, e(t.segundosPorPonto, 4)));
var x = Math.max(0, Math.min(10, e(t.pausaFinal, 1)));
var y = Math.max(0.25, Math.min(3, e(t.voltas, 1)));
var z = Math.max(-45, Math.min(45, e(t.pitch, -5)));
var A = f(r && r.data) || k();
var B = [], C = [], D, E;
var F = Math.max(2, Math.round(v * w));
for (D = 0; D < u.length; D++) {
var G = e(u[D].panoCobH, 0), H = e(u[D].panoCobV, 0);
var I = (G > 0 && G < 360);
var J = I ? G : 360 * y;
var K = I ? -G / 2 : e(t.yawInicial, -180);
var L = z;
if (H > 0 && H < 180) {
var M = e(u[D].panoCentroPitch, 0);
var N = Math.max(0, H / 2 - 3);
L = Math.max(M - N, Math.min(M + N, z));
}
for (E = 0; E < F; E++) {
var O = E / F;
B.push(A);
C.push({
pid: u[D].pid,
nome: f(u[D].nome),
yaw: b.normalizarYaw(K + O * J),
pitch: L
});
}
}
for (E = 0; E < Math.round(v * x); E++) {
B.push(B[B.length - 1]);
C.push(C[C.length - 1]);
}
return {
ok: true,
quadros: B,
poses: C,
fps: v,
pontos: u.length,
duracaoSeg: Math.round((B.length / v) * 10) / 10
};
};
b.planoComparativo = function (r, s, t) {
var u = t || {};
var v = b.parear(r, s);
var w = [];
for (var x = 0; x < v.pares.length; x++) {
if (v.pares[x].a.foto && v.pares[x].b.foto) w.push(v.pares[x]);
}
if (!w.length) return { ok: false, motivo: v.aviso || "Nenhum ponto com foto nas duas visitas.", quadros: [], poses: [] };
var y = Math.max(1, Math.min(60, Math.round(e(u.fps, 12))));
var z = Math.max(1, Math.min(30, e(u.segundosPorLado, 2.5)));
var A = Math.max(-45, Math.min(45, e(u.pitch, -5)));
var B = e(u.yaw, 0);
var C = f(r && r.data), D = f(s && s.data);
var E = Math.max(2, Math.round(y * z));
var F = [], G = [], H, I;
for (H = 0; H < w.length; H++) {
for (I = 0; I < E; I++) {
F.push(C);
G.push({ pid: w[H].pid, nome: f(w[H].nome), lado: "a", yaw: B, pitch: A, cortina: 1 });
}
for (I = 0; I < E; I++) {
F.push(D);
G.push({ pid: w[H].pid, nome: f(w[H].nome), lado: "b", yaw: B, pitch: A, cortina: 1 - (I / (E - 1)) });
}
}
return { ok: true, quadros: F, poses: G, fps: y, pontos: w.length, duracaoSeg: Math.round((F.length / y) * 10) / 10 };
};
b.paginasRelatorio = function (r, s) {
var t = s || {};
var u = ((r && r.pontos) || []);
var v = [];
for (var w = 0; w < u.length; w++) {
var x = u[w];
if (t.soComFoto && !x.foto) continue;
var y = (x.hotspots || []).filter(function (z) {
return !t.soAtencao || z.tipo === "atencao" || z.tipo === "pendencia";
});
v.push({
pid: x.pid,
nome: f(x.nome),
nivel: f(x.nivel),
foto: x.foto || null,
tipo: f(x.tipo) || "equirect",
capturadoEm: f(x.capturadoEm),
comentarios: y.map(function (z) {
return { tipo: f(z.tipo), texto: f(z.texto), autor: f(z.autor), em: f(z.em), yaw: e(z.yaw, 0), pitch: e(z.pitch, 0) };
}),
medidas: b.medidasDoPonto(x).map(function (z) {
var A = b.recalcular(z, x);
var B = { tipo: f(z.tipo), metros: A.ok ? (A.metros === undefined ? null : A.metros) : null, erroEstimadoPct: A.ok ? A.erroEstimadoPct : null, rotulo: f(z.rotulo), problema: A.ok ? "" : f(A.motivo) };
if (f(z.tipo) === "area") {
B.area = A.ok ? (A.area === undefined ? null : A.area) : null;
B.perimetro = A.ok ? (A.perimetro === undefined ? null : A.perimetro) : null;
B.cantos = A.ok ? e(A.cantos, (z.cantos || []).length) : (z.cantos || []).length;
}
return B;
})
});
}
return v;
};
b.resumo = function (r) {
var s = ((r && r.pontos) || []);
var t = 0, u = 0, v = 0, w = 0, x;
for (x = 0; x < s.length; x++) {
if (s[x].foto) t++;
var y = s[x].hotspots || [];
u += y.length;
for (var z = 0; z < y.length; z++) if (y[z].tipo === "atencao" || y[z].tipo === "pendencia") v++;
w += b.medidasDoPonto(s[x]).length;
}
return {
pontos: s.length, comFoto: t, semFoto: s.length - t,
comentarios: u, pontosDeAtencao: v, medidas: w,
fotosPendentes: b.fotosPendentes(r)
};
};
b.paraPortal = function (r, s) {
var t = s || {};
var u = r || {};
if (b.estadoDe(u) === "rascunho") return null;
var v = typeof t.fotoDoPortal === "function" ? t.fotoDoPortal : function (B) { return B || null; };
var w = u.pontos || [], x = [], y;
for (y = 0; y < w.length; y++) {
var z = w[y];
var A = v(z.foto);
if (!A) continue;
if (A.d && !A.i) continue;
x.push({
pid: f(z.pid),
nome: f(z.nome),
nivel: f(z.nivel),
foto: A,
tipo: f(z.tipo) || "equirect",
alturaCam: e(z.alturaCam, 0),
nortear: e(z.nortear, 0),
horizonte: e(z.horizonte, 0),
vizinhos: (z.vizinhos || []).slice(),
planta: z.planta || null,
capturadoEm: f(z.capturadoEm),
capturadoFonte: f(z.capturadoFonte),
panoFonte: f(z.panoFonte),
panoCobH: e(z.panoCobH, 0),
panoCobV: e(z.panoCobV, 0),
panoCentroPitch: e(z.panoCentroPitch, 0),
comentarios: (z.hotspots || []).filter(function (B) { return B && B.paraCliente; }).map(function (B) {
return { tipo: f(B.tipo), texto: f(B.texto), em: f(B.em),
status: b.ehPendencia(B) ? b.statusDe(B) : "",
yaw: e(B.yaw, 0), pitch: e(B.pitch, 0) };
}),
medidas: b.medidasDoPonto(z).filter(function (B) { return B && B.paraCliente; }).map(function (B) {
var C = b.recalcular(B, z);
return {
tipo: f(B.tipo), rotulo: f(B.rotulo),
a: { yaw: e(B.a && B.a.yaw, 0), pitch: e(B.a && B.a.pitch, 0) },
b: { yaw: e(B.b && B.b.yaw, 0), pitch: e(B.b && B.b.pitch, 0) },
cantos: (B.cantos || []).map(function (D) { return { yaw: e(D && D.yaw, 0), pitch: e(D && D.pitch, 0) }; }),
metros: C.ok ? (C.metros === undefined ? null : C.metros) : null,
area: C.ok ? (C.area === undefined ? null : C.area) : null,
perimetro: C.ok ? (C.perimetro === undefined ? null : C.perimetro) : null,
erroEstimadoPct: C.ok ? C.erroEstimadoPct : null
};
})
});
}
if (!x.length) return null;
return {
id: f(u.id),
titulo: f(u.titulo),
data: f(u.data),
publicadoEm: f(u.publicadoEm),
comparaCom: f(u.comparaCom),
planta: (function () {
var B = u.planta && u.planta.foto ? v(u.planta.foto) : null;
if (!B || (B.d && !B.i)) return null;
return { foto: B, nome: f(u.planta.nome) };
})(),
pontos: x
};
};
b.PORTAL_TOUR = ["id", "titulo", "data", "publicadoEm", "comparaCom", "planta", "pontos"];
b.PORTAL_PONTO = ["pid", "nome", "nivel", "foto", "tipo", "alturaCam", "nortear", "horizonte", "vizinhos", "planta", "capturadoEm", "capturadoFonte", "comentarios", "medidas", "panoFonte", "panoCobH", "panoCobV", "panoCentroPitch"];
b.PORTAL_COMENTARIO = ["tipo", "texto", "em", "status", "yaw", "pitch"];
b.PORTAL_MEDIDA = ["tipo", "rotulo", "a", "b", "cantos", "metros", "area", "perimetro", "erroEstimadoPct"];
b.PORTAL_FOTO = ["i", "t", "leg", "d"];
b.auditar = function (r) {
var s = [], t, u;
if (!r) return s;
function v(y, z, A) {
if (!y) return;
for (var B in y) {
if (!Object.prototype.hasOwnProperty.call(y, B)) continue;
if (z.indexOf(B) === -1) s.push(A + "." + B);
}
}
function w(y, z, A) {
var B = y || [];
for (var C = 0; C < B.length; C++) v(B[C], z, A);
}
v(r, b.PORTAL_TOUR, "tour");
var x = r.pontos || [];
for (u = 0; u < x.length; u++) {
v(x[u], b.PORTAL_PONTO, "ponto");
w(x[u] && x[u].comentarios, b.PORTAL_COMENTARIO, "comentario");
w(x[u] && x[u].medidas, b.PORTAL_MEDIDA, "medida");
if (x[u] && x[u].foto && typeof x[u].foto === "object") v(x[u].foto, b.PORTAL_FOTO, "foto");
}
return s;
};
a.Tour360 = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
