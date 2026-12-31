/*RA:1372f6bf37a822e85ca18624520d73fd:8c83268b3b3599d51973cf293cd4c9bd*/
(function (a) {
"use strict";
var b = {};
var c = Math.PI / 180;
var d = 180 / Math.PI;
function e() { return a.Tour360; }
function f() {
return {
ok: false, codigo: "sem-motor",
motivo: "O motor do tour (tour360.js) não está carregado nesta página. Feche e abra o aplicativo; se continuar, reinstale a atualização."
};
}
function g(R, S) { var T = +R; return isFinite(T) ? T : (S === undefined ? 0 : S); }
function h(R) { return R == null ? "" : String(R); }
function i(R) { return Math.round(R * 10) / 10; }
function j(R) { return Math.round(R * 100) / 100; }
function k(R) { return Math.round(R * 1000) / 1000; }
function l(R, S) { return ((R % S) + S) % S; }
function m(R) { return e().normalizarYaw(R); }
function n(R, S) { return e().difYaw(R, S); }
function o(R) {
var S = R || new Date();
function T(U) { return (U < 10 ? "0" : "") + U; }
return S.getFullYear() + "-" + T(S.getMonth() + 1) + "-" + T(S.getDate()) +
" " + T(S.getHours()) + ":" + T(S.getMinutes());
}
b.agoraLocal = o;
b.FOV_PADRAO = 60;
b.SOBREPOSICAO_PADRAO = 0.30;
b.PASSO_MIN_PADRAO = 5;
b.BURACO_MIN = 1;
b.LARGURA_PADRAO = 4096;
b.LARGURA_MIN = 1024;
b.LARGURA_MAX = 8192;
b.FATIAS_PADRAO = 24;
b.QUALIDADE_JPEG = 0.82;
b.MAX_QUADROS = 200;
b.MAX_BYTES_ARQUIVO = 25 * 1024 * 1024;
b.INTERVALO_MIN_MS = 220;
b.COR_VAZIO = "#2b2f33";
b.DICA_PANORAMA =
"Caminho que funciona sempre: abra a câmera do celular e escolha Foto esférica (Photo Sphere / 360) — não o Panorama comum, que sai em faixa e não mede —, dê a volta inteira, e volte aqui em \"Usar foto do celular\".";
b.AVISO_COSTURA =
"A costura usa o sensor de direção do celular, não o conteúdo da imagem: as emendas ficam visíveis e linhas retas podem quebrar na junta. " +
"E a faixa cobre só a altura que a câmera enxergou — a foto costurada NÃO tem chão nem teto, então nela não dá para medir distância no piso. " +
"Para uma foto 360 sem emenda, com chão e que MEDE, use Foto esférica (Photo Sphere / 360) no aplicativo de câmera, ou uma câmera 360.";
function p(R, S) {
return { ok: false, codigo: R, motivo: S, saida: b.DICA_PANORAMA };
}
b.podeCapturar = function (R) {
var S = R || a;
var T = S && S.navigator;
var U = (S && S.location && h(S.location.protocol)) || "";
if (!S || !T || typeof S.addEventListener !== "function") {
return p("sem-navegador",
"Esta tela não está rodando dentro de um navegador com câmera.");
}
if (!S.isSecureContext) {
return p("sem-contexto-seguro",
"Esta página está aberta em " + (U ? U.replace(":", "") : "endereço comum") +
" e o navegador só entrega câmera e bússola em https ou no próprio computador. " +
"No celular, abrindo pelo endereço de rede, a captura dentro do aplicativo não vai abrir — não é permissão faltando, é regra do navegador.");
}
if (!T.mediaDevices || typeof T.mediaDevices.getUserMedia !== "function") {
return p("sem-camera",
"Este navegador não entrega a câmera para a página.");
}
if (!S.DeviceOrientationEvent) {
return p("sem-bussola",
"Este aparelho não informa para onde está apontando (sem bússola ou giroscópio). A costura é feita pelo ângulo do sensor: sem ele, os quadros não têm onde pousar.");
}
return { ok: true, precisaPermissao: b.precisaPedirPermissao(S) };
};
b.precisaPedirPermissao = function (R) {
var S = R || a;
var T = S && S.DeviceOrientationEvent;
return !!(T && typeof T.requestPermission === "function");
};
b.pedirPermissao = function (R) {
var S = R || a;
if (!b.precisaPedirPermissao(S)) return Promise.resolve({ ok: true, pedido: false });
var T;
try {
T = S.DeviceOrientationEvent.requestPermission();
} catch (U) {
return Promise.resolve({
ok: false, codigo: "sem-gesto",
motivo: "O iPhone só pergunta pela bússola quando você TOCA no botão. Toque em \"Começar a girar\" de novo; se ainda assim não perguntar, feche e abra a página."
});
}
if (!T || typeof T.then !== "function") return Promise.resolve({ ok: true, pedido: true });
return T.then(function (U) {
if (U === "granted") return { ok: true, pedido: true };
return {
ok: false, codigo: "negado",
motivo: "Permissão de movimento e orientação negada. Sem ela não dá para saber para onde o celular aponta. " + b.DICA_PANORAMA,
saida: b.DICA_PANORAMA
};
})["catch"](function () {
return {
ok: false, codigo: "sem-gesto",
motivo: "O pedido de permissão não chegou a ser feito. Toque no botão novamente.",
saida: b.DICA_PANORAMA
};
});
};
b.plano = function (R, S, T) {
if (!e()) return f();
var U = T || {};
var V = g(R, b.FOV_PADRAO);
if (!(V > 0) || V > 179) {
return { ok: false, codigo: "fov", motivo: "Abertura da câmera fora do possível: informe entre 1° e 179°.", quadros: 0, yaws: [] };
}
var W = g(S, b.SOBREPOSICAO_PADRAO);
if (W < 0) W = 0;
if (W > 0.9) W = 0.9;
var X = V * (1 - W);
var Y = Math.ceil(360 / X);
if (Y < 2) Y = 2;
if (Y > b.MAX_QUADROS) {
return {
ok: false, codigo: "quadros-demais", quadros: Y, yaws: [],
motivo: "Com essa abertura (" + i(V) + "°) e essa sobreposição (" + Math.round(W * 100) +
"%) seriam " + Y + " quadros — o giro levaria minutos e o celular não aguenta. Reduza a sobreposição ou informe a abertura correta da câmera."
};
}
var Z = 360 / Y;
var _ = g(U.yawInicial, -180);
var $ = [], aa;
for (aa = 0; aa < Y; aa++) $.push(m(_ + aa * Z));
return {
ok: true,
quadros: Y,
passo: j(Z),
fovH: V,
sobreposicao: W,
sobreposicaoReal: k(V > Z ? (V - Z) / V : 0),
passoMin: j(Math.max(1, Z * 0.5)),
yaws: $
};
};
b.faixaDe = function (R, S, T) {
if (!e()) return f();
var U = g(T, 0);
var V = g(S, b.FOV_PADRAO);
if (!(U > 0)) return { ok: false, codigo: "sem-largura", motivo: "Panorama sem largura." };
if (!(V > 0) || V > 360) return { ok: false, codigo: "fov", motivo: "Abertura da câmera fora do possível." };
var W = (V / 360) * U;
var X = l(((m(R) + 180) / 360) * U, U);
var Y = l(X - W / 2, U);
var Z = (Y + W) > U + 1e-9;
var _ = Z
? [{ x: Y, largura: U - Y }, { x: 0, largura: W - (U - Y) }]
: [{ x: Y, largura: W }];
return { ok: true, x: Y, largura: W, centro: X, cruzaEmenda: Z, partes: _ };
};
b.cobertura = function (R, S) {
if (!e()) {
var T = f();
T.fracao = 0; T.graus = 0; T.completo = false;
T.buracos = [{ de: -180, ate: 180, tamanho: 360 }];
return T;
}
var U = g(S, b.FOV_PADRAO);
var V = (R || []).filter(function (ia) { return isFinite(+ia); });
if (!(U > 0) || !V.length) {
return { ok: true, fracao: 0, graus: 0, completo: false, quadros: V.length, buracos: [{ de: -180, ate: 180, tamanho: 360 }] };
}
if (U >= 360) {
return { ok: true, fracao: 1, graus: 360, completo: true, quadros: V.length, buracos: [] };
}
var W = b.BURACO_MIN;
var X = [], Y, Z, _, $;
for (Y = 0; Y < V.length; Y++) {
Z = l(m(V[Y]) + 180, 360);
_ = Z - U / 2; $ = Z + U / 2;
if (_ < 0) { X.push([0, $]); X.push([_ + 360, 360]); }
else if ($ > 360) { X.push([_, 360]); X.push([0, $ - 360]); }
else X.push([_, $]);
}
X.sort(function (ia, ja) { return ia[0] - ja[0]; });
var aa = [], ba;
for (Y = 0; Y < X.length; Y++) {
ba = aa.length ? aa[aa.length - 1] : null;
if (ba && X[Y][0] <= ba[1] + W) {
if (X[Y][1] > ba[1]) ba[1] = X[Y][1];
} else {
aa.push([X[Y][0], X[Y][1]]);
}
}
var ca = 0;
for (Y = 0; Y < aa.length; Y++) ca += (aa[Y][1] - aa[Y][0]);
if (ca > 360) ca = 360;
var da = [], ea = 0;
for (Y = 0; Y < aa.length; Y++) {
if (aa[Y][0] - ea > W) da.push([ea, aa[Y][0]]);
if (aa[Y][1] > ea) ea = aa[Y][1];
}
if (360 - ea > W) da.push([ea, 360]);
if (da.length > 1 && da[0][0] <= W && da[da.length - 1][1] >= 360 - W) {
var fa = da[da.length - 1][0];
var ga = da[0][1] + 360;
da.pop();
da.shift();
da.push([fa, ga]);
}
var ha = da.map(function (ia) {
return { de: j(q(ia[0])), ate: j(q(ia[1])), tamanho: j(ia[1] - ia[0]) };
});
return {
ok: true,
fracao: Math.min(1, k(ca / 360)),
graus: i(ca),
completo: ha.length === 0,
quadros: V.length,
buracos: ha
};
};
function q(R) {
var S = R - 180;
while (S > 180) S -= 360;
while (S < -180) S += 360;
return S;
}
b.aceitaQuadro = function (R, S, T) {
if (!e()) return false;
var U = +R;
if (!isFinite(U)) return false;
var V = g(T, 0);
if (!(V > 0)) V = b.PASSO_MIN_PADRAO;
var W = S || [], X;
for (X = 0; X < W.length; X++) {
if (!isFinite(+W[X])) continue;
if (Math.abs(n(W[X], U)) < V) return false;
}
return true;
};
b.textoCobertura = function (R) {
if (!R) return "";
var S = Math.round(g(R.fracao, 0) * 100);
if (R.completo) return "Volta fechada: 100% do giro coberto.";
if (!R.buracos || !R.buracos.length) return S + "% do giro coberto.";
var T = R.buracos.map(function (U) {
return "de " + Math.round(U.de) + "° a " + Math.round(U.ate) + "°";
});
return S + "% do giro coberto. Falta girar " + T.join(" e ") + ".";
};
b.colunasDaProjecao = function (R, S, T, U) {
var V = g(R, b.FOV_PADRAO);
var W = g(S, 0), X = g(T, 0);
if (!(V > 0) || V >= 180) return { ok: false, codigo: "fov", motivo: "Abertura da câmera fora do possível para uma imagem em perspectiva (tem que ser menor que 180°)." };
if (!(W > 0) || !(X > 0)) return { ok: false, codigo: "sem-quadro", motivo: "O quadro da câmera veio sem dimensão." };
var Y = Math.round(g(U, b.FATIAS_PADRAO));
if (!(Y >= 1)) Y = b.FATIAS_PADRAO;
if (Y > 256) Y = 256;
var Z = (W / 2) / Math.tan((V / 2) * c);
var _ = [], $, aa, ba, ca, da, ea, fa;
for ($ = 0; $ < Y; $++) {
aa = ($ / Y - 0.5) * V;
ba = (($ + 1) / Y - 0.5) * V;
ca = W / 2 + Z * Math.tan(aa * c);
da = W / 2 + Z * Math.tan(ba * c);
if (ca < 0) ca = 0;
if (da > W) da = W;
ea = (aa + ba) / 2;
fa = Math.atan(((X / 2) * Math.cos(ea * c)) / Z) * d;
_.push({
sx: ca,
sw: Math.max(0, da - ca),
deYaw: aa,
ateYaw: ba,
meiaAlturaGraus: fa
});
}
return {
ok: true, fatias: Y, focal: Z, colunas: _,
fovVertical: j(2 * Math.atan((X / 2) / Z) * d)
};
};
b.retanguloDaColuna = function (R, S, T, U) {
if (!e()) return null;
var V = g(T, 0);
if (!R || !(V > 0)) return null;
var W = V / 2;
var X = g(U, 0);
var Y = g(R.meiaAlturaGraus, 0);
var Z = ((g(R.ateYaw, 0) - g(R.deYaw, 0)) / 360) * V;
var _ = l(((m(g(S, 0) + g(R.deYaw, 0)) + 180) / 360) * V, V);
var $ = Math.max(-90, Math.min(90, X + Y));
var aa = Math.max(-90, Math.min(90, X - Y));
return {
x: _,
largura: Z,
y: ((90 - $) / 180) * W,
altura: (($ - aa) / 180) * W
};
};
function r(R, S) {
var T = h(R).toLowerCase(), U = h(S).toLowerCase();
return U.indexOf("heic") >= 0 || U.indexOf("heif") >= 0 ||
/\.(heic|heif)$/.test(T);
}
b.MSG_HEIC =
"Esta foto é um arquivo HEIC do iPhone, que o navegador não consegue abrir. " +
"No iPhone: Ajustes → Câmera → Formatos → \"Mais compatível\" e tire a foto de novo; ou envie a foto por um caminho que a converta para JPEG.";
b.aceitaArquivo = function (R) {
if (!R) return { ok: false, codigo: "vazio", motivo: "Nenhum arquivo escolhido." };
var S = h(R.name);
var T = h(R.type).toLowerCase();
var U = g(R.size, 0);
if (r(S, T)) return { ok: false, codigo: "heic", motivo: b.MSG_HEIC, saida: b.DICA_PANORAMA };
if (T && T.indexOf("image/") !== 0) {
return { ok: false, codigo: "nao-imagem", motivo: "\"" + (S || "o arquivo escolhido") + "\" não é uma imagem." };
}
if (!T && !/\.(jpe?g|png|webp)$/i.test(S)) {
return { ok: false, codigo: "nao-imagem", motivo: "Não reconheci \"" + (S || "o arquivo escolhido") + "\" como foto. Escolha um arquivo .jpg ou .png." };
}
if (U > b.MAX_BYTES_ARQUIVO) {
return {
ok: false, codigo: "grande",
motivo: "Esta foto tem " + i(U / (1024 * 1024)) + " MB e o limite por ponto é " +
Math.round(b.MAX_BYTES_ARQUIVO / (1024 * 1024)) + " MB. Reduza a resolução no aplicativo de câmera e tente de novo."
};
}
return { ok: true, nome: S, bytes: U, tipoArquivo: T };
};
b.classificar = function (R, S, T) {
if (!e()) return f();
var U = g(R, 0), V = g(S, 0);
if (!(U > 0) || !(V > 0)) {
return { ok: false, codigo: "sem-dimensao", motivo: "Não consegui ler o tamanho desta imagem." };
}
var W = U / V;
var X = e().ehEquiretangular(U, V, T);
if (X) {
return {
ok: true, largura: U, altura: V, proporcao: k(W),
equirect: true, tipo: "equirect", codigo: "equirect", aviso: ""
};
}
if (W > 2) {
return {
ok: true, largura: U, altura: V, proporcao: k(W),
equirect: false, tipo: "plana", codigo: "pano-parcial",
aviso: "Este panorama é uma faixa (proporção " + j(W) + ":1), não uma esfera 2:1: ele tem largura, mas não tem chão nem teto. " +
"Ele entra no tour como foto comum — aparece no ponto, mas não gira em 360 e não permite medir por ângulo. " +
"Para girar, o arquivo precisa fechar a volta inteira (modo Photo Sphere, ou uma câmera 360)."
};
}
return {
ok: true, largura: U, altura: V, proporcao: k(W),
equirect: false, tipo: "plana", codigo: "comum",
aviso: "Esta é uma foto comum (proporção " + j(W) + ":1). Ela entra no tour como foto do ponto: aparece, mas não gira em 360 e não permite medir por ângulo. " + b.DICA_PANORAMA
};
};
b.EXIF_MAX_BYTES = 512 * 1024;
b.NOTA_DATA_APARELHO =
"data informada pelo aparelho que fotografou (não é verificada: relógio ou fuso errados gravam o que estiver no aparelho)";
function s(R) {
if (!R) return null;
var S = a.Uint8Array;
if (S && R instanceof S) return R;
if (S && R.buffer && typeof R.byteOffset === "number") {
try { return new S(R.buffer, R.byteOffset, R.byteLength); } catch (T) { return null; }
}
if (S && typeof R.byteLength === "number" && typeof R.length !== "number") {
try { return new S(R); } catch (T) { return null; }
}
if (typeof R.length === "number") {
if (S) { try { return new S(R); } catch (T) {} }
return R;
}
return null;
}
function t(R, S) { return (S >= 0 && S < R.length) ? R[S] : -1; }
function u(R, S, T) {
var U = t(R, S), V = t(R, S + 1);
if (U < 0 || V < 0) return -1;
return T ? ((V << 8) | U) : ((U << 8) | V);
}
function v(R, S, T) {
var U = t(R, S), V = t(R, S + 1), W = t(R, S + 2), X = t(R, S + 3);
if (U < 0 || V < 0 || W < 0 || X < 0) return -1;
return T
? (X * 16777216) + (W * 65536) + (V * 256) + U
: (U * 16777216) + (V * 65536) + (W * 256) + X;
}
function w(R, S) {
return { ok: false, codigo: R, motivo: S, data: null };
}
function x(R, S, T) {
var U = "", V, W;
for (V = 0; V < T; V++) {
W = t(R, S + V);
if (W <= 0) break;
U += String.fromCharCode(W);
}
return U.replace(/^\s+|\s+$/g, "");
}
var y = 0x8769;
var z = 0x9003;
var A = 0x9004;
function B(R, S, T, U, V) {
var W = S + T;
var X = u(R, W, U);
if (X < 0 || X > 512) return null;
var Y = {}, Z, _, $, aa, ba, ca, da;
for (Z = 0; Z < X; Z++) {
_ = W + 2 + Z * 12;
if (_ + 12 > R.length) break;
$ = u(R, _, U);
aa = u(R, _ + 2, U);
ba = v(R, _ + 4, U);
if ($ < 0 || aa < 0 || ba < 0) break;
if (!V[$]) continue;
if (aa === 2) {
ca = ba;
if (ca < 1 || ca > 1024) continue;
da = (ca <= 4) ? (_ + 8) : (S + v(R, _ + 8, U));
if (da < 0) continue;
Y[$] = x(R, da, ca);
} else if (aa === 4) {
Y[$] = v(R, _ + 8, U);
}
}
return Y;
}
b.dataDoExif = function (R) {
var S = h(R).replace(/\u0000/g, "").replace(/^\s+|\s+$/g, "");
var T = /^(\d{4})[:\-](\d{1,2})[:\-](\d{1,2})[ T](\d{1,2}):(\d{2})/.exec(S);
if (!T) return null;
var U = +T[1], V = +T[2], W = +T[3], X = +T[4], Y = +T[5];
if (U < 1990 || U > 2100) return null;
if (V < 1 || V > 12 || W < 1 || W > 31) return null;
if (X > 23 || Y > 59) return null;
function Z(_) { return (_ < 10 ? "0" : "") + _; }
return U + "-" + Z(V) + "-" + Z(W) + " " + Z(X) + ":" + Z(Y);
};
function C(R, S) {
var T = t(R, S), U = t(R, S + 1), V;
if (T === 0x49 && U === 0x49) V = true;
else if (T === 0x4D && U === 0x4D) V = false;
else return w("tiff-invalido", "O bloco de dados desta foto está corrompido.");
if (u(R, S + 2, V) !== 42) return w("tiff-invalido", "O bloco de dados desta foto está corrompido.");
var W = v(R, S + 4, V);
if (W < 8 || S + W >= R.length) return w("truncado", "A leitura desta foto terminou antes da data (arquivo incompleto).");
var X = {}; X[y] = 1;
var Y = B(R, S, W, V, X);
if (!Y) return w("truncado", "A leitura desta foto terminou antes da data (arquivo incompleto).");
var Z = Y[y];
if (!Z || Z < 8 || S + Z >= R.length) {
return w("sem-data", "Esta foto tem EXIF, mas sem a data do disparo.");
}
var _ = {}; _[z] = 1; _[A] = 1;
var $ = B(R, S, Z, V, _);
if (!$) return w("truncado", "A leitura desta foto terminou antes da data (arquivo incompleto).");
var aa = $[z], ba = "DateTimeOriginal";
if (!aa) { aa = $[A]; ba = "DateTimeDigitized"; }
if (!aa) return w("sem-data", "Esta foto tem EXIF, mas sem a data do disparo.");
var ca = b.dataDoExif(aa);
if (!ca) {
return w("data-invalida", "O aparelho gravou uma data impossível nesta foto (" + h(aa).slice(0, 24) + ") — provavelmente estava sem o relógio acertado.");
}
return {
ok: true, data: ca, bruta: h(aa), etiqueta: ba,
ordem: V ? "II" : "MM", nota: b.NOTA_DATA_APARELHO
};
}
b.lerExif = function (R) {
var S = s(R);
if (!S || S.length < 4) return w("vazio", "Arquivo vazio ou pequeno demais para ter EXIF.");
if (t(S, 0) !== 0xFF || t(S, 1) !== 0xD8) {
return w("nao-jpeg", "Este arquivo não é JPEG — só o JPEG de câmera traz a data do disparo.");
}
var T = 2, U = 0, V, W;
while (T + 1 < S.length && U < 512) {
U++;
if (t(S, T) !== 0xFF) break;
V = t(S, T + 1);
while (V === 0xFF) { T++; V = t(S, T + 1); }
if (V < 0) break;
if (V === 0xD8 || V === 0x01 || (V >= 0xD0 && V <= 0xD7)) { T += 2; continue; }
if (V === 0xDA || V === 0xD9) break;
W = u(S, T + 2, false);
if (W < 2) break;
if (V === 0xE1 &&
t(S, T + 4) === 0x45 && t(S, T + 5) === 0x78 &&
t(S, T + 6) === 0x69 && t(S, T + 7) === 0x66 &&
t(S, T + 8) === 0x00) {
return C(S, T + 10);
}
T += 2 + W;
}
return w("sem-exif", "Esta foto não traz a data do aparelho (EXIF). Print de tela e foto reenviada por aplicativo de mensagem costumam perder esse dado.");
};
b.dataExif = function (R) {
var S = b.lerExif(R);
return S.ok ? S.data : null;
};
b.XMP_ASSINATURA = "http://ns.adobe.com/xap/1.0/";
function D(R, S) {
return { ok: false, codigo: R, motivo: S };
}
b.lerXmp = function (R) {
var S = s(R);
if (!S || S.length < 4) return D("vazio", "Arquivo vazio ou pequeno demais para ter etiqueta.");
if (t(S, 0) !== 0xFF || t(S, 1) !== 0xD8) {
return D("nao-jpeg", "Este arquivo não é JPEG — só o JPEG carrega a etiqueta de 360 da câmera.");
}
var T = b.XMP_ASSINATURA, U = T.length;
var V = 2, W = 0, X, Y, Z, _, $;
while (V + 1 < S.length && W < 512) {
W++;
if (t(S, V) !== 0xFF) break;
X = t(S, V + 1);
while (X === 0xFF) { V++; X = t(S, V + 1); }
if (X < 0) break;
if (X === 0xD8 || X === 0x01 || (X >= 0xD0 && X <= 0xD7)) { V += 2; continue; }
if (X === 0xDA || X === 0xD9) break;
Y = u(S, V + 2, false);
if (Y < 2) break;
if (X === 0xE1) {
_ = true;
for (Z = 0; Z < U; Z++) {
if (t(S, V + 4 + Z) !== T.charCodeAt(Z)) { _ = false; break; }
}
if (_ && t(S, V + 4 + U) === 0x00) {
$ = E(S, V + 4 + U + 1, V + 2 + Y);
if (!$) return D("vazio", "A etiqueta desta foto veio vazia.");
return { ok: true, xml: $ };
}
}
V += 2 + Y;
}
return D("sem-xmp", "Esta foto não traz a etiqueta de 360 (XMP). Panorama de varredura costuma não trazer, e aplicativo de mensagem apaga a etiqueta ao reenviar como foto.");
};
function E(R, S, T) {
var U = "", V, W, X = Math.min(T, R.length);
for (V = S; V < X; V++) {
W = t(R, V);
if (W < 0) break;
U += String.fromCharCode(W);
}
return U;
}
function F(R, S) {
var T = new RegExp("GPano:" + S + "\\s*=\\s*[\"']([^\"']*)[\"']").exec(R);
if (T) return T[1];
T = new RegExp("<GPano:" + S + "[^>]*>([^<]*)</GPano:" + S + ">").exec(R);
return T ? T[1] : "";
}
function G(R, S) {
var T = F(R, S);
if (T === "" || !/^-?\d+$/.test(h(T))) return null;
return parseInt(T, 10);
}
b.lerGPano = function (R) {
var S = b.lerXmp(R);
if (!S.ok) return S;
var T = S.xml;
var U = h(F(T, "ProjectionType")).toLowerCase();
if (!U) {
return D("sem-gpano", "Esta foto traz etiqueta XMP, mas sem a parte de 360 (GPano). Ela entra no tour como foto comum.");
}
if (U !== "equirectangular") {
return D("projecao", "Esta foto declara a projeção “" + U + "”, e o tour só sabe colocar na esfera a projeção equiretangular. Refaça em Foto esférica (Photo Sphere / 360).");
}
var V = G(T, "FullPanoWidthPixels");
var W = G(T, "FullPanoHeightPixels");
var X = G(T, "CroppedAreaImageWidthPixels");
var Y = G(T, "CroppedAreaImageHeightPixels");
var Z = G(T, "CroppedAreaLeftPixels");
var _ = G(T, "CroppedAreaTopPixels");
if (V === null || W === null || X === null || Y === null) {
return D("incompleto", "A etiqueta de 360 desta foto está incompleta — faltam os tamanhos da esfera ou da parte fotografada. Sem eles não dá para saber quantos graus ela cobre.");
}
if (Z === null) Z = 0;
if (_ === null) {
if (Y < W) {
return D("incompleto", "A etiqueta desta foto não diz a que altura da esfera a faixa foi tirada (CroppedAreaTopPixels). Sem isso, toda medida desta estação sairia deslocada. Traga o arquivo original, sem edição.");
}
_ = 0;
}
if (!(V > 0) || !(W > 0) || !(X > 0) || !(Y > 0) || Z < 0 || _ < 0 ||
Z + X > V || _ + Y > W) {
return D("recorte-impossivel", "A etiqueta de 360 desta foto descreve um recorte impossível (" + X + "x" + Y + " a partir de " + Z + "," + _ + " dentro de " + V + "x" + W + "). O arquivo foi editado depois de tirado.");
}
if (Math.abs(V / W - 2) > 0.02) {
return D("tela-nao-2-1", "A etiqueta desta foto declara uma esfera de " + V + "x" + W + ", que não é 2:1 — então ela não descreve uma equiretangular. Não dá para confiar nesses números.");
}
return {
ok: true, projecao: U,
fw: V, fh: W, cw: X, ch: Y, cl: Z, ct: _,
completo: (X === V && Y === W)
};
};
b.LARGURA_EQUI = 4096;
function H(R, S, T) {
return { ok: false, codigo: R, motivo: S, saida: T || "" };
}
b.planoLetterbox = function (R) {
var S = R || {};
var T = g(S.largura, 0), U = g(S.altura, 0);
if (!(T > 0) || !(U > 0)) {
return H("sem-dimensao", "Não consegui ler o tamanho desta imagem.");
}
var V = g(S.larguraSaida, 0) || b.LARGURA_EQUI;
var W = Math.round(V / 2);
var X = 0, Y = 0, Z = 0, _ = "";
var $ = S.gpano;
if ($ && $.ok) {
var aa = T / U, ba = $.cw / $.ch;
if (Math.abs(aa / ba - 1) > 0.02) {
return H("gpano-nao-bate",
"Esta foto traz a etiqueta de 360 do aparelho, mas ela não descreve ESTE arquivo: a etiqueta diz "
+ $.cw + "x" + $.ch + " e o arquivo tem " + T + "x" + U
+ ". Isso acontece quando a foto é cortada, editada ou reduzida depois de tirada.",
"Traga o arquivo original, sem edição — no iPhone, exporte pelo aplicativo Fotos como “original não modificado”; no WhatsApp, peça para reenviarem como DOCUMENTO, não como foto.");
}
X = $.cw / $.fw * 360;
Y = $.ch / $.fh * 180;
Z = 90 - ($.ct + $.ch / 2) / $.fh * 180;
_ = "gpano";
} else if (g(S.covH, 0) > 0) {
X = Math.min(360, g(S.covH, 0));
var ca = T / (X * Math.PI / 180);
Y = 2 * Math.atan(U / (2 * ca)) * 180 / Math.PI;
Z = 0;
_ = "declarada";
} else {
return H("sem-cobertura",
"Não dá para saber quantos graus esta foto cobre: ela não traz a etiqueta de 360 e ninguém informou a abertura.",
"Refaça em Foto esférica (Photo Sphere / 360), que grava a geometria dentro do arquivo — ou informe quanto você girou o celular.");
}
Y = Math.max(0, Math.min(180, Y));
Z = Math.max(-90, Math.min(90, Z));
if (!(X > 0) || !(Y > 0)) {
return H("cobertura-invalida", "A abertura calculada para esta foto deu zero — os números da etiqueta não fecham.");
}
var da = Math.round(X / 360 * V);
var ea = Math.round(Y / 180 * W);
var fa = Math.round((V - da) / 2);
var ga = Math.round((90 - Z - Y / 2) / 180 * W);
if (ga < 0) ga = 0;
if (ga + ea > W) ga = Math.max(0, W - ea);
return {
ok: true,
larguraSaida: V, alturaSaida: W,
dx: fa, dy: ga, dw: da, dh: ea,
covH: k(X), covV: k(Y), centroPitch: k(Z),
fonte: _,
completo: (X >= 359.5 && Y >= 179.5)
};
};
b.decidirEntrada = function (R, S) {
if (!R || !R.ok) return { lane: "recusa", cls: R };
var T = S && S.ok ? S : null;
if (T) {
if (T.cw === T.fw && T.ch === T.fh) return { lane: "nativa", gpano: T };
return { lane: "gpano", gpano: T };
}
if (R.equirect) return { lane: "nativa", gpano: null };
if (R.codigo === "pano-parcial") return { lane: "faixa", gpano: null };
return { lane: "comum", gpano: null };
};
b.aplicarNoPonto = function (R, S, T) {
var U = T || {};
if (!R) return { ok: false, motivo: "Ponto não informado." };
if (!S || !S.ok) return { ok: false, motivo: (S && S.motivo) || "Foto não lida." };
var V = U.foto !== undefined && U.foto !== null ? U.foto : S.dataURI;
if (!V) return { ok: false, motivo: "A leitura não devolveu imagem nenhuma." };
R.foto = V;
R.tipo = S.tipo === "equirect" ? "equirect" : "plana";
R.panoFonte = h(S.panoFonte) || (R.tipo === "equirect" ? "nativa" : "plana");
R.panoCobH = g(S.panoCobH, 0);
R.panoCobV = g(S.panoCobV, 0);
R.panoCentroPitch = g(S.panoCentroPitch, 0);
if (h(U.capturadoEm)) {
R.capturadoEm = h(U.capturadoEm);
R.capturadoFonte = h(U.capturadoFonte) || "manual";
} else if (h(S.dataOriginal)) {
R.capturadoEm = h(S.dataOriginal);
R.capturadoFonte = "exif";
} else {
R.capturadoEm = o(U.quando);
R.capturadoFonte = "anexo";
}
return {
ok: true, tipo: R.tipo, aviso: h(S.aviso), proporcao: S.proporcao,
capturadoEm: R.capturadoEm, capturadoFonte: R.capturadoFonte,
notaData: R.capturadoFonte === "exif"
? b.NOTA_DATA_APARELHO
: (R.capturadoFonte === "anexo"
? ("esta é a data do ANEXO, não a do disparo — " + (h(S.dataOriginalMotivo) || "a foto não trouxe a data do aparelho"))
: "")
};
};
b.pontoDeFoto = function (R, S, T) {
if (!e()) return f();
var U = T || {};
var V = e().novoPonto(R, U);
var W = b.aplicarNoPonto(V, S, U);
if (!W.ok) return W;
return { ok: true, ponto: V, tipo: W.tipo, aviso: W.aviso };
};
b.ATRIBUTOS_INPUT = { type: "file", accept: "image/*", capture: "environment" };
b.abrirSeletor = function (R, S) {
var T = R || {};
var U = T.doc || (a.document);
if (!U || typeof U.createElement !== "function") {
return { ok: false, codigo: "sem-navegador", motivo: "Sem navegador para abrir o seletor de arquivos." };
}
var V = U.createElement("input");
V.type = "file";
V.accept = h(T.accept) || "image/*";
if (T.captura) V.setAttribute("capture", "environment");
V.style.position = "fixed";
V.style.left = "-10000px";
V.style.top = "0";
V.style.opacity = "0";
function W() {
try { if (V.parentNode) V.parentNode.removeChild(V); } catch (X) {}
}
V.addEventListener("change", function () {
var X = (V.files && V.files.length) ? V.files[0] : null;
W();
if (typeof S === "function") S(X);
});
if (typeof a.addEventListener === "function") {
a.addEventListener("focus", function X() {
a.removeEventListener("focus", X);
setTimeout(W, 1500);
});
}
(U.body || U.documentElement).appendChild(V);
V.click();
return { ok: true, input: V };
};
b.lerArquivo = function (R, S) {
var T = S || {};
var U = T.janela || a;
var V = b.aceitaArquivo(R);
if (!V.ok) return Promise.resolve(V);
if (typeof U.FileReader !== "function" || typeof U.Image !== "function") {
return Promise.resolve({ ok: false, codigo: "sem-navegador", motivo: "Este navegador não consegue ler arquivos de imagem." });
}
var W = new Promise(function (X) {
var Y = new U.FileReader();
Y.onerror = function () {
X({ ok: false, codigo: "leitura", motivo: "Não consegui ler \"" + h(R.name) + "\". Tente escolher a foto de novo." });
};
Y.onload = function () {
var Z = h(Y.result);
var _ = new U.Image();
_.onload = function () {
var $ = b.classificar(_.naturalWidth || _.width, _.naturalHeight || _.height);
if (!$.ok) { X($); return; }
X({
ok: true, dataURI: Z,
largura: $.largura, altura: $.altura, proporcao: $.proporcao,
equirect: $.equirect, tipo: $.tipo, codigo: $.codigo, aviso: $.aviso,
bytes: V.bytes, nome: V.nome
});
};
_.onerror = function () {
X({
ok: false, codigo: r(R.name, R.type) ? "heic" : "nao-abre",
motivo: r(R.name, R.type) ? b.MSG_HEIC : "O navegador não conseguiu abrir esta imagem. Ela pode estar corrompida ou num formato que ele não lê.",
saida: b.DICA_PANORAMA
});
};
_.src = Z;
};
Y.readAsDataURL(R);
});
return W.then(function (X) {
if (!X || !X.ok) return X;
return I(R, U).then(function (Y) {
var Z = Y && Y.data;
X.dataOriginal = Z || null;
X.dataOriginalNota = Z ? b.NOTA_DATA_APARELHO : "";
X.dataOriginalMotivo = Z ? "" : b.motivoSemData(R, U);
X.gpano = (Y && Y.gpano) || null;
X.lane = b.decidirEntrada(X, X.gpano).lane;
return X;
});
});
};
b.motivoSemData = function (R, S) {
var T = S || a;
var U = h(R && R.name).toLowerCase();
var V = h(R && R.type).toLowerCase();
if (typeof T.FileReader !== "function") return "Este navegador não lê o conteúdo do arquivo para achar a data.";
if (V.indexOf("png") >= 0 || /\.png$/.test(U)) {
return "Arquivo PNG não guarda a data do disparo — print de tela e imagem exportada nascem assim.";
}
return "Esta foto não trouxe a data do aparelho. Fotos reenviadas por aplicativo de mensagem costumam perder esse dado; envie o arquivo original.";
};
function I(R, S) {
var T = S || a;
return new Promise(function (U) {
var V = { data: null, gpano: null };
try {
if (typeof T.FileReader !== "function") { U(V); return; }
var W = new T.FileReader();
if (typeof W.readAsArrayBuffer !== "function") { U(V); return; }
var X = (R && typeof R.slice === "function") ? R.slice(0, b.EXIF_MAX_BYTES) : R;
W.onerror = function () { U(V); };
W.onload = function () {
var Y = null, Z = null;
try { Y = b.dataExif(W.result); } catch (_) { Y = null; }
try { Z = b.lerGPano(W.result); } catch (_) { Z = null; }
U({ data: Y, gpano: Z });
};
W.readAsArrayBuffer(X);
} catch (Y) { U(V); }
});
}
b.rumoDoSensor = function (R) {
if (!R) return null;
var S = +R.webkitCompassHeading;
if (isFinite(S)) return l(S, 360);
var T = +R.alpha;
if (!isFinite(T)) return null;
return l(360 - T, 360);
};
b.yawRelativo = function (R, S) {
if (!e()) return null;
var T = +R;
if (!isFinite(T)) return null;
return m(l(T - g(S, 0), 360));
};
b.pitchDoSensor = function (R) {
if (!R) return null;
var S = +R.beta;
if (!isFinite(S)) return null;
return Math.max(-60, Math.min(60, S - 90));
};
b.pintarQuadro = function (R, S, T, U) {
var V = U || {};
if (!e()) return f();
if (!R || typeof R.drawImage !== "function") return { ok: false, codigo: "sem-canvas", motivo: "Sem contexto de desenho." };
var W = g(S && (S.videoWidth || S.naturalWidth || S.width), 0);
var X = g(S && (S.videoHeight || S.naturalHeight || S.height), 0);
var Y = g(V.largura, b.LARGURA_PADRAO);
var Z = g(V.fovH, b.FOV_PADRAO);
var _ = b.colunasDaProjecao(Z, W, X, V.fatias);
if (!_.ok) return _;
var $ = g(V.pitch, 0);
var aa = 0, ba, ca;
for (ba = 0; ba < _.colunas.length; ba++) {
var da = _.colunas[ba];
if (!(da.sw > 0)) continue;
ca = b.retanguloDaColuna(da, T, Y, $);
if (!ca || !(ca.largura > 0) || !(ca.altura > 0)) continue;
J(R, S, da, ca, 0);
if (ca.x + ca.largura > Y) J(R, S, da, ca, -Y);
aa++;
}
return { ok: true, fatias: aa, fovVertical: _.fovVertical };
};
function J(R, S, T, U, V) {
try {
R.drawImage(S, T.sx, 0, T.sw, g(S.videoHeight || S.naturalHeight || S.height, 0),
U.x + V, U.y, U.largura + 0.5, U.altura);
} catch (W) {}
}
var K = null;
var L = null;
var M = false;
b.aoProgresso = function (R) { L = (typeof R === "function") ? R : null; };
b.ativa = function () { return !!(K && K.viva); };
b.video = function () { return (K && K.viva) ? K.video : null; };
b.estado = function () {
if (!K || !K.viva) {
return { ativa: false, quadros: 0, yaw: null, cobertura: b.cobertura([], b.FOV_PADRAO), texto: "" };
}
var R = b.cobertura(K.yaws, K.fovH);
return {
ativa: true,
quadros: K.yaws.length,
yaw: K.yaw,
rumo: K.rumo,
temBussola: K.leituras > 0,
fovH: K.fovH,
passoMin: K.passoMin,
largura: K.largura,
cobertura: R,
texto: b.textoCobertura(R),
aviso: b.AVISO_COSTURA
};
};
function N() {
if (!L) return;
try { L(b.estado()); } catch (R) {}
}
b.iniciar = function (R) {
var S = R || {};
var T = S.janela || a;
var U = S.doc || (T && T.document);
var V = b.podeCapturar(T);
if (!V.ok) return Promise.resolve(V);
if (!U || typeof U.createElement !== "function") {
return Promise.resolve({ ok: false, codigo: "sem-navegador", motivo: "Sem navegador para abrir a câmera." });
}
if ((K && K.viva) || M) {
return Promise.resolve({ ok: false, codigo: "ja-ativa", motivo: "Já existe uma captura em andamento." });
}
var W = g(S.fovH, b.FOV_PADRAO);
var X = b.plano(W, g(S.sobreposicao, b.SOBREPOSICAO_PADRAO));
if (!X.ok) return Promise.resolve(X);
var Y = Math.round(g(S.largura, b.LARGURA_PADRAO));
if (Y < b.LARGURA_MIN) Y = b.LARGURA_MIN;
if (Y > b.LARGURA_MAX) Y = b.LARGURA_MAX;
Y = Y - (Y % 2);
M = true;
function Z(_) { M = false; return _; }
return b.pedirPermissao(T).then(function (_) {
if (!_.ok) return _;
return T.navigator.mediaDevices.getUserMedia({
audio: false,
video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } }
}).then(function ($) {
var aa = U.createElement("video");
aa.setAttribute("playsinline", "");
aa.setAttribute("muted", "");
aa.muted = true;
aa.autoplay = true;
aa.style.position = "fixed";
aa.style.left = "-10000px";
aa.style.width = "2px";
aa.style.height = "2px";
aa.style.opacity = "0";
aa.srcObject = $;
(U.body || U.documentElement).appendChild(aa);
var ba = U.createElement("canvas");
ba.width = Y;
ba.height = Y / 2;
var ca = ba.getContext("2d");
K = {
viva: true, janela: T, doc: U,
stream: $, video: aa, canvas: ba, ctx: ca,
largura: Y, fovH: W,
passoMin: g(S.passoMin, X.passoMin),
usarPitch: !!S.usarPitch,
automatico: S.automatico !== false,
yaws: [], yaw: null, rumo: null, rumoRef: null, pitch: 0, fovV: 0,
leituras: 0, ultimoMs: 0, ouvinte: null, eventoBussola: ""
};
Q(K);
return P(aa).then(function () {
N();
return { ok: true, plano: X, largura: Y, altura: Y / 2, aviso: b.AVISO_COSTURA };
});
})["catch"](function ($) {
return { ok: false, codigo: "camera-negada", motivo: O($), saida: b.DICA_PANORAMA };
});
}).then(Z)["catch"](function (_) {
M = false;
return { ok: false, codigo: "falhou", motivo: "Não consegui abrir a captura: " + (h(_ && _.message) || "motivo desconhecido") + ".", saida: b.DICA_PANORAMA };
});
};
function O(R) {
var S = h(R && R.name);
if (S === "NotAllowedError" || S === "SecurityError") {
return "Permissão de câmera negada. Toque no cadeado ao lado do endereço e libere a câmera para este aplicativo.";
}
if (S === "NotFoundError" || S === "OverconstrainedError") {
return "Não encontrei a câmera traseira deste aparelho.";
}
if (S === "NotReadableError") {
return "A câmera está ocupada por outro aplicativo (ou por uma captura anterior que não fechou). Feche os outros aplicativos de câmera e tente de novo.";
}
return "Não consegui abrir a câmera: " + (h(R && R.message) || S || "motivo desconhecido") + ".";
}
function P(R) {
return new Promise(function (S) {
var T = false;
function U() { if (!T) { T = true; S(true); } }
if (R.readyState >= 2) { U(); return; }
R.addEventListener("loadeddata", U);
R.addEventListener("canplay", U);
try {
var V = R.play();
if (V && typeof V["catch"] === "function") V["catch"](function () {});
} catch (W) {}
setTimeout(U, 4000);
});
}
function Q(R) {
var S = R.janela;
var T = ("ondeviceorientationabsolute" in S) ? "deviceorientationabsolute" : "deviceorientation";
R.eventoBussola = T;
R.ouvinte = function (U) {
var V = b.rumoDoSensor(U);
if (V === null) return;
R.leituras++;
R.rumo = V;
if (R.rumoRef === null) R.rumoRef = V;
R.yaw = b.yawRelativo(V, R.rumoRef);
if (R.usarPitch) {
var W = b.pitchDoSensor(U);
if (W !== null) R.pitch = W;
}
if (R.automatico) b.capturar();
};
S.addEventListener(T, R.ouvinte, true);
}
b.capturar = function (R) {
if (!K || !K.viva) return { ok: false, codigo: "sem-sessao", motivo: "A captura não está aberta." };
if (K.leituras === 0 || K.yaw === null) {
return { ok: false, codigo: "sem-bussola", motivo: "O aparelho ainda não disse para onde está apontando. Gire devagar o celular; se não mudar nada, a bússola não está liberada." };
}
if (K.video.readyState < 2) {
return { ok: false, codigo: "sem-quadro", motivo: "A câmera ainda não entregou imagem." };
}
var S = (new Date()).getTime();
if (!R) {
if (S - K.ultimoMs < b.INTERVALO_MIN_MS) return { ok: false, codigo: "rapido" };
if (!b.aceitaQuadro(K.yaw, K.yaws, K.passoMin)) return { ok: false, codigo: "repetido" };
}
var T = b.pintarQuadro(K.ctx, K.video, K.yaw, {
largura: K.largura, fovH: K.fovH, pitch: K.pitch, fatias: b.FATIAS_PADRAO
});
if (!T.ok) return T;
if (g(T.fovVertical, 0) > 0) K.fovV = g(T.fovVertical, 0);
K.yaws.push(K.yaw);
K.ultimoMs = S;
N();
return { ok: true, yaw: K.yaw, quadros: K.yaws.length };
};
b.letterbox = function (R, S, T) {
var U = T || {};
if (!R) return { ok: false, codigo: "sem-imagem", motivo: "Imagem não carregada." };
if (!S || !S.ok) return S || { ok: false, codigo: "sem-plano", motivo: "Sem plano de encaixe." };
var V = S.larguraSaida, W = S.alturaSaida;
var X, Y, Z;
try {
X = a.document.createElement("canvas");
X.width = V; X.height = W;
Y = X.getContext("2d");
Y.fillStyle = b.COR_VAZIO;
Y.fillRect(0, 0, V, W);
Y.drawImage(R, 0, 0, R.naturalWidth || R.width, R.naturalHeight || R.height,
S.dx, S.dy, S.dw, S.dh);
Z = X.toDataURL("image/jpeg", g(U.qualidade, b.QUALIDADE_JPEG));
} catch (_) {
return { ok: false, codigo: "sem-canvas",
motivo: "Não consegui montar a foto 360 neste aparelho (" + ((_ && _.message) || _) + ").",
saida: "Tente por outro navegador, ou anexe a foto como registro comum do ponto." };
}
if (!Z || Z.length < 64) {
return { ok: false, codigo: "sem-imagem", motivo: "O aparelho não devolveu a imagem montada." };
}
return { ok: true, dataURI: Z, largura: V, altura: W };
};
b.finalizar = function (R) {
var S = R || {};
if (!K || !K.viva) return { ok: false, codigo: "sem-sessao", motivo: "A captura não está aberta." };
if (!K.yaws.length) {
var T = { ok: false, codigo: "sem-quadro", motivo: "Nenhum quadro foi capturado — não há panorama para guardar.", saida: b.DICA_PANORAMA };
b.cancelar();
return T;
}
var U = b.cobertura(K.yaws, K.fovH);
var V = K.largura, W = K.largura / 2;
try {
K.ctx.globalCompositeOperation = "destination-over";
K.ctx.fillStyle = b.COR_VAZIO;
K.ctx.fillRect(0, 0, V, W);
K.ctx.globalCompositeOperation = "source-over";
} catch ($) {}
var X = "";
try {
X = K.canvas.toDataURL("image/jpeg", g(S.qualidade, b.QUALIDADE_JPEG));
} catch ($) {
b.cancelar();
return { ok: false, codigo: "sem-imagem", motivo: "Não consegui gerar a imagem do panorama neste aparelho." };
}
var Y = K.yaws.length;
var Z = g(K.fovV, 0);
b.cancelar();
var _ = b.AVISO_COSTURA;
if (!U.completo) {
_ = "Volta INCOMPLETA: " + b.textoCobertura(U) +
" O que faltou fica cinza na foto. " + _;
}
return {
ok: true, dataURI: X, largura: V, altura: W,
tipo: "equirect", equirect: true,
quadros: Y, cobertura: U, completo: U.completo,
panoFonte: "costura",
panoCobH: U.completo ? 360 : g(U.graus, 0),
panoCobV: Z,
panoCentroPitch: 0,
aviso: _
};
};
b.cancelar = function () {
if (!K) return { ok: true };
var R = K;
K = null;
R.viva = false;
try { if (R.ouvinte) R.janela.removeEventListener(R.eventoBussola, R.ouvinte, true); } catch (U) {}
try {
if (R.stream && typeof R.stream.getTracks === "function") {
var S = R.stream.getTracks(), T;
for (T = 0; T < S.length; T++) { try { S[T].stop(); } catch (U) {} }
}
} catch (U) {}
try {
if (R.video) {
R.video.pause();
R.video.srcObject = null;
if (R.video.parentNode) R.video.parentNode.removeChild(R.video);
}
} catch (U) {}
N();
return { ok: true };
};
a.Tour360Cap = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
